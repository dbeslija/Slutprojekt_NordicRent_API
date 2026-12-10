'use strict';

class EquipmentRepository {
    constructor(pool) {
        this.pool = pool;
    }

    async findAll() {
        const [rows] = await this.pool.execute(
            `SELECT
                e.equipment_id,
                e.equipment_name,
                e.daily_price,
                c.category_name,
                d.depot_name
            FROM equipment AS e
            JOIN categories AS c
                ON e.category_id = c.category_id
            JOIN depots AS d
                ON e.depot_id = d.depot_id
            ORDER BY e.equipment_id`
        );

        return rows;
    }

    async create(equipment) {
        const {
            equipment_name,
            daily_price,
            category_id,
            depot_id
        } = equipment;

        const [result] = await this.pool.execute(
            `INSERT INTO equipment
                (equipment_name, daily_price, category_id, depot_id)
             VALUES (?, ?, ?, ?)`,
            [
                equipment_name,
                daily_price,
                category_id,
                depot_id
            ]
        );

        return result.insertId;
    }

    async findById(id) {
        const [rows] = await this.pool.execute(
            `SELECT
                e.equipment_id,
                e.equipment_name,
                e.daily_price,
                c.category_name,
                d.depot_name
            FROM equipment AS e
            JOIN categories AS c
                ON e.category_id = c.category_id
            JOIN depots AS d
                ON e.depot_id = d.depot_id
            WHERE e.equipment_id = ?`,
            [id]
        );

        return rows[0] || null;
    }

    async update(id, equipment) {
        const {
            equipment_name,
            daily_price,
            category_id,
            depot_id
        } = equipment;

        const [result] = await this.pool.execute(
            `UPDATE equipment
             SET
                equipment_name = ?,
                daily_price = ?,
                category_id = ?,
                depot_id = ?
             WHERE equipment_id = ?`,
            [
                equipment_name,
                daily_price,
                category_id,
                depot_id,
                id
            ]
        );

        return result.affectedRows;
    }

    async delete(id) {
        const [result] = await this.pool.execute(
            `DELETE FROM equipment
             WHERE equipment_id = ?`,
            [id]
        );

        return result.affectedRows;
    }
}

module.exports = { EquipmentRepository };

