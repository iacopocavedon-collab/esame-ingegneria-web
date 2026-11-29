import { connection } from "../utils/db.js";

export const AllEnclosures = async(req, res) =>{
    try{
        const[rows] = await connection.execute('SELECT codice, nome, dimensione FROM recinti;');
        res.json(rows)
    }catch(error){
        res.status(500).json({error: "Errore nel recupero dati"});
    }
}


export const OneEnclosures = async(req, res) => {
    try{
        const [animals] = await connection.execute(`SELECT r.codice, a.nome AS nome_animale, a.specie, a.peso FROM recinti r 
                            LEFT JOIN animali a ON r.codice = a.recinto_codice WHERE r.codice = ?; `, [req.params.n]);
        const [meals_program] = await connection.execute(`SELECT p.nome AS nome_pasto, TIME_FORMAT(p.orario, '%H:%i') AS orario
                            FROM programmazione p WHERE p.codice_recinto = ? ORDER BY p.orario ASC;`,[req.params.n])
        res.json({animals, meals_program})
    }catch(error){
        res.status(500).json({error: "Errore nel recupero dati"});
    }
};
