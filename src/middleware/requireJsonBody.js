/*
Checks that the request has a JSON Content-Type.
Returns a 415 error if the request is not JSON.
*/
'use strict';

const { ApiError } = require('../utils/ApiError');

function requireJsonBody(req, res, next) {

    if (!req.is('application/json')) {
        return next(
            new ApiError(
                415,
                'UNSUPPORTED_MEDIA_TYPE',
                'Content-Type must be application/json'
            )
        );
    }

    next();
}

module.exports = {
    requireJsonBody
};