import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";
import {getUser} from "../utils/auth.js"
import { type RowDataPacket, type ResultSetHeader } from "mysql2";
import bcrypt from "bcrypt";



interface UtenteInfoRow extends RowDataPacket{
    email : string; 
    username : string; 
    nome : string;
    cognome : string;
    telefono : string | null;
    ruolo : string;
}

interface UtenteTwoFactorRow extends RowDataPacket{
    two_factor_attivo : number;

}

interface UtentePasswordRow extends RowDataPacket{
    password : string;
    
}


export const getMyInfo = async(req: Request, res: Response) => {
    try{
        const currentUser = getUser(req, res);
        if (!currentUser) { 
            res.status(401).json({ error: "Autenticazione richiesta." }); 
            return; 
        }
        
        const [rows] = await connection.execute<UtenteInfoRow[]>(`SELECT email, username, nome, 
            cognome, telefono, ruolo FROM utente WHERE email = ?`, [currentUser.email]);
        const userRow = rows[0];
        
        if(!userRow){
            res.status(404).json({error: "Utente non trovato"});
        }else{
            res.status(200).json(userRow);
        }



    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore nel recupero dati"});
    }
};

export const updateMyInfo = async(req: Request, res: Response) =>{
    try{
        const currentUser = getUser(req, res);
        if (!currentUser) { 
            res.status(401).json({ error: "Autenticazione richiesta." }); 
            return; 
        }

        const {nome, cognome, telefono} = req.body;
        if(!nome || !cognome){
            res.status(400).json({ error: "non hai inserito nome e cognome." });
            return;
        }

        const [result] = await connection.execute<ResultSetHeader>(`UPDATE utente SET nome = ?, cognome = ?, telefono = ? WHERE email = ?`
            , [nome, cognome, telefono || null, currentUser.email])
        if(result.affectedRows === 0){ //i tre uguali corrispondono ad una uguaglianza stretta, in questo caso è una verifica dell'esistenza dell'email 
        res.status(404).json({error: "utente non trovato"})
        }else{
            
            res.status(200).json({message: "dati utente aggiornati con successo"})
        }
    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore nell'aggiornamento dei dati"});
    }

}

export const getMySecurity = async(req: Request, res: Response)=>{
    try{
        const currentUser = getUser(req, res);//solito controllo user
        if(!currentUser){
            res.status(401).json({error: "Autenticazione richiesta"});
            return;
        }
        const [rows] = await connection.execute<UtenteTwoFactorRow[]>(`SELECT two_factor_attivo 
            FROM utente WHERE email = ?`, [currentUser.email]);
        const userRow = rows [0];
        if(!userRow){
            res.status(404).json({error: "utente non trovato"});
        }else{
            res.status(200).json({two_factor_attivo: Boolean(userRow.two_factor_attivo)});
        }
}catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore recupero impostazione di sicurezza"});
}


}



export const updateMySecurity = async(req: Request, res: Response)=>{
    
    
    try{
        const currentUser = getUser(req, res);//solito controllo user
        if(!currentUser){
            res.status(401).json({error: "Autenticazione richiesta"});
            return;
        }
        if(typeof req.body.two_factor_attivo === "boolean"){
            await connection.execute<ResultSetHeader>(`UPDATE utente SET two_factor_attivo = ? 
                WHERE email = ?`, [req.body.two_factor_attivo, currentUser.email]);
            res.status(200).json({message: "2FA aggiornata"});
        }else if(req.body.oldPassword && req.body.newPassword){
            const {oldPassword, newPassword} = req.body;
            const [rows] = await connection.execute<UtentePasswordRow[]>(`SELECT password FROM utente WHERE email = ?`, [currentUser.email]);
            const userRow = rows[0];

            if(!userRow){
                res.status(404).json({error: "Utente non trovato"});
                return;
            }
            const passwordCorretta = await bcrypt.compare(oldPassword, userRow.password);
            if(!passwordCorretta){
                res.status(401).json({error: "Password attuale non corretta"});
                return;
            }
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            await connection.execute<ResultSetHeader>(`UPDATE utente SET password = ? WHERE email = ?`,
                [hashedPassword, currentUser.email]);
            res.status(200).json({ message: "Password aggiornata con successo." });

        }else{
            res.status(400).json({ error: "Dati non validi o incompleti." });
        }


    }catch(error){
        console.error(error, "DB");
        res.status(500).json({error: "Errore nell'aggiornamento della sicurezza"});
}
}
