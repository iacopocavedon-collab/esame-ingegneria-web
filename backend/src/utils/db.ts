import { createConnection, type Connection } from "mysql2/promise";

export const connection: Connection = await createConnection({ //creazione connessione
    host: "localhost",
    user: "root",
    password: "",
    database: "UniSafari",
})