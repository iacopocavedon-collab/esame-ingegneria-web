import bcrypt from "bcrypt";
import { connection } from "../utils/db.js";
import {getUser, setUser, unsetUser, type User, type RuoloUtente } from "../utils/auth.js";
import { type Request, type Response } from "express";
import { type RowDataPacket } from "mysql2";


interface UtenteRow extends RowDataPacket {
  email: string;
  username: string;
  password: string;
  ruolo: RuoloUtente;
}
export const login = async (req: Request, res: Response) => {  
const currentUser = getUser(req, res);// Controllo sessione attiva e input dal body
    if(currentUser){
        res.status(400).json({error: "sei già stato autenticato"});
        return;
    }

const { email, password } = req.body;
    if (!email || !password) {
    res.status(400).json({ error: "Inserisci email e password." });
    return;
    }
try{
    const [rows] = await connection.execute<UtenteRow[]>(
        "SELECT email, username, password, ruolo FROM utente WHERE email = ?",
        [email]
        );
    const userRow = rows[0];

    if (!userRow) {
        res.status(401).json({ error: "Credenziali non valide." });
        return;
        }



    const passwordCorretta = await bcrypt.compare(password, userRow.password);
        if (!passwordCorretta) {
        res.status(401).json({ error: "Credenziali non valide." });
        return;
        }



    const userPayload: User = {
    email: userRow.email,
    username: userRow.username,
    ruolo: userRow.ruolo,
    };

    setUser(req, res, userPayload);
        res.status(200).json(userPayload);
}catch(error){
        res.status(500).json({error: "Errore interno del server"});
    }

}




export const logout = (req: Request, res: Response) => {
  unsetUser(req, res);
  res.status(200).json({ message: "Logout effettuato con successo." });
};


export const me = (req: Request, res: Response) => {
  const user = getUser(req, res);
  res.status(200).json(user);
};