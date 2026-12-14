'use strict';

const express = require('express');

const { LookupRepository } =
    require('../repositories/LookupRepository');

const { LookupService } =
    require('../services/LookupService');

const { asyncRoute } = require('../middleware/asyncRoute');

const pool = require('../db/mysql');

const lookupRepository = new LookupRepository(pool);
const lookupService = new LookupService(lookupRepository);

const router = express.Router();

// GET – Retrieve all categories
router.get('/categories', asyncRoute(async (req, res) => {

    const categories = await lookupService.getAllCategories();

    return res.json(categories);
}));

// GET – Retrieve all depots
router.get('/depots', asyncRoute(async (req, res) => {

    const depots = await lookupService.getAllDepots();

    return res.json(depots);
}));

module.exports = router;