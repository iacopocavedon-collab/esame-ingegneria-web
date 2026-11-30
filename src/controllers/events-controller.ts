import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";

export const AllEvents = async(_req: Request,res: Response) => {
    try{
        const [calendar] = await connection.execute(`SELECT e.codice, e.titolo, e.data_ora, e.tipo,e.note, r.nome AS nome_recinto, 
            d.nome AS nome_distributore FROM eventi e LEFT JOIN recinti r ON e.recinto_codice = r.codice LEFT JOIN distributori d 
            ON e.distributore_codice = d.codice ORDER BY e.data_ora ASC;`);
        const [nearEvents] = await connection.execute(`SELECT e.codice, DATE_FORMAT(e.data_ora, '%d/%m/%Y') AS data, TIME_FORMAT(e.data_ora, '%H:%i') AS ora,
            e.titolo AS evento, COALESCE(r.nome, d.nome) AS recinto_settore FROM eventi e LEFT JOIN recinti r ON e.recinto_codice = r.codice
            LEFT JOIN distributori d ON e.distributore_codice = d.codice WHERE DATE(e.data_ora) >= "2026-11-26" ORDER BY e.data_ora ASC;`)
        res.json({calendar, nearEvents})
    }catch(error){
        res.status(500).json({error: "Errorre nel recupero dati"});
    }
};