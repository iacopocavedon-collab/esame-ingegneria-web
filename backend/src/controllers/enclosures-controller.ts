import type { ResultSetHeader } from "mysql2";
import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";

export const AllEnclosures = async(_req: Request,res: Response) =>{
    try{
        const[rows] = await connection.execute('SELECT codice, nome, dimensione FROM recinti;');
        res.json(rows)
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore nel recupero dati"});
    }
}


export const OneEnclosures = async(req: Request,res: Response) => {
    try{
        const n = Number(req.params.n)
        if (Number.isNaN(n)) {
            res.status(400).json({ error: "Codice non valido" });
        return;
        }
        const [animals] = await connection.execute(`SELECT r.codice, a.codice AS codice_animale, a.nome AS nome_animale, a.specie, a.peso FROM recinti r 
                            LEFT JOIN animali a ON r.codice = a.recinto_codice WHERE r.codice = ?; `, [n]);
        const [meals_program] = await connection.execute(`SELECT p.codice, p.nome AS nome_pasto, TIME_FORMAT(p.orario, '%H:%i') 
            AS orario FROM programmazione p WHERE p.codice_recinto = ? ORDER BY p.orario ASC;`,[n])
        res.json({animals, meals_program})
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore nel recupero dati"});
    }
};


export const AddMeal = async(req: Request,res: Response) => {
    try{
        const {nome, orario, codice_recinto} = req.body;
        if(!nome || !orario || !codice_recinto){
            res.status(400).json({ error: "dati non presenti" });
            return;
        }
        await connection.execute<ResultSetHeader>(`INSERT INTO programmazione (nome, orario, codice_recinto) VALUES (?, ?, ?)`, [nome, orario, codice_recinto]);
        res.status(201).json({ message: "pasto creato con successo." });


    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore creazione pasto"});
    }
}

export const UpdateMeal = async(req: Request,res: Response) => {
    try{
        const{nome, orario, codice} = req.body;
        if(!nome || !orario || !codice){
            res.status(400).json({ error: "dati non presenti" });
            return;
        }

        const [result]  = await connection.execute<ResultSetHeader>(`UPDATE programmazione SET nome = ?, orario = ?
            WHERE codice = ?`, [nome, orario, codice]);
        if (result.affectedRows === 0) {
            res.status(404).json({ error: "pasto non trovato" });
        } else {
            res.status(200).json({ message: "OK" });
        }





    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore aggiornamento pasto"});
    }
}



export const DeleteMeal = async(req: Request,res: Response) => {
    try{
        const {codice} = req.body;
        if(!codice){
            res.status(400).json({ error: "dato non presente" });
            return;
        }

        await connection.execute<ResultSetHeader>(`DELETE FROM programmazione_distributori WHERE programmazione_codice = ?`, [codice]);
       
        const [result] = await connection.execute<ResultSetHeader>(`DELETE FROM programmazione WHERE codice = ?`, [codice]);
        if (result.affectedRows === 0) {
            res.status(404).json({ error: "pasto non trovato" });
        } else {
            res.status(200).json({ message: "OK" });
        }




    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore eliminazione pasto"});
    }
}


export const AddAnimal = async(req: Request,res: Response) => {
    try{
        const {nome, specie,  peso,  recinto_codice} = req.body;
        if(!nome || !specie || !peso || !recinto_codice){
            res.status(400).json({ error: "dati non presenti" });
            return;
        }
        await connection.execute<ResultSetHeader>(`INSERT INTO animali (nome, specie, peso, recinto_codice) VALUES (?, ?, ?, ?)`, [nome, specie, peso, recinto_codice]);
        res.status(201).json({ message: "animale creato con successo." });


    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore aggiunta animale"});
    }
}




export const UpdateAnimal = async(req: Request,res: Response) => {
    try{
        const {nome, specie,  peso,  recinto_codice, codice} = req.body;
        if(!nome || !specie || !peso || !recinto_codice || !codice){
            res.status(400).json({ error: "dati non presenti" });
            return;
        }

        const [result]  = await connection.execute<ResultSetHeader>(`UPDATE animali SET nome = ?, specie = ?,
            peso = ?, recinto_codice = ? WHERE codice = ?`, [nome, specie, peso, recinto_codice, codice]);
        if (result.affectedRows === 0) {
            res.status(404).json({ error: "animale non trovato" });
        } else {
            res.status(200).json({ message: "OK" });
        }


    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore aggiornamento animale"});
    }
}


export const DeleteAnimal = async(req: Request,res: Response) => {
    try{
        const {codice} = req.body;
        if(!codice){
            res.status(400).json({ error: "dato non presente" });
            return;
        }


       
        const [result] = await connection.execute<ResultSetHeader>(`DELETE FROM animali WHERE codice = ?`, [codice]);
        if (result.affectedRows === 0) {
            res.status(404).json({ error: "animale non trovato" });
        } else {
            res.status(200).json({ message: "OK" });
        }




    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore eliminazione animale"});
    }
}