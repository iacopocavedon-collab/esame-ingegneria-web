// import { connection } from "../utils/db.js";

// export const UserProfile = async(req, res) => {
//     try{//esecuzione della query
//         const [rows] = await connection.execute('SELECT email, nome, cognome, telefono, ruolo, username FROM utente ORDER BY email;');
//         res.json(rows)
//     }catch(error){
//         res.status(500).json({error: "Errorre nel recupero dati"});
//     }
// };