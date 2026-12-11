
'use strict';

const express = require('express');
const pool = require('../db/mysql');

const { reportsCollection } = require('../db/mongodb');

const { positiveId } = require('../validators/equipment');
const { validReport } = require('../validators/reports');

const { asyncRoute } = require('../middleware/asyncRoute');
const { requireJsonBody } = require('../middleware/requireJsonBody');

const router = express.Router();

// POST – Create equipment report in MongoDB
router.post('/', requireJsonBody, asyncRoute(async (req, res) => {

    // Validate incoming report data
    if (!validReport(req.body)) {
        return res.status(400).json({
            error: 'Invalid report data'
        });
    }

    const {
        equipmentId,
        notes,
        checklist,
        damageFlag
    } = req.body;

    // Check that the equipment exists in MySQL
    const [equipment] = await pool.execute(
        `SELECT equipment_id
         FROM equipment
         WHERE equipment_id = ?`,
        [equipmentId]
    );

    if (equipment.length === 0) {
        return res.status(404).json({
            error: 'Equipment not found'
        });
    }

    // Save report in MongoDB
    const result = await reportsCollection().insertOne({

        equipmentId: Number(equipmentId),
        notes,
        checklist,
        damageFlag,
        createdAt: new Date()

    });

    return res.status(201).json({
        message: 'Report created successfully',
        reportId: result.insertedId
    });

}));

// GET – Retrieve equipment reports from MongoDB
router.get('/equipment/:id', asyncRoute(async (req, res) => {

    const { id } = req.params;

    // Validate equipment ID
    if (!positiveId(id)) {
        return res.status(400).json({
            error: 'Invalid equipment ID'
        });
    }

    const equipmentId = Number(id);

    const reports = await reportsCollection()
        .find({ equipmentId: equipmentId })
        .sort({ createdAt: -1 })
        .toArray();

    return res.json(reports);

}));

module.exports = router;
