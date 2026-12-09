'use strict';

const { positiveId, isObject } = require('./equipment');

// Check that equipment report data is valid
function validReport(body) {
    return isObject(body)
        && positiveId(body.equipmentId)
        && typeof body.notes === 'string'
        && Array.isArray(body.checklist)
        && body.checklist.every(item =>
            typeof item === 'string'
        )
        && typeof body.damageFlag === 'boolean';
}

module.exports = {
    validReport
};