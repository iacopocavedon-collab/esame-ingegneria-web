import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";

interface SensorRow extends RowDataPacket{
    codice : number;
    distributore_codice : number | null;
    tipo : string;
    soglia_min: number | string | null;
    soglia_max: number | string | null;
}

export const AddSensorReading = async(req: Request,res: Response) => {
    try{
        const expectedKey = process.env.IOT_API_KEY || "unisafari-iot-key";
        const apiKey = req.headers["x-api-key"];
        if(!apiKey || apiKey !== expectedKey){
            res.status(401).json({ error: "API Key non valida" });
            return;
        }
        const {sigla, valore} = req.body; 
        if(!sigla || typeof valore !== "number" || Number.isNaN(valore)){
            res.status(400).json({ error: "dati non presenti" });
            return;
        }

        const [rows] = await connection.execute<SensorRow[]>(`SELECT codice, distributore_codice, 
            tipo, soglia_min, soglia_max FROM sensori WHERE sigla = ?`, [sigla]);
        const sensor = rows[0];
        if(!sensor){
            res.status(404).json({error : "sensore non trovato"});
            return;
        }
        
        const sottoMin = sensor.soglia_min !== null && valore < Number(sensor.soglia_min);
        const sopraMax = sensor.soglia_max !== null && valore > Number(sensor.soglia_max);
        const nuovoStato = sottoMin || sopraMax ? "allarme" : "attivo";

        await connection.execute<ResultSetHeader>(`UPDATE sensori SET valore = ?, stato = ? WHERE codice = ?`, 
            [valore, nuovoStato, sensor.codice]);
        if (sensor.tipo === "Sensore Ultrasuoni" && sensor.distributore_codice !== null){
            await connection.execute<ResultSetHeader>(`UPDATE distributori SET percentuale = ? WHERE codice = ?`,
                [Math.round(valore), sensor.distributore_codice]);
            
        }
        res.status(200).json({ message: "Lettura registrata", sigla, valore, stato: nuovoStato });
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore registrazione lettura sensore"});
    }
};
