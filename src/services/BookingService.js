
'use strict';

class BookingService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllBookings() {
        return await this.repository.findAll();
    }

    async getBookingById(id) {
        return await this.repository.findById(id);
    }

    async bookingExists(id) {
        return await this.repository.findStatusById(id);
    }

    async updateBookingStatus(id, status) {
        return await this.repository.updateStatus(id, status);
    }

    async createBooking(booking) {
        return await this.repository.create(booking);
    }
}

module.exports = { BookingService };
