import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const cities = {
    'Zaragoza': {
        altitude: 199,
        population: 673010
    },
    'Huesca': {
        altitude: 488,
        population: 53305
    },
    'Teruel': {
        altitude: 915,
        population: 25900
    }
};

app.get('/cities', (req, res) => {
    res.status(200).json(cities);
});

app.get('/cities/:city', (req, res) => {
    const city = req.params.city;
    res.status(200).json(cities[city]);
});

app.post('/cities', (req, res) => {
    const name = req.body.name;
    const altitude = req.body.altitude;
    const population = req.body.population;
    if (typeof population !== 'number' || population <= 0) {
        res.status(400).json({
            error: 'population debe ser un número mayor que cero'
        });
    }

    cities[name] = {
        altitude: altitude,
        population: population
    };

    res.status(201).json(cities[name]);
});

app.delete('/cities/:city', (req, res) => {
    const name = req.params.city;
    if (cities[name] === undefined) {
        res.status(404).json({
            error: 'No se ha podido encontrar la ciudad'
        });
    }

    delete cities[name];

    res.status(204).end();
});

app.put('/cities/:city', (req, res) => {
    const name = req.params.city;
    const altitude = req.body.altitude;
    const population = req.body.population;

    cities[name] = {
        altitude: altitude,
        population: population
    };

    res.status(200).json(cities[name]);
});


app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});