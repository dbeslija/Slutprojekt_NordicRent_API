/*
Runs async route functions and sends errors
to the central error handler.
*/
'use strict';

function asyncRoute(handler) {
    return (req, res, next) => {
        Promise.resolve()
            .then(() => handler(req, res, next))
            .catch(next);
    };
}

module.exports = {
    asyncRoute
};