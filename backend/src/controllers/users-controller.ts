// import { connection } from "../utils/db.js";
// import { type Request, type Response } from "express";

// export const UserProfile = async(_req: Request, res: Response) => {
//     try{//esecuzione della query
//         const [rows] = await connection.execute('SELECT email, nome, cognome, telefono, ruolo, username FROM utente ORDER BY email;');
//         res.json(rows)
//     }catch(error){
//         res.status(500).json({error: "Errorre nel recupero dati"});
//     }
// };