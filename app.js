/*
Creates and configures the Express application,
registers middleware and API routes, and serves the API documentation and frontend files.
*/
'use strict';

const express = require('express');

const equipmentRoutes = require('./src/routes/equipment.routes');
const bookingRoutes = require('./src/routes/booking.routes');
const lookupRoutes = require('./src/routes/lookup.routes');
const reportRoutes = require('./src/routes/report.routes');

const swaggerUi = require('swagger-ui-express');
const YAML = require('yaml');
const fs = require('fs');
const path = require('path');

const openapiSpec = YAML.parse(
    fs.readFileSync(
        path.join(__dirname, 'docs', 'openapi.yaml'),
        'utf8'
    )
);

function createApp() {
    const app = express();

    app.disable('x-powered-by');
    app.use(express.json({ limit: '16kb' }));

    app.use(
        '/api-docs',
        swaggerUi.serve,
        swaggerUi.setup(openapiSpec)
    );
    app.use('/api/equipment', equipmentRoutes);
    app.use('/api/bookings', bookingRoutes);
    app.use('/api', lookupRoutes);
    app.use('/api/reports', reportRoutes);

    app.get('/api/health', (req, res) => {
        res.status(200).json({
            status: 'ok',
            project: 'nordicrent'
        });
    });
    app.use(express.static(path.join(__dirname, 'public')));

    return app;
}

module.exports = {
    createApp
};






