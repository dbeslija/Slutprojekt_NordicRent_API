// Handles all database operations related to bookings.
// Retrieves, creates and updates bookings in the MySQL database.
'use strict';

class BookingRepository {
    constructor(pool) {
        this.pool = pool;
    }

    async findAll() {
        const [bookings] = await this.pool.execute(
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

        return bookings;
    }

    async findById(id) {
        const [bookings] = await this.pool.execute(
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

        if (bookings.length === 0) {
            return null;
        }

        const [bookingLines] = await this.pool.execute(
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

        return {
            ...bookings[0],
            booking_lines: bookingLines
        };
    }

    async findStatusById(id) {
        const [bookings] = await this.pool.execute(
            `SELECT booking_id
             FROM bookings
             WHERE booking_id = ?`,
            [id]
        );

        return bookings.length > 0;
    }

    async updateStatus(id, status) {
        const [result] = await this.pool.execute(
            `UPDATE bookings
             SET booking_status = ?
             WHERE booking_id = ?`,
            [status, id]
        );

        return result.affectedRows;
    }

    async create(booking) {
        const {
            customer_id,
            depot_id,
            start_date,
            end_date,
            booking_lines
        } = booking;

        let connection;

        try {
            connection = await this.pool.getConnection();

            await connection.beginTransaction();

            const [bookingResult] = await connection.execute(
                `INSERT INTO bookings
                    (customer_id, depot_id, start_date, end_date)
                 VALUES (?, ?, ?, ?)`,
                [customer_id, depot_id, start_date, end_date]
            );

            const bookingId = bookingResult.insertId;

            for (const line of booking_lines) {
                await connection.execute(
                    `INSERT INTO booking_lines
                        (booking_id, equipment_id, quantity)
                     VALUES (?, ?, ?)`,
                    [bookingId, line.equipment_id, line.quantity]
                );
            }

            await connection.commit();

            return bookingId;

        } catch (error) {
            if (connection) {
                try {
                    await connection.rollback();
                } catch (rollbackError) {
                    console.error('Rollback failed:', rollbackError.message);
                }
            }

            throw error;

        } finally {
            if (connection) {
                connection.release();
            }
        }
    }
}

module.exports = { BookingRepository };
