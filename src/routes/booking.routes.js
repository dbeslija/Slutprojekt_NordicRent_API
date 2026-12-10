'use strict';

const express = require('express');
const pool = require('../db/mysql');

const { validBooking } = require('../validators/booking');
const { asyncRoute } = require('../middleware/asyncRoute');

const router = express.Router();

// POST – Create booking with SQL transaction
router.post('/', asyncRoute(async (req, res) => {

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
