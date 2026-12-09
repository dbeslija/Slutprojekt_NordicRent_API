'use strict';

// Check that an ID is a positive integer
function positiveId(value) {
    return /^[1-9]\d*$/.test(String(value ?? ''))
        && Number.isSafeInteger(Number(value));
}


// Check that the submitted data is an object
// Arrays and null are not accepted
function isObject(value) {
    return value !== null
        && typeof value === 'object'
        && !Array.isArray(value);
}

// Check that equipment data is valid
function validEquipment(body) {
    return isObject(body)

        // Equipment name must be a non-empty string
        && typeof body.equipment_name === 'string'
        && body.equipment_name.trim().length > 0
        && body.equipment_name.trim().length <= 100

        // Daily price must be a valid number with up to two decimals
        // The value must fit the MySQL DECIMAL(10,2) column
        && (
            typeof body.daily_price === 'number'
            || (
                typeof body.daily_price === 'string'
                && body.daily_price.trim() !== ''
            )
        )
        && Number.isFinite(Number(body.daily_price))
        && Number(body.daily_price) >= 0
        && Number(body.daily_price) <= 99999999.99
        && /^\d+(\.\d{1,2})?$/.test(String(body.daily_price).trim())

        // Category and depot must have positive IDs
        && positiveId(body.category_id)
        && positiveId(body.depot_id);
}

module.exports = {
    positiveId,
    isObject,
    validEquipment
};

