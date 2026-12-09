'use strict';

const { ApiError } = require('./ApiError');

function parseId(raw) {
    const text = String(raw);
    const id = Number(text);

    if (
        !/^[1-9]\d*$/.test(text)
        || !Number.isSafeInteger(id)
        || id > 4294967295
    ) {
        throw new ApiError(
            400,
            'INVALID_ID',
            'Use a positive MySQL integer ID'
        );
    }

    return id;
}

module.exports = {
    parseId
};