#include <Arduino.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include <HX711.h>
#include <ArduinoJson.h>

// --- RETE E BACKEND UNISAFARI ---
const char* WIFI_SSID = "Wokwi-GUEST";
const char* WIFI_PASS = "";

// Con localtunnel fisso: "https://unisafari-cave.loca.lt/api/sensors/readings"
// Con estensione Wokwi in VS Code: "http://host.wokwi.internal:3000/api/sensors/readings"
const char* API_URL = "http://host.wokwi.internal:3000/api/sensors/readings";
const char* IOT_API_KEY = "unisafari-iot-key";

// --- PIN COLLEGATI SU WOKWI ---
#define PIN_TEMP 4
#define PIN_TRIG 5
#define PIN_ECHO 18
#define PIN_HX_DT 19
#define PIN_HX_SCK 21
#define PIN_LED_ALARM 2

OneWire oneWire(PIN_TEMP);
DallasTemperature sensors(&oneWire);
HX711 scale;

const float CALIBRATION_FACTOR = 0.42;
bool anyAlarmActive = false;

float leggiDistanzaCm() {
  digitalWrite(PIN_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PIN_TRIG, LOW);

  long durata = pulseIn(PIN_ECHO, HIGH, 30000);
  if (durata == 0) return -1.0;
  return (durata * 0.0343) / 2.0;
}

void inviaLettura(const char* sigla, float valore) {
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("[WiFi] Disconnesso, salto invio.");
    return;
  }

  HTTPClient http;
  http.begin(API_URL);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("x-api-key", IOT_API_KEY);
  http.addHeader("Bypass-Tunnel-Reminder", "true");

  JsonDocument doc;
  doc["sigla"] = sigla;
  doc["valore"] = round(valore * 10) / 10.0;

  String payload;
  serializeJson(doc, payload);

  int httpCode = http.POST(payload);
  if (httpCode > 0) {
    String response = http.getString();
    Serial.printf("[%s] Valore: %.1f -> HTTP %d | %s\n", sigla, valore, httpCode, response.c_str());

    JsonDocument resDoc;
    if (deserializeJson(resDoc, response) == DeserializationError::Ok) {
      const char* stato = resDoc["stato"] | "attivo";
      if (strcmp(stato, "allarme") == 0) {
        anyAlarmActive = true;
      }
    }
  } else {
    Serial.printf("[%s] Errore HTTP: %s\n", sigla, http.errorToString(httpCode).c_str());
  }

  http.end();
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);
  pinMode(PIN_LED_ALARM, OUTPUT);

  sensors.begin();
  scale.begin(PIN_HX_DT, PIN_HX_SCK);
  scale.set_scale(CALIBRATION_FACTOR);
  scale.tare();

  Serial.print("Connessione a WiFi");
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  while (WiFi.status() != WL_CONNECTED) {
    delay(300);
    Serial.print(".");
  }
  Serial.println("\nWiFi connesso! Avvio invio telemetria UniSafari...");
}

void loop() {
  anyAlarmActive = false;

  // 1. Temperatura Erogatore (TC-01, °C, soglia DB: 5..30°C)
  sensors.requestTemperatures();
  float temperatura = sensors.getTempCByIndex(0);
  if (temperatura != DEVICE_DISCONNECTED_C && temperatura > -50.0) {
    inviaLettura("TC-01", temperatura);
  }

  // 2. Livello Silo (US-01, %, soglia DB: min 20%)
  // Mappiamo 100cm (vuoto) -> 0% e 5cm (pieno) -> 100%
  float distanza = leggiDistanzaCm();
  if (distanza >= 0) {
    float livelloPerc = constrain(map((long)distanza, 100, 5, 0, 100), 0, 100);
    inviaLettura("US-01", livelloPerc);
  }

  // 3. Peso Tramoggia (LC-101, kg, soglia DB: max 200kg)
  if (scale.is_ready()) {
    float pesoGrammi = scale.get_units(5);
    if (pesoGrammi < 0) pesoGrammi = 0.0;
    float pesoKg = pesoGrammi / 1000.0;
    inviaLettura("LC-101", pesoKg);
  }

  // Accende il LED rosso se almeno un sensore è andato in allarme sul DB
  digitalWrite(PIN_LED_ALARM, anyAlarmActive ? HIGH : LOW);

  delay(5000);
}