'use strict';

const express = require('express');
const pool = require('../db/mysql');

const router = express.Router();

// GET – Retrieve all categories
router.get('/categories', async (req, res, next) => {
    try {
        const [categories] = await pool.execute(
            `SELECT
                category_id,
                category_name
             FROM categories
             ORDER BY category_id ASC`
        );

        return res.json(categories);
    } catch (error) {
        next(error);
    }
});

// GET – Retrieve all depots
router.get('/depots', async (req, res, next) => {
    try {
        const [depots] = await pool.execute(
            `SELECT
                depot_id,
                depot_name,
                district,
                phone
             FROM depots
             ORDER BY depot_id ASC`
        );

        return res.json(depots);
    } catch (error) {
        next(error);
    }
});

module.exports = router;