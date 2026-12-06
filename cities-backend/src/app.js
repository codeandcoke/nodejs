import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const cities = {
    '1': {
        name: 'Zaragoza',
        altitude: 199,
        population: 673010
    },
    '2': {
        name: 'Teruel',
        altitude: 488,
        population: 53305
    },
    '3': {
        name: 'Huesca',
        altitude: 915,
        population: 3484578,
    }
};

app.get('/cities', (req, res) => {
    return res.json(cities);
});

app.get('/cities/:city', (req, res) => {
    const city = req.params.city;
    return res.json(cities[city]);
});

app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});