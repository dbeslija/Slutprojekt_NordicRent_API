/*
Starts the NordicRent API server, establishes database connections,
and initializes centralized error handling.
*/

'use strict';

require('dotenv').config();

const { createApp } = require('./app');
const app = createApp();

const pool = require('./src/db/mysql');
const { connectMongo } = require('./src/db/mongodb');

const { errorHandlers } = require('./src/middleware/errorHandler');

errorHandlers(app);

const PORT = process.env.PORT || 3007;


async function startServer() {

    try {

        await connectMongo();

        console.log('Connected to MongoDB');

        await pool.query('SELECT 1');

        console.log('Connected to MySQL');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error('Could not start server:', error.message);

        process.exit(1);

    }

}

startServer();