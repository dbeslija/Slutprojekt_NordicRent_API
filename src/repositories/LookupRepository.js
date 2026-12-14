'use strict';

class LookupRepository {
    constructor(pool) {
        this.pool = pool;
    }

    async findAllCategories() {
        const [categories] = await this.pool.execute(
            `SELECT
                category_id,
                category_name
             FROM categories
             ORDER BY category_id ASC`
        );

        return categories;
    }

    async findAllDepots() {
        const [depots] = await this.pool.execute(
            `SELECT
                depot_id,
                depot_name,
                district,
                phone
             FROM depots
             ORDER BY depot_id ASC`
        );

        return depots;
    }
}

module.exports = { LookupRepository };