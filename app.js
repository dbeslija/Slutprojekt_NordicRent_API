'use strict';

const express = require('express');

//Den fungerar som en central mottagare och samordnare för inkommande HTTP-förfrågningar
function createApp() {
    const app = express();

    app.disable('x-powered-by');
    app.use(express.json({ limit: '16kb' }));

    return app;
}

module.exports = {
    createApp
};
