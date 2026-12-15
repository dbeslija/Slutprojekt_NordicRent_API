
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

router.get('/', asyncRoute(async (req, res) => {

    const bookings = await bookingService.getAllBookings();

    return res.json(bookings);
}));

router.get('/:id', asyncRoute(async (req, res) => {

    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
        return res.status(400).json({
            error: 'Invalid booking ID'
        });
    }


    const booking = await bookingService.getBookingById(id);

    
    if (!booking) {
        return res.status(404).json({
            error: 'Booking not found'
        });
    }

    return res.json(booking);
}));


router.patch('/:id/status', requireJsonBody, asyncRoute(async (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid booking ID'
        });
    }


    if (!validBookingStatus(req.body)) {
        return res.status(400).json({
            error: 'Invalid booking status'
        });
    }

    const bookingExists = await bookingService.bookingExists(id);

    if (!bookingExists) {
        return res.status(404).json({
            error: 'Booking not found'
        });
    }

   await bookingService.updateBookingStatus(id, req.body.booking_status);

    return res.json({
        booking_id: id,
        booking_status: req.body.booking_status
    });
}));


router.post('/', requireJsonBody, asyncRoute(async (req, res) => {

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
