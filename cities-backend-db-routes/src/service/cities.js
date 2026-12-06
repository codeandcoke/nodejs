import { db } from '../configuration/database.js';

// Operación que devuelve todas las ciudades de la base de datos
const findAllCities = (async () => {
    const result = await db('cities').select('*');
    return result;
});

// Operación que devuelve una ciudad determinada
const findCity = (async (cityId) => {
    const result = await db('cities').select('*').where({id: cityId}).first();
    return result;
});

// Operación que registra una nueva ciudad en la base de datos
const registerCity = (async (cityName, cityPopulation, cityAltitude) => {
    const result = await db('cities').insert({
        name: cityName,
        population: cityPopulation,
        altitude: cityAltitude
    });

    return result;
});

// Operación que modifica una ciudad en la base de datos
const modifyCity = (async (cityId, cityName, cityPopulation, cityAltitude) => {
    const result = await db('cities').where({ id: cityId }).update({
        name: cityName,
        population: cityPopulation,
        altitude: cityAltitude
    });

    return result;
});

// Operación que elimina una ciudad de la base de datos
const removeCity = (async (cityId) => {
    const result = await db('cities').del().where({id: cityId});
    return result;
});

export {
    findAllCities,
    findCity,
    registerCity,
    modifyCity,
    removeCity,
};