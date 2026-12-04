import { describe, it, expect } from 'vitest';
import request from 'supertest';

// Controlla che la porta corrisponda a quella del tuo server Express
const BASE_URL = 'http://localhost:3000';
const agent = request.agent(BASE_URL);

const TEST_USER = {
  email: 'alba.pizzo@icloud.com',
  password: '1234',
};

describe('UniSafari Backend API', () => {
  let createdMealId: number;
  let createdAnimalId: number;

  describe('Autenticazione e protezione rotte', () => {
    it('blocca con 401 una richiesta senza cookie di sessione', async () => {
      const res = await request(BASE_URL).get('/api/enclosures');
      expect(res.status).toBe(401);
    });

    it('rifiuta con 400 un login con campi mancanti', async () => {
      const res = await agent.post('/api/auth/login').send({ email: TEST_USER.email });
      expect(res.status).toBe(400);
    });

    it('rifiuta con 401 una password errata', async () => {
      const res = await agent.post('/api/auth/login').send({
        email: TEST_USER.email,
        password: 'password_sbagliata_123',
      });
      expect(res.status).toBe(401);
    });

    it('effettua il login, salva il cookie e restituisce il payload utente', async () => {
      const res = await agent.post('/api/auth/login').send(TEST_USER);
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        email: TEST_USER.email,
        username: 'alba.pizzo',
        ruolo: 'guardiano',
      });
    });

    it('blocca con 400 un secondo login se la sessione è già attiva', async () => {
      const res = await agent.post('/api/auth/login').send(TEST_USER);
      expect(res.status).toBe(400);
    });

    it('restituisce l\'utente corrente tramite /api/auth/me', async () => {
      const res = await agent.get('/api/auth/me');
      expect(res.status).toBe(200);
      expect(res.body.email).toBe(TEST_USER.email);
    });
  });

  describe('Recinti e CRUD Pasti', () => {
    it('recupera la lista dei recinti', async () => {
      const res = await agent.get('/api/enclosures');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    it('restituisce 400 se l\'id recinto non è numerico', async () => {
      const res = await agent.get('/api/enclosures/abc');
      expect(res.status).toBe(400);
    });

    it('rifiuta con 400 la creazione di un pasto con dati mancanti', async () => {
      const res = await agent.post('/api/enclosures/meals').send({ nome: 'Spuntino' });
      expect(res.status).toBe(400);
    });

    it('crea un nuovo pasto nel recinto 1 (POST)', async () => {
      const res = await agent.post('/api/enclosures/meals').send({
        nome: 'Spuntino Test Vitest',
        orario: '15:30',
        codice_recinto: 1,
      });
      expect(res.status).toBe(201);

      const detail = await agent.get('/api/enclosures/1');
      const found = detail.body.meals_program.find(
        (m: { nome_pasto: string }) => m.nome_pasto === 'Spuntino Test Vitest'
      );
      expect(found).toBeDefined();
      createdMealId = found.codice;
    });

    it('aggiorna il pasto appena creato (PUT)', async () => {
      const res = await agent.put('/api/enclosures/meals').send({
        codice: createdMealId,
        nome: 'Spuntino Test Aggiornato',
        orario: '16:00',
      });
      expect(res.status).toBe(200);
    });

    it('elimina il pasto di test (DELETE)', async () => {
      const res = await agent.delete('/api/enclosures/meals').send({
        codice: createdMealId,
      });
      expect(res.status).toBe(200);
    });
  });

  describe('CRUD Animali nei recinti', () => {
    it('aggiunge un animale di test nel recinto 1 (POST)', async () => {
      const res = await agent.post('/api/enclosures/animals').send({
        nome: 'DumboTest',
        specie: 'Elefante',
        peso: 1200.5,
        recinto_codice: 1,
      });
      expect(res.status).toBe(201);

      const detail = await agent.get('/api/enclosures/1');
      const found = detail.body.animals.find(
        (a: { nome_animale: string }) => a.nome_animale === 'DumboTest'
      );
      expect(found).toBeDefined();
      createdAnimalId = found.codice_animale;
    });

    it('modifica i dati dell\'animale (PUT)', async () => {
      const res = await agent.put('/api/enclosures/animals').send({
        codice: createdAnimalId,
        nome: 'DumboTest',
        specie: 'Elefante',
        peso: 1250.0,
        recinto_codice: 1,
      });
      expect(res.status).toBe(200);
    });

    it('elimina l\'animale di test (DELETE)', async () => {
      const res = await agent.delete('/api/enclosures/animals').send({
        codice: createdAnimalId,
      });
      expect(res.status).toBe(200);
    });
  });

  describe('Distributori', () => {
    it('recupera la lista distributori e il dettaglio con manutenzione e sensori', async () => {
      const list = await agent.get('/api/dispencers');
      expect(list.status).toBe(200);
      expect(Array.isArray(list.body)).toBe(true);

      const one = await agent.get('/api/dispencers/1');
      expect(one.status).toBe(200);
      expect(one.body).toHaveProperty('dispencerValue');
      expect(one.body).toHaveProperty('sensorsValue');
    });
  });

  describe('Utenti e Profilo', () => {
    const tempEmail = 'test.vitest@unisafari.it';

    it('recupera profilo, sicurezza e notifiche dell\'utente loggato', async () => {
      const me = await agent.get('/api/user/me');
      expect(me.status).toBe(200);

      const security = await agent.get('/api/user/me/security');
      expect(security.status).toBe(200);

      const notifications = await agent.get('/api/user/me/notifications');
      expect(notifications.status).toBe(200);
    });

    it('blocca con 403 un guardiano sulla gestione utenti', async () => {
      const listRes = await agent.get('/api/user');
      expect(listRes.status).toBe(403);

      const createRes = await agent.post('/api/user').send({
        email: tempEmail,
        nome: 'Test',
        cognome: 'Vitest',
        telefono: '+39 3330000000',
        password: 'PasswordTest123!',
        ruolo: 'guardiano',
        username: 'test.vitest',
      });
      expect(createRes.status).toBe(403);
    });

    it('consente all\'amministratore di leggere, creare, aggiornare ed eliminare un utente', async () => {
      // Logout del guardiano e login come amministratore
      await agent.post('/api/auth/logout');
      const adminLogin = await agent.post('/api/auth/login').send({
        email: 'anita.luciano@gmail.com',
        password: '1234',
      });
      expect(adminLogin.status).toBe(200);

      const listRes = await agent.get('/api/user');
      expect(listRes.status).toBe(200);
      expect(Array.isArray(listRes.body)).toBe(true);

      const createRes = await agent.post('/api/user').send({
        email: tempEmail,
        nome: 'Test',
        cognome: 'Vitest',
        telefono: '+39 3330000000',
        password: 'PasswordTest123!',
        ruolo: 'guardiano',
        username: 'test.vitest',
      });
      expect(createRes.status).toBe(201);

      const updateRes = await agent.put('/api/user').send({
        email: tempEmail,
        nome: 'TestAggiornato',
        cognome: 'Vitest',
        telefono: '+39 3331111111',
        ruolo: 'tecnico',
        username: 'test.vitest',
      });
      expect(updateRes.status).toBe(200);

      const deleteRes = await agent.delete('/api/user').send({
        email: tempEmail,
      });
      expect(deleteRes.status).toBe(200);
    });
  });


  describe('Sensori IoT (POST /api/sensors/readings)', () => {
    const IOT_KEY = process.env.IOT_API_KEY || 'unisafari-iot-key';
    const TARGET_SIGLA = 'US-01';
    const ORIGINAL_VALUE = 12;

    it('blocca con 401 una chiamata senza x-api-key valida', async () => {
      const res = await request(BASE_URL)
        .post('/api/sensors/readings')
        .set('x-api-key', 'chiave-sbagliata')
        .send({ sigla: TARGET_SIGLA, valore: 50 });
      expect(res.status).toBe(401);
    });

    it('rifiuta con 400 un payload senza valore numerico', async () => {
      const res = await request(BASE_URL)
        .post('/api/sensors/readings')
        .set('x-api-key', IOT_KEY)
        .send({ sigla: TARGET_SIGLA, valore: 'non-un-numero' });
      expect(res.status).toBe(400);
    });

    it('restituisce 404 per una sigla sensore inesistente', async () => {
      const res = await request(BASE_URL)
        .post('/api/sensors/readings')
        .set('x-api-key', IOT_KEY)
        .send({ sigla: 'SENSORE-INESISTENTE-999', valore: 40 });
      expect(res.status).toBe(404);
    });

    it('registra una lettura entro soglia impostando stato attivo', async () => {
      const res = await request(BASE_URL)
        .post('/api/sensors/readings')
        .set('x-api-key', IOT_KEY)
        .send({ sigla: TARGET_SIGLA, valore: 50 });
      expect(res.status).toBe(200);
      expect(res.body.stato).toBe('attivo');
    });

    it('fa scattare stato allarme sotto soglia_min e ripristina il valore originale', async () => {
      const alarmRes = await request(BASE_URL)
        .post('/api/sensors/readings')
        .set('x-api-key', IOT_KEY)
        .send({ sigla: TARGET_SIGLA, valore: 15 });
      expect(alarmRes.status).toBe(200);
      expect(alarmRes.body.stato).toBe('allarme');

      // Ripristina 12% sul DB (riallinea sia sensori che distributori)
      const restoreRes = await request(BASE_URL)
        .post('/api/sensors/readings')
        .set('x-api-key', IOT_KEY)
        .send({ sigla: TARGET_SIGLA, valore: ORIGINAL_VALUE });
      expect(restoreRes.status).toBe(200);
    });
  });



  describe('Logout', () => {
    it('effettua il logout e invalida l\'accesso alle rotte protette', async () => {
      const res = await agent.post('/api/auth/logout');
      expect(res.status).toBe(200);

      const check = await agent.get('/api/enclosures');
      expect(check.status).toBe(401);
    });
  });

});