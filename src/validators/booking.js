'use strict';
/* 
Validation functions for incoming API data.
Checks that submitted data has the correct format and valid values 
before it is processed or stored in the databases.
*/

const { positiveId, isObject } = require('./equipment');

// Check that a date has the format YYYY-MM-DD
// Also checks that the date actually exists
function validDate(value) {
    if (
        typeof value !== 'string'
        || !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return false;
    }

    const [year, month, day] = value.split('-').map(Number);

    const date = new Date(Date.UTC(year, month - 1, day));

    return year >= 1000
        && date.getUTCFullYear() === year
        && date.getUTCMonth() === month - 1
        && date.getUTCDate() === day;
}


// Check that booking data is valid
function validBooking(body) {
    return isObject(body)

        // Customer and depot must have positive IDs
        && positiveId(body.customer_id)
        && positiveId(body.depot_id)

        // Both dates must be valid
        && validDate(body.start_date)
        && validDate(body.end_date)

        // End date cannot be before start date
        && body.start_date <= body.end_date

        // Booking must contain at least one equipment item
        && Array.isArray(body.booking_lines)
        && body.booking_lines.length > 0

        // Each booking line must contain valid equipment ID and quantity
        && body.booking_lines.every(line =>
            isObject(line)
            && positiveId(line.equipment_id)
            && Number.isSafeInteger(line.quantity)
            && line.quantity > 0
            && line.quantity <= 2147483647
        )

        // The same equipment cannot occur twice in one booking
        && new Set(
            body.booking_lines.map(line => Number(line.equipment_id))
        ).size === body.booking_lines.length;
}

// Check that booking status is valid
function validBookingStatus(body) {
    return isObject(body)
        && Object.keys(body).length === 1
        && ['pending', 'confirmed', 'cancelled', 'completed']
            .includes(body.booking_status);
}

module.exports = {
    validDate,
    validBooking,
    validBookingStatus
};