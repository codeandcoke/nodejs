import express from 'express';
import cors from 'cors';
import knex from 'knex';

// Configuración de la base de datos: tipo, ubicación y otros parámetros
const db = knex({
    client: 'sqlite3',
    connection: {
        filename: 'cities.db'
    },
    useNullAsDefault: true
});

const app = express();
app.use(cors());
app.use(express.json());

// Operación que devuelve todas las ciudades de la base de datos
app.get('/cities', async (req, res) => {
    const result = await db('cities').select('*');

    return res.status(200).json(result);
});

// Operación que devuelve una ciudad determinada
app.get('/cities/:id', async (req, res) => {
    const result = await db('cities').select('*').where({id: req.params.id}).first();

    return res.status(200).json(result);
});

// Operación que registra una nueva ciudad en la base de datos
app.post('/cities', async (req, res) => {
    const result = await db('cities').insert({
        name: req.body.name,
        population: req.body.population,
        altitude: req.body.altitude
    });

    return res.status(201).json({
        id: result[0],
        name: req.body.name,
        population: req.body.population,
        altitude: req.body.altitude
    });
});

// Operación que modifica una ciudad en la base de datos
app.put('/cities/:id', async (req, res) => {
    await db('cities').where({ name: req.params.id }).update({
        population: req.body.population,
        altitude: req.body.altitude
    });

    return res.status(204).json({
        id: req.params.id,
        name: req.params.city,
        population: req.body.population,
        altitude: req.body.altitude
    });
});

// Operación que elimina una ciudad de la base de datos
app.delete('/cities/:id', async (req, res) => {
    const id = req.params.id;
    await db('cities').del().where({name: id});

    return res.status(204).end();
});

app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});
