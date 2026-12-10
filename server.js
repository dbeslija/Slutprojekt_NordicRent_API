/*
NordicRent API server.
Handles HTTP requests and coordinates data operations between MySQL and MongoDB.
*/

'use strict';

require('dotenv').config();

const { createApp } = require('./app');
const app = createApp();

// Database connections
const pool = require('./src/db/mysql');
const { connectMongo } = require('./src/db/mongodb');


// Register centralized error handling
const { errorHandlers } = require('./src/middleware/errorHandler');

errorHandlers(app);

// Start server and connect to databases

const PORT = process.env.PORT || 3007;


async function startServer() {

    try {

        // Connect to MongoDB before starting the server
        await connectMongo();

        console.log('Connected to MongoDB');

        // Check MySQL connection
        await pool.query('SELECT 1');

        console.log('Connected to MySQL');

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error('Could not start server:', error.message);

        process.exit(1);

    }

}

startServer();