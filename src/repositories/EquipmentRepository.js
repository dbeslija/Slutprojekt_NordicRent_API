'use strict';

const { ApiError } = require('../utils/ApiError');

class EquipmentRepository {
    constructor(pool) {
        this.pool = pool;
    }

    async resolveCategoryAndDepot(category, depot) {
        const [categories] = await this.pool.execute(
            `SELECT category_id
         FROM categories
         WHERE category_name = ?`,
            [category.trim()]
        );

        const [depots] = await this.pool.execute(
            `SELECT depot_id
         FROM depots
         WHERE depot_name = ?`,
            [depot.trim()]
        );

        if (categories.length === 0) {
            throw new ApiError(
                400,
                'INVALID_CATEGORY',
                'Category does not exist'
            );
        }

        if (depots.length === 0) {
            throw new ApiError(
                400,
                'INVALID_DEPOT',
                'Depot does not exist'
            );
        }

        return {
            categoryId: categories[0].category_id,
            depotId: depots[0].depot_id
        };
    }

    async findAll(filters = {}) {
        const {
            status,
            category,
            depot,
            sort
        } = filters;

        let sql = `
        SELECT
            e.equipment_id,
            e.equipment_name,
            e.daily_price,
            e.status,
            c.category_name,
            d.depot_name
        FROM equipment AS e
        JOIN categories AS c
            ON e.category_id = c.category_id
        JOIN depots AS d
            ON e.depot_id = d.depot_id
        WHERE 1 = 1
    `;

        const values = [];

        if (status) {
            sql += ' AND e.status = ?';
            values.push(status);
        }

        if (category) {
            sql += ' AND c.category_name = ?';
            values.push(category);
        }

        if (depot) {
            sql += ' AND d.depot_name = ?';
            values.push(depot);
        }

        const sortOptions = {
            name: 'e.equipment_name ASC',
            '-name': 'e.equipment_name DESC',
            dailyRate: 'e.daily_price ASC',
            '-dailyRate': 'e.daily_price DESC'
        };

        sql += ` ORDER BY ${sortOptions[sort] || 'e.equipment_id ASC'}`;

        const [rows] = await this.pool.execute(sql, values);

        return rows;
    }

    async create(equipment) {
        const {
            name,
            dailyRate,
            category,
            depot,
            status
        } = equipment;

        // Convert category and depot names to database IDs
        const { categoryId, depotId } =
            await this.resolveCategoryAndDepot(category, depot);

        const [result] = await this.pool.execute(
            `INSERT INTO equipment (
            equipment_name,
            daily_price,
            category_id,
            depot_id,
            status
        )
        VALUES (?, ?, ?, ?, ?)`,
            [
                name.trim(),
                Number(dailyRate),
                categoryId,
                depotId,
                status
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
                e.status,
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
            name,
            dailyRate,
            category,
            depot,
            status
        } = equipment;

        // Convert category and depot names to database IDs
        const { categoryId, depotId } =
            await this.resolveCategoryAndDepot(category, depot);

        const [result] = await this.pool.execute(
            `UPDATE equipment
         SET
            equipment_name = ?,
            daily_price = ?,
            category_id = ?,
            depot_id = ?,
            status = ?
         WHERE equipment_id = ?`,
            [
                name.trim(),
                Number(dailyRate),
                categoryId,
                depotId,
                status,
                id
            ]
        );

        return result.affectedRows;
    }
    async patch(id, equipment) {
        const allowedColumns = {
            name: 'equipment_name',
            dailyRate: 'daily_price',
            category: 'category_id',
            depot: 'depot_id',
            status: 'status'
        };

        const fields = Object.keys(equipment);
        const updates = { ...equipment };

        if ('category' in updates) {
            const [categories] = await this.pool.execute(
                `SELECT category_id
             FROM categories
             WHERE category_name = ?`,
                [updates.category.trim()]
            );

            if (categories.length === 0) {
                throw new ApiError(
                    400,
                    'INVALID_CATEGORY',
                    'Category does not exist'
                );
            }

            updates.category = categories[0].category_id;
        }

        if ('depot' in updates) {
            const [depots] = await this.pool.execute(
                `SELECT depot_id
             FROM depots
             WHERE depot_name = ?`,
                [updates.depot.trim()]
            );

            if (depots.length === 0) {
                throw new ApiError(
                    400,
                    'INVALID_DEPOT',
                    'Depot does not exist'
                );
            }

            updates.depot = depots[0].depot_id;
        }

        const setClause = fields
            .map(field => `${allowedColumns[field]} = ?`)
            .join(', ');

        const values = fields.map(field => {
            if (field === 'dailyRate') {
                return Number(updates[field]);
            }

            if (field === 'name') {
                return updates[field].trim();
            }

            return updates[field];
        });

        const [result] = await this.pool.execute(
            `UPDATE equipment
         SET ${setClause}
         WHERE equipment_id = ?`,
            [...values, id]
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

