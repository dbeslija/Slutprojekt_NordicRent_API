'use strict';

const express = require('express');
const pool = require('../db/mysql');

const {
    validBooking,
    validBookingStatus
} = require('../validators/booking');

const { asyncRoute } = require('../middleware/asyncRoute');
const { requireJsonBody } = require('../middleware/requireJsonBody');

const router = express.Router();

// GET – Retrieve all bookings
router.get('/', asyncRoute(async (req, res) => {

    const [bookings] = await pool.execute(
        `SELECT
            b.booking_id,
            DATE_FORMAT(b.start_date, '%Y-%m-%d') AS start_date,
            DATE_FORMAT(b.end_date, '%Y-%m-%d') AS end_date,
            b.booking_status,
            c.first_name,
            c.last_name,
            d.depot_name
         FROM bookings AS b
         JOIN customers AS c
            ON b.customer_id = c.customer_id
         JOIN depots AS d
            ON b.depot_id = d.depot_id
         ORDER BY b.booking_id ASC`
    );

    return res.json(bookings);
}));

// GET – Retrieve one booking with its booking lines
router.get('/:id', asyncRoute(async (req, res) => {

    const { id } = req.params;

    // Check that booking ID is valid
    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
        return res.status(400).json({
            error: 'Invalid booking ID'
        });
    }

    // Retrieve the booking
    const [bookings] = await pool.execute(
        `SELECT
            b.booking_id,
            DATE_FORMAT(b.start_date, '%Y-%m-%d') AS start_date,
            DATE_FORMAT(b.end_date, '%Y-%m-%d') AS end_date,
            b.booking_status,
            c.first_name,
            c.last_name,
            d.depot_name
         FROM bookings AS b
         JOIN customers AS c
            ON b.customer_id = c.customer_id
         JOIN depots AS d
            ON b.depot_id = d.depot_id
         WHERE b.booking_id = ?`,
        [id]
    );

    // Check if the booking exists
    if (bookings.length === 0) {
        return res.status(404).json({
            error: 'Booking not found'
        });
    }

    // Retrieve booking lines
    const [bookingLines] = await pool.execute(
        `SELECT
            e.equipment_name,
            e.daily_price,
            bl.quantity
         FROM booking_lines AS bl
         JOIN equipment AS e
            ON bl.equipment_id = e.equipment_id
         WHERE bl.booking_id = ?
         ORDER BY bl.booking_line_id ASC`,
        [id]
    );

    return res.json({
        ...bookings[0],
        booking_lines: bookingLines
    });
}));
// PATCH – Update booking status
router.patch('/:id/status', requireJsonBody, asyncRoute(async (req, res) => {

    const id = Number(req.params.id);

    // Check that booking ID is valid
    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid booking ID'
        });
    }

    // Validate booking status
    if (!validBookingStatus(req.body)) {
        return res.status(400).json({
            error: 'Invalid booking status'
        });
    }

    // Check that booking exists
    const [bookings] = await pool.execute(
        `SELECT booking_id
         FROM bookings
         WHERE booking_id = ?`,
        [id]
    );

    if (bookings.length === 0) {
        return res.status(404).json({
            error: 'Booking not found'
        });
    }

    // Update booking status
    await pool.execute(
        `UPDATE bookings
         SET booking_status = ?
         WHERE booking_id = ?`,
        [req.body.booking_status, id]
    );

    return res.json({
        booking_id: id,
        booking_status: req.body.booking_status
    });

}));

// POST – Create booking with SQL transaction
router.post('/', requireJsonBody, asyncRoute(async (req, res) => {

    let connection;

    // Validate booking data
    if (!validBooking(req.body)) {
        return res.status(400).json({
            error: 'Invalid booking data'
        });
    }

    const {
        customer_id,
        depot_id,
        start_date,
        end_date,
        booking_lines
    } = req.body;

    try {

        // Get a connection from the pool
        connection = await pool.getConnection();

        // Start transaction
        await connection.beginTransaction();

        // Insert booking
        const [bookingResult] = await connection.execute(
            `INSERT INTO bookings
                (customer_id, depot_id, start_date, end_date)
             VALUES (?, ?, ?, ?)`,
            [customer_id, depot_id, start_date, end_date]
        );

        // Get the newly created booking_id
        const bookingId = bookingResult.insertId;

        // Insert each equipment item into booking_lines
        for (const line of booking_lines) {

            await connection.execute(
                `INSERT INTO booking_lines
                    (booking_id, equipment_id, quantity)
                 VALUES (?, ?, ?)`,
                [bookingId, line.equipment_id, line.quantity]
            );

        }

        // Save all changes
        await connection.commit();

        return res.status(201).json({
            message: 'Booking created successfully',
            booking_id: bookingId
        });

    } catch (error) {

        // Undo all changes if something fails
        if (connection) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error('Rollback failed:', rollbackError.message);
            }
        }

        throw error;

    } finally {

        // Release connection back to the pool
        if (connection) {
            connection.release();
        }

    }

}));

module.exports = router;
