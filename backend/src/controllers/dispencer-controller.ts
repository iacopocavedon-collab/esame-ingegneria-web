import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";

export const AllDispencers = async(_req: Request,res: Response) => {
    try{
        const [rows] = await connection.execute(`SELECT d.codice, d.nome AS nome_distributore, d.percentuale, r.nome AS nome_recinto
                                FROM distributori d JOIN recinti r ON d.recinto_codice = r.codice JOIN sensori s ON d.codice = s.distributore_codice WHERE s.tipo = 'Sensore Ultrasuoni';`);
        res.json(rows)
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errorre nel recupero dati"});
    }
};
export const OneDispencer = async(req: Request,res: Response) => {
    try{
        const n = Number(req.params.n)
        if (Number.isNaN(n)) {
            res.status(400).json({ error: "Codice non valido" });
            return;
        }
        const [dispencerValue] = await connection.execute(`SELECT d.codice, d.nome AS nome_distributore, d.percentuale, 
            d.capacita, d.alimento, m.data_ora AS ultima_manutenzione, t.nome AS tecnico_nome, t.cognome 
            AS tecnico_cognome FROM distributori d LEFT JOIN manutenzioni m ON d.codice = m.distributore_codice 
            AND m.data_ora = (SELECT MAX(data_ora) FROM manutenzioni WHERE distributore_codice = d.codice) 
            LEFT JOIN utente t ON m.tecnico_email = t.email WHERE d.codice = ?`,  [n]);
        const [sensorsValue] = await connection.execute(`SELECT nome, tipo, sigla, valore, unita_misura, stato 
            FROM sensori WHERE distributore_codice = ?;`,  [n]);
        res.json({dispencerValue,sensorsValue})
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errorre nel recupero dati"});
    }
}


