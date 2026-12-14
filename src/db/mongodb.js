'use strict';

const { MongoClient } = require('mongodb');

const client = new MongoClient(
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017'
);

let reports;


async function connectMongo() {

    await client.connect();

    const db = client.db(process.env.MONGO_DB || 'nordicrent');

    reports = db.collection('reports');
}


function reportsCollection() {

    if (!reports) {
        throw new Error('MongoDB is not connected');
    }

    return reports;
}


async function closeMongo() {

    await client.close();
}

module.exports = {
    connectMongo,
    reportsCollection
};
