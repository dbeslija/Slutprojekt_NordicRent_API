/* 
Validation functions for incoming API data.
Checks that submitted data has the correct format and valid values 
before it is processed or stored in the databases.
*/
'use strict';

const { positiveId, isObject } = require('./equipment');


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

function validBooking(body) {
    return isObject(body)

        && positiveId(body.customer_id)
        && positiveId(body.depot_id)

        && validDate(body.start_date)
        && validDate(body.end_date)

        && body.start_date < body.end_date

        && Array.isArray(body.booking_lines)
        && body.booking_lines.length > 0


        && body.booking_lines.every(line =>
            isObject(line)
            && positiveId(line.equipment_id)
            && Number.isSafeInteger(line.quantity)
            && line.quantity > 0
            && line.quantity <= 2147483647
        )
//make sure that we dont have dublicate lines with equipment id
        && new Set(
            body.booking_lines.map(line => Number(line.equipment_id))
        ).size === body.booking_lines.length;
}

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