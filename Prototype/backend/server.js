const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT_BACK;

app.use(express.json());
app.use(cors());


const db = new Pool({
    host: process.env.HOST_DB,
    user: process.env.USER_DB,
    password: process.env.MDP_DB,
    database: process.env.NAME_DB,
    port: process.env.PORT_DB,
    max: 10,
    idleTimeoutMillis: 30000
});

// Test
db.connect((err, client, release) => {
    if (err) {
        console.error('Erreur de connexion à la DB PostGreSQL :', err.message);
    } else {
        console.log('Connecté à la base de données PostgreSQL via Pool !');
        release();
    }
});


// Route recuperation des temperature
app.get('/api/temp-eau', (req, res) => {

const { departement } = req.query;
    
    if (!departement) {
        return res.status(400).json({ error: "Code dep requis" });
    }

const sql = `
        WITH dernieres_valeurs AS (
            SELECT DISTINCT ON (s.code_station) 
                t.resultat
            FROM stations s
            JOIN temperatures t ON s.code_station = t.code_station
            WHERE s.departement = $1
            ORDER BY s.code_station, t.date_mesure DESC
        )
        SELECT ROUND(AVG(resultat)::numeric, 2) as moyenne 
        FROM dernieres_valeurs;
    `;
    db.query(sql, [departement], (err, result) => {
        if (err) {
            console.error('Erreur lors de la récupération :', err);
            return res.status(500).json({ error: err.message });
        }
        res.json(result.rows[0]);
    });
});


app.get('/api/velo', (req, res) => {
    const { code_postal } = req.query;
    
    if (!code_postal) {
        return res.status(400).json({ error: "Code postal requis" });
    }

    const sql = `
        WITH communes_cibles AS (
            SELECT "#Code_commune_INSEE" as code_insee, "Nom_de_la_commune"
            FROM insee_code
            WHERE "Code_postal" = $1
        ),
        date_max_par_commune AS (
            SELECT geocode_commune, MAX(date_mesure) as derniere_date
            FROM velo_commune
            WHERE geocode_commune IN (SELECT code_insee FROM communes_cibles)
            GROUP BY geocode_commune
        )
        SELECT 
            SUM(CAST(v.valeur AS NUMERIC)) as total_places,
            MAX(v.date_mesure) as date_donnee,
            STRING_AGG(DISTINCT c."Nom_de_la_commune", ', ') as villes 
        FROM velo_commune v
        INNER JOIN communes_cibles c 
            ON v.geocode_commune = c.code_insee
        INNER JOIN date_max_par_commune d 
            ON v.geocode_commune = d.geocode_commune 
            AND v.date_mesure = d.derniere_date
    `;

    db.query(sql, [code_postal], (err, result) => {
        if (err) {
            console.error('Erreur SQL Velo :', err);
            return res.status(500).json({ error: err.message });
        }

        if (result.rows.length === 0 || result.rows[0].total_places === null) {
            return res.json({ 
                total_places: 0, 
                villes: "", 
                date_donnee: null,
                message: "Pas de données pour ce code postal"
            });
        }
        
        res.json(result.rows[0]);
    });
});




app.get('/api/air', (req, res) => {
    const { code_postal } = req.query;
    
    if (!code_postal) {
        return res.status(400).json({ error: "Code postal requis" });
    }

const sql = `
        SELECT a."lib_qual"
        FROM "air" a
        INNER JOIN insee_code i ON a."code_zone" = i."#Code_commune_INSEE"
        WHERE i."Code_postal" = $1
        ORDER BY a."code_qual" DESC
        LIMIT 1
    `;

    db.query(sql, [code_postal], (err, result) => {
        if (err) {
            console.error('Erreur SQL air :', err);
            return res.status(500).json({ error: err.message });
        }

        if (result.rows.length === 0 || result.rows[0].total_places === null) {
            return res.json({ 
                total_places: 0, 
                villes: "", 
                date_donnee: null,
                message: "Pas de données pour ce code postal"
            });
        }
        
        res.json(result.rows[0]);
    });
});



app.get('/api/all', async (req, res) => {
    const { code_postal } = req.query;

    if (!code_postal || code_postal.length < 2) {
        return res.status(400).json({ error: "Code postal valide requis" });
    }

    const departement = code_postal.substring(0, 2);

    const air = `
        SELECT a."lib_qual"
        FROM "air" a
        INNER JOIN insee_code i ON a."code_zone" = i."#Code_commune_INSEE"
        WHERE i."Code_postal" = $1
        ORDER BY a."code_qual" DESC
        LIMIT 1
    `;

    const velo = `
        WITH communes_cibles AS (
            SELECT "#Code_commune_INSEE" as code_insee, "Nom_de_la_commune"
            FROM insee_code
            WHERE "Code_postal" = $1
        ),
        date_max_par_commune AS (
            SELECT geocode_commune, MAX(date_mesure) as derniere_date
            FROM velo_commune
            WHERE geocode_commune IN (SELECT code_insee FROM communes_cibles)
            GROUP BY geocode_commune
        )
        SELECT 
            SUM(CAST(v.valeur AS NUMERIC)) as total_places,
            MAX(v.date_mesure) as date_donnee,
            STRING_AGG(DISTINCT c."Nom_de_la_commune", ', ') as villes 
        FROM velo_commune v
        INNER JOIN communes_cibles c 
            ON v.geocode_commune = c.code_insee
        INNER JOIN date_max_par_commune d 
            ON v.geocode_commune = d.geocode_commune 
            AND v.date_mesure = d.derniere_date
    `;

    const tempEau = ` 
        WITH dernieres_valeurs AS (
            SELECT DISTINCT ON (s.code_station) 
                t.resultat
            FROM stations s
            JOIN temperatures t ON s.code_station = t.code_station
            WHERE s.departement = $1
            ORDER BY s.code_station, t.date_mesure DESC
        )
        SELECT ROUND(AVG(resultat)::numeric, 2) as moyenne 
        FROM dernieres_valeurs;
    `;

    try {
        const [resAir, resVelo, resEau] = await Promise.all([
            db.query(air, [code_postal]),
            db.query(velo, [code_postal]),
            db.query(tempEau, [departement])
        ]);

        res.json({
            velo: resVelo.rows[0] || null,
            air: resAir.rows[0] || null,
            eau: resEau.rows[0] || null 
        });

    } catch (err) {
        console.error('Erreur globale :', err);
        res.status(500).json({ error: err.message });
    }
});

// Test
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Le serveur fonctionne correctement avec PostgreSQL' });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});