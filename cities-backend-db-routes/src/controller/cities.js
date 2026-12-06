import { findAllCities, findCity, registerCity, modifyCity, removeCity} from '../service/cities.js';

// Operación que devuelve todas las ciudades de la base de datos
const getCities = (async (req, res) => {
    const data = await findAllCities();

    return res.status(200).json(data);
});

// Operación que devuelve una ciudad determinada
const getCity = (async (req, res) => {
    const data = await findCity(req.params.id);

    return res.status(200).json(data);
});

// Operación que registra una nueva ciudad en la base de datos
const postCity = (async (req, res) => {
    const result = await registerCity(req.body.name, req.body.population, req.body.altitude);

    return res.status(201).json({
        id: result[0],
        name: req.body.name,
        population: req.body.population,
        altitude: req.body.altitude
    });
});

// Operación que modifica una ciudad en la base de datos
const putCity = (async (req, res) => {
    const result = await modifyCity(req.params.id, req.body.name, req.body.population, req.body.altitude);

    return res.status(204).json({
        id: req.params.id,
        name: req.body.name,
        population: req.body.population,
        altitude: req.body.altitude
    });
});

// Operación que elimina una ciudad de la base de datos
const deleteCity = (async (req, res) => {
    await removeCity(req.params.id);

    return res.status(204).end();
});

export {
    getCities,
    getCity,
    postCity,
    putCity,
    deleteCity,
};