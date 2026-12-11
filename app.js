'use strict';

const express = require('express');

const equipmentRoutes = require('./src/routes/equipment.routes');
const bookingRoutes = require('./src/routes/booking.routes');
const lookupRoutes = require('./src/routes/lookup.routes');
const reportRoutes = require('./src/routes/report.routes');

//Den fungerar som en central mottagare och samordnare för inkommande HTTP-förfrågningar
function createApp() {
    const app = express();

    app.disable('x-powered-by');
    app.use(express.json({ limit: '16kb' }));

    app.use('/api/equipment', equipmentRoutes);
    app.use('/api/bookings', bookingRoutes);
    app.use('/api', lookupRoutes);
    app.use('/api/reports', reportRoutes);

    return app;
}

module.exports = {
    createApp
};






