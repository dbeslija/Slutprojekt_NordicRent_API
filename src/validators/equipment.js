'use strict';

function positiveId(value) {
    return /^[1-9]\d*$/.test(String(value ?? ''))
        && Number.isSafeInteger(Number(value));
}

function isObject(value) {
    return value !== null
        && typeof value === 'object'
        && !Array.isArray(value);
}

function validEquipment(body) {
    if (!isObject(body)) {
        return false;
    }

    const allowedFields = [
        'name',
        'dailyRate',
        'category',
        'depot',
        'status'
    ];

    const keys = Object.keys(body);

    if (
        keys.length !== allowedFields.length
        || !keys.every(key => allowedFields.includes(key))
    ) {
        return false;
    }

    return typeof body.name === 'string'
        && body.name.trim().length > 0
        && body.name.trim().length <= 100

        && (
            typeof body.dailyRate === 'number'
            || (
                typeof body.dailyRate === 'string'
                && body.dailyRate.trim() !== ''
            )
        )
        && Number.isFinite(Number(body.dailyRate))
        && Number(body.dailyRate) >= 0
        && Number(body.dailyRate) <= 99999999.99
        && /^\d+(\.\d{1,2})?$/.test(String(body.dailyRate).trim())

        && typeof body.category === 'string'
        && body.category.trim().length >= 2
        && typeof body.depot === 'string'
        && body.depot.trim().length >= 2

        && ['available', 'unavailable'].includes(body.status);
}

function validEquipmentPatch(body) {
    if (!isObject(body)) {
        return false;
    }

    const allowedFields = [
        'name',
        'dailyRate',
        'category',
        'depot',
        'status'
    ];

    const keys = Object.keys(body);

    if (keys.length === 0 || !keys.every(key => allowedFields.includes(key))) {
        return false;
    }

    if ('name' in body) {
        if (
            typeof body.name !== 'string'
            || body.name.trim().length === 0
            || body.name.trim().length > 100
        ) {
            return false;
        }
    }

    if ('dailyRate' in body) {
        if (
            !(
                typeof body.dailyRate === 'number'
                || (
                    typeof body.dailyRate === 'string'
                    && body.dailyRate.trim() !== ''
                )
            )
            || !Number.isFinite(Number(body.dailyRate))
            || Number(body.dailyRate) < 0
            || Number(body.dailyRate) > 99999999.99
            || !/^\d+(\.\d{1,2})?$/.test(String(body.dailyRate).trim())
        ) {
            return false;
        }
    }

if (
    'category' in body
    && (
        typeof body.category !== 'string'
        || body.category.trim().length < 2
    )
) {
    return false;
}

if (
    'depot' in body
    && (
        typeof body.depot !== 'string'
        || body.depot.trim().length < 2
    )
) {
    return false;
}

    if (
        'status' in body
        && !['available', 'unavailable'].includes(body.status)
    ) {
        return false;
    }

    return true;
}


function validEquipmentFilters(filters) {
    const allowedSortValues = [
        'name',
        '-name',
        'dailyRate',
        '-dailyRate'
    ];

    if (filters.status !== undefined
        && !['available', 'unavailable'].includes(filters.status)) {
        return false;
    }

    if (filters.category !== undefined
        && (typeof filters.category !== 'string'
            || filters.category.trim().length < 2)) {
        return false;
    }

    if (filters.depot !== undefined
        && (typeof filters.depot !== 'string'
            || filters.depot.trim().length < 2)) {
        return false;
    }

    if (filters.sort !== undefined
        && !allowedSortValues.includes(filters.sort)) {
        return false;
    }

    return true;
}

module.exports = {
    positiveId,
    isObject,
    validEquipment,
    validEquipmentPatch,
    validEquipmentFilters
};
