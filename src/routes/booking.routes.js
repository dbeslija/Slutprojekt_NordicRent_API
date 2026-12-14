
'use strict';

const express = require('express');

const { BookingRepository } =
    require('../repositories/BookingRepository');

const { BookingService } =
    require('../services/BookingService');

const {
    validBooking,
    validBookingStatus
} = require('../validators/booking');

const { asyncRoute } = require('../middleware/asyncRoute');
const { requireJsonBody } = require('../middleware/requireJsonBody');

const pool = require('../db/mysql');
const bookingRepository = new BookingRepository(pool);
const bookingService = new BookingService(bookingRepository);

const router = express.Router();

// GET – Retrieve all bookings
router.get('/', asyncRoute(async (req, res) => {

    const bookings = await bookingService.getAllBookings();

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
    const booking = await bookingService.getBookingById(id);

    // Check if the booking exists
    if (!booking) {
        return res.status(404).json({
            error: 'Booking not found'
        });
    }

    return res.json(booking);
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
    const bookingExists = await bookingService.bookingExists(id);

    if (!bookingExists) {
        return res.status(404).json({
            error: 'Booking not found'
        });
    }

    // Update booking status
   await bookingService.updateBookingStatus(id, req.body.booking_status);

    return res.json({
        booking_id: id,
        booking_status: req.body.booking_status
    });
}));

// POST – Create booking with SQL transaction
router.post('/', requireJsonBody, asyncRoute(async (req, res) => {

    // Validate booking data
    if (!validBooking(req.body)) {
        return res.status(400).json({
            error: 'Invalid booking data'
        });
    }

    const bookingId = await bookingService.createBooking(req.body);

    return res.status(201).json({
        message: 'Booking created successfully',
        booking_id: bookingId
    });
}));

module.exports = router;
