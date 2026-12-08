import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";

export const AllEvents = async(_req: Request,res: Response) => {
    try{
        const [calendar] = await connection.execute(`SELECT e.codice, e.titolo, e.data_ora, e.tipo, e.recinto_codice, e.distributore_codice, e.nota_aggiuntiva, r.nome AS nome_recinto, 
            d.nome AS nome_distributore FROM eventi e LEFT JOIN recinti r ON e.recinto_codice = r.codice LEFT JOIN distributori d 
            ON e.distributore_codice = d.codice ORDER BY e.data_ora ASC;`);
        const [nearEvents] = await connection.execute(`SELECT e.codice, DATE_FORMAT(e.data_ora, '%d/%m/%Y') AS data, TIME_FORMAT(e.data_ora, '%H:%i') AS ora,
            e.titolo AS evento, COALESCE(r.nome, d.nome) AS recinto_settore FROM eventi e LEFT JOIN recinti r ON e.recinto_codice = r.codice
            LEFT JOIN distributori d ON e.distributore_codice = d.codice WHERE DATE(e.data_ora) >= "2026-11-26" ORDER BY e.data_ora ASC;`) // lasciato questa data perchè così si vedono degli eventi
        res.json({calendar, nearEvents})
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore nel recupero dati"});
    }
};

export const CreateEvent = async(req: Request,res: Response) => {
    try{
        const {titolo, data_ora, tipo, recinto_codice, distributore_codice, nota_aggiuntiva} = req.body;
        if (!titolo || !data_ora || !tipo){
            res.status(400).json({ error: "dati non presenti" });
            return;
        }
        await connection.execute<ResultSetHeader>(`INSERT INTO eventi (titolo, data_ora, tipo, recinto_codice, distributore_codice, nota_aggiuntiva)
            VALUES (?, ?, ?, ?, ?, ?)`, [titolo, data_ora, tipo, recinto_codice || null, distributore_codice || null, nota_aggiuntiva || null]);
        res.status(201).json({ message: "Evento creato con successo." });

    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore creazione evento"});
    }
}

export const UpdateEvent = async(req: Request,res: Response) => {
    try{
        const {codice, titolo, data_ora, tipo, recinto_codice, distributore_codice, nota_aggiuntiva} = req.body;
        if (!codice || !titolo || !data_ora || !tipo){
            res.status(400).json({ error: "dati non presenti" });
            return;
        }
        const [existing] = await connection.execute<RowDataPacket[]>(
            `SELECT codice FROM eventi WHERE codice = ?`,
            [codice]
        );
        if (existing.length === 0) {
            res.status(404).json({ error: "evento non trovato" });
            return;
        }

        await connection.execute<ResultSetHeader>(`UPDATE eventi SET titolo = ?, data_ora = ?, tipo = ?, recinto_codice = ?, 
            distributore_codice = ?, nota_aggiuntiva = ? WHERE codice = ?`, 
            [titolo, data_ora, tipo, recinto_codice || null, distributore_codice || null, nota_aggiuntiva || null, codice]);
        res.status(200).json({message : "OK"});
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore aggiornamento evento"});
    }
}

export const DeleteEvent = async(req: Request,res: Response) => {
    try{
        const {codice} = req.body;
        if(!codice){
            res.status(400).json({ error: "dato non presente" });
            return;
        }
        const [result] = await connection.execute<ResultSetHeader>(`DELETE FROM eventi WHERE codice = ?`, [codice]);
        if (result.affectedRows === 0) {
            res.status(404).json({ error: "evento non trovato" });
        } else {
            res.status(200).json({ message: "OK" });
        }

    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore eliminazione evento"});
    }
}

