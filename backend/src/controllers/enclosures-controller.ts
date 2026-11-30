import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";

export const AllEnclosures = async(_req: Request,res: Response) =>{
    try{
        const[rows] = await connection.execute('SELECT codice, nome, dimensione FROM recinti;');
        res.json(rows)
    }catch(error){
        res.status(500).json({error: "Errore nel recupero dati"});
    }
}


export const OneEnclosures = async(req: Request,res: Response) => {
    try{
        const n = Number(req.params.n)
        const [animals] = await connection.execute(`SELECT r.codice, a.nome AS nome_animale, a.specie, a.peso FROM recinti r 
                            LEFT JOIN animali a ON r.codice = a.recinto_codice WHERE r.codice = ?; `, [n]);
        const [meals_program] = await connection.execute(`SELECT p.nome AS nome_pasto, TIME_FORMAT(p.orario, '%H:%i') AS orario
                            FROM programmazione p WHERE p.codice_recinto = ? ORDER BY p.orario ASC;`,[n])
        res.json({animals, meals_program})
    }catch(error){
        res.status(500).json({error: "Errore nel recupero dati"});
    }
};
