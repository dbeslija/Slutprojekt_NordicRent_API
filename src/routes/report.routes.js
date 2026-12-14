'use strict';

const express = require('express');

const pool = require('../db/mysql');
const { reportsCollection } = require('../db/mongodb');

const { ReportRepository } =
    require('../repositories/ReportRepository');

const { ReportService } =
    require('../services/ReportService');

const { positiveId } = require('../validators/equipment');
const { validReport } = require('../validators/reports');

const { asyncRoute } = require('../middleware/asyncRoute');
const { requireJsonBody } = require('../middleware/requireJsonBody');

const reportRepository = new ReportRepository(pool, reportsCollection);
const reportService = new ReportService(reportRepository);

const router = express.Router();

// POST – Create equipment report in MongoDB
router.post('/', requireJsonBody, asyncRoute(async (req, res) => {

    // Validate incoming report data
    if (!validReport(req.body)) {
        return res.status(400).json({
            error: 'Invalid report data'
        });
    }

    const reportId = await reportService.createReport(req.body);

    if (!reportId) {
        return res.status(404).json({
            error: 'Equipment not found'
        });
    }

    return res.status(201).json({
        message: 'Report created successfully',
        reportId: reportId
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

    const reports =
        await reportService.getReportsByEquipmentId(equipmentId);

    return res.json(reports);
}));

module.exports = router;