/*
Handles API errors and sends the correct
error response to the client.
*/
'use strict';

const { ApiError } = require('../utils/ApiError');

function errorHandlers(app) {

    // Handle requests to routes that do not exist
    app.use((_req, _res, next) => {
        next(new ApiError(404, 'NOT_FOUND', 'Route not found'));
    });

    // Handle all application errors
    app.use((err, _req, res, _next) => {
        let status;
        let code;
        let message;

        // Our own API errors
        if (err instanceof ApiError) {
            status = err.status;
            code = err.code;
            message = err.message;

        // MySQL database constraint errors
        } else if ([
            'ER_DUP_ENTRY',
            'ER_NO_REFERENCED_ROW_2',
            'ER_ROW_IS_REFERENCED_2'
        ].includes(err.code)) {
            status = 409;
            code = 'DATABASE_CONFLICT';
            message = 'Database constraint rejected the change';

        // Invalid JSON
        } else if (err.type === 'entity.parse.failed') {
            status = 400;
            code = 'INVALID_JSON';
            message = 'The JSON request body is malformed';

        // Request body too large
        } else if (err.type === 'entity.too.large') {
            status = 413;
            code = 'BODY_TOO_LARGE';
            message = 'The request body is too large';

        // Unexpected errors
        } else {
            status = 500;
            code = 'INTERNAL_ERROR';
            message = 'Internal server error';

            console.error('NordicRent unexpected error:', err);
        }

        res.status(status).json({
            error: {
                code,
                message
            }
        });
    });
}

module.exports = {
    errorHandlers
};