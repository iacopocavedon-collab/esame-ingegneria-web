import { connection } from "../utils/db.js";
import { type Request, type Response } from "express";
import { getUser } from "../utils/auth.js"
import { type RowDataPacket, type ResultSetHeader } from "mysql2";
import bcrypt from "bcrypt";




interface UtenteInfoRow extends RowDataPacket {
    email: string;
    username: string;
    nome: string;
    cognome: string;
    telefono: string | null;
    ruolo: string;
}

interface UtenteTwoFactorRow extends RowDataPacket {
    two_factor_attivo: number;

}

interface UtentePasswordRow extends RowDataPacket {
    password: string;

}

interface UtenteNotificationRow extends RowDataPacket {
    notif_recinti_email: number;
    notif_recinti_sms: number;
    notif_distributori_email: number;
    notif_distributori_sms: number;
}


export const getMyInfo = async (req: Request, res: Response) => { // trova le info utente
    try {
        const currentUser = getUser(req, res);
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta." });
            return;
        }

        const [rows] = await connection.execute<UtenteInfoRow[]>(`SELECT email, username, nome, 
                cognome, telefono, ruolo FROM utente WHERE email = ?`, [currentUser.email]);
        const userRow = rows[0];

        if (!userRow) {
            res.status(404).json({ error: "Utente non trovato" });
        } else {
            res.status(200).json(userRow);
        }



    } catch (error) {
        console.error(error, "DB");
        res.status(500).json({ error: "Errore nel recupero dati" });
    }
};

export const updateMyInfo = async (req: Request, res: Response) => { // aggiorna info utente 
    try {
        const currentUser = getUser(req, res);
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta." });
            return;
        }

        const { nome, cognome, telefono } = req.body;
        if (!nome || !cognome) {
            res.status(400).json({ error: "non hai inserito nome e cognome." });
            return;
        }

        const [result] = await connection.execute<ResultSetHeader>(`UPDATE utente SET nome = ?, cognome = ?, telefono = ? WHERE email = ?`
            , [nome, cognome, telefono || null, currentUser.email])
        if (result.affectedRows === 0) { //i tre uguali corrispondono ad una uguaglianza stretta, in questo caso è una verifica dell'esistenza dell'email 
            res.status(404).json({ error: "utente non trovato" })
        } else {

            res.status(200).json({ message: "dati utente aggiornati con successo" })
        }
    } catch (error) {
        console.error(error, "DB");
        res.status(500).json({ error: "Errore nell'aggiornamento dei dati" });
    }

}

export const getMySecurity = async (req: Request, res: Response) => { // trova info sicurezza utente 
    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        }
        const [rows] = await connection.execute<UtenteTwoFactorRow[]>(`SELECT two_factor_attivo 
                FROM utente WHERE email = ?`, [currentUser.email]);
        const userRow = rows[0];
        if (!userRow) {
            res.status(404).json({ error: "utente non trovato" });
        } else {
            res.status(200).json({ two_factor_attivo: Boolean(userRow.two_factor_attivo) });
        }
    } catch (error) {
        console.error(error, "DB");
        res.status(500).json({ error: "Errore recupero impostazione di sicurezza" });
    }


}



export const updateMySecurity = async (req: Request, res: Response) => { // aggiorna info sicurezza utente 


    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        }
        if (typeof req.body.two_factor_attivo === "boolean") {
            await connection.execute<ResultSetHeader>(`UPDATE utente SET two_factor_attivo = ? 
                    WHERE email = ?`, [req.body.two_factor_attivo, currentUser.email]);
            res.status(200).json({ message: "2FA aggiornata" });
        } else if (req.body.oldPassword && req.body.newPassword) {
            const { oldPassword, newPassword } = req.body;
            const [rows] = await connection.execute<UtentePasswordRow[]>(`SELECT password FROM utente WHERE email = ?`, [currentUser.email]);
            const userRow = rows[0];

            if (!userRow) {
                res.status(404).json({ error: "Utente non trovato" });
                return;
            }
            const passwordCorretta = await bcrypt.compare(oldPassword, userRow.password);
            if (!passwordCorretta) {
                res.status(401).json({ error: "Password attuale non corretta" });
                return;
            }
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            await connection.execute<ResultSetHeader>(`UPDATE utente SET password = ? WHERE email = ?`,
                [hashedPassword, currentUser.email]);
            res.status(200).json({ message: "Password aggiornata con successo." });

        } else {
            res.status(400).json({ error: "Dati non validi o incompleti." });
        }


    } catch (error) {
        console.error(error, "DB");
        res.status(500).json({ error: "Errore nell'aggiornamento della sicurezza" });
    }
}

export const getNotifications = async (req: Request, res: Response) => { // trova info notifiche utente 


    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        }
        const [rows] = await connection.execute<UtenteNotificationRow[]>(`SELECT notif_recinti_email, notif_recinti_sms, notif_distributori_email, 
                notif_distributori_sms FROM utente WHERE email = ? `, [currentUser.email]);
        const userRow = rows[0];
        if (!userRow) {
            res.status(404).json({ error: "utente non trovato" });
        } else {
            res.status(200).json({ notif_recinti_email: Boolean(userRow.notif_recinti_email), notif_recinti_sms: Boolean(userRow.notif_recinti_sms), notif_distributori_email: Boolean(userRow.notif_distributori_email), notif_distributori_sms: Boolean(userRow.notif_distributori_sms) });
        }

    } catch (error) {
        console.error(error, "DB")
        res.status(500).json({ error: "errore nel recupero dei dati" })
    }
}

export const updateNotifications = async (req: Request, res: Response) => { // aggiorna info notifiche utente 

    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        }
        const { notif_distributori_email, notif_distributori_sms, notif_recinti_email, notif_recinti_sms } = req.body;

        if (typeof notif_distributori_email === "boolean" && typeof notif_distributori_sms === "boolean" && typeof notif_recinti_email === "boolean" && typeof notif_recinti_sms === "boolean") {
            const [result] = await connection.execute<ResultSetHeader>(`UPDATE utente SET notif_recinti_email = ?, notif_recinti_sms = ?, notif_distributori_email = ?,
                    notif_distributori_sms = ? WHERE email = ?`, [notif_recinti_email, notif_recinti_sms, notif_distributori_email, notif_distributori_sms, currentUser.email]);
            if (result.affectedRows === 0) {
                res.status(404).json({ error: "errore" });
            } else {
                res.status(200).json({ message: "OK" });
            }
        } else {
            res.status(400).json({ error: "richiesta non valida" });
            return;
        }

    } catch (error) {
        console.error(error, "DB")
        res.status(500).json({ error: "errore nel recupero dei dati" })
    }
}


export const getAllUser = async (req: Request, res: Response) => {

    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        } else if (currentUser.ruolo !== "amministratore") {
            res.status(403).json({ error: "Accesso negato" });
            return;
        }
        const [rows] = await connection.execute<UtenteInfoRow[]>(`SELECT email, username, nome, cognome, telefono, ruolo FROM utente ORDER BY cognome, nome;`);
        res.status(200).json(rows);



    } catch (error) {
        console.error(error, "DB");
        res.status(500).json({ error: "errore nel recupero dati" });
    }
}


export const createUser = async (req: Request, res: Response) => {
    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        } else if (currentUser.ruolo !== "amministratore") {
            res.status(403).json({ error: "Accesso negato" });
            return;
        }

        const { email, username, nome, cognome, telefono, password, ruolo } = req.body;
        if (!email || !username || !nome || !cognome || !password || !ruolo) {
            res.status(400).json({ error: "dati non presenti" });
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await connection.execute<ResultSetHeader>(`INSERT INTO utente (email, username, nome, cognome, telefono, 
                password, ruolo, two_factor_attivo, notif_recinti_email, notif_recinti_sms, 
                notif_distributori_email, notif_distributori_sms) VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, 0, 0, 0)`,
            [email, username, nome, cognome, telefono || null, hashedPassword, ruolo]);
        res.status(201).json({ message: "Utente creato con successo." });

    } catch (error) {
        if ((error as { code?: string }).code === "ER_DUP_ENTRY") {
            res.status(409).json({ error: "Email o username già in uso." });
            return;
        }
        console.error(error, "DB");
        res.status(500).json({ error: "Errore nella creazione dell'utente." });
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        } else if (currentUser.ruolo !== "amministratore") {
            res.status(403).json({ error: "Accesso negato" });
            return;
        }

        const { email, ruolo } = req.body;
        if (!email || !ruolo) {
            res.status(400).json({ error: "dati non presenti" });
            return;
        }
        if (email === currentUser.email) {
            res.status(400).json({ error: "non puoi declassarti" });
            return;
        }

        const [result] = await connection.execute<ResultSetHeader>(`UPDATE utente SET ruolo = ? WHERE email = ? `, [ruolo, email]);
        if (result.affectedRows === 0) {
            res.status(404).json({ error: "utente non trovato" });
        } else {
            res.status(200).json({ message: "OK" });
        }

    } catch (error) {
        console.error(error, "DB");
        res.status(500).json({ error: "Errore nell'aggiornamento dell'utente." });
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const currentUser = getUser(req, res);//solito controllo user
        if (!currentUser) {
            res.status(401).json({ error: "Autenticazione richiesta" });
            return;
        } else if (currentUser.ruolo !== "amministratore") {
            res.status(403).json({ error: "Accesso negato" });
            return;
        }
        const { email } = req.body;
        if (!email) {
            res.status(400).json({ error: "dati non presenti" });
            return;
        }
        if (email === currentUser.email) {
            res.status(400).json({ error: "non puoi auto eliminarti" });
            return;
        }
        const [result] = await connection.execute<ResultSetHeader>(`DELETE FROM utente WHERE email = ?`, [email]);
        if (result.affectedRows === 0) {
            res.status(404).json({ error: "utente non trovato" });
        } else {
            res.status(200).json({ message: "OK" });
        }



    } catch (error) {
        if ((error as { code?: string }).code === "ER_ROW_IS_REFERENCED_2") {
            res.status(409).json({ error: "impossibile eliminare utente perchè ancora associato alle attività o record all'interno del sistema" });
            return;
        }
        console.error(error, "DB");
        res.status(500).json({ error: "Errore nell'eliminazione dell'utente." });
    }
}