'use strict';

const express = require('express');

const pool = require('../db/mysql');

const { EquipmentRepository } =
    require('../repositories/EquipmentRepository');
const { EquipmentService } =
    require('../services/EquipmentService');

const {
    positiveId,
    validEquipment,
    validEquipmentPatch,
    validEquipmentFilters
} = require('../validators/equipment');

const { requireJsonBody } =
    require('../middleware/requireJsonBody');

const { asyncRoute } = require('../middleware/asyncRoute');

const equipmentRepository = new EquipmentRepository(pool);
const equipmentService = new EquipmentService(equipmentRepository);

const router = express.Router();

// GET – Retrieve all equipment
router.get('/', asyncRoute(async (req, res) => {

    const filters = {
        status: req.query.status,
        category: req.query.category,
        depot: req.query.depot,
        sort: req.query.sort
    };
    if (!validEquipmentFilters(filters)) {
        return res.status(400).json({
            error: 'Invalid equipment filters'
        });
    }

    const equipment = await equipmentService.getAllEquipment(filters);

    return res.json(equipment);
}));

// GET – Retrieve equipment by ID
router.get('/:id', asyncRoute(async (req, res) => {

    const { id } = req.params;

    if (!positiveId(id)) {
        return res.status(400).json({
            error: 'Invalid equipment ID'
        });
    }

    const equipment = await equipmentService.getEquipmentById(id);

    return res.json(equipment);
}));

// POST – Create equipment
router.post('/', requireJsonBody, asyncRoute(async (req, res) => {

    if (!validEquipment(req.body)) {
        return res.status(400).json({
            error: 'Invalid equipment data'
        });
    }

    const equipmentId = await equipmentService.createEquipment(req.body);

    return res
        .location(`/api/equipment/${equipmentId}`)
        .status(201)
        .json({
            message: 'Equipment created successfully',
            equipment_id: equipmentId
        });
}));

// PUT – Update equipment
router.put('/:id', requireJsonBody, asyncRoute(async (req, res) => {

    const { id } = req.params;

    if (!positiveId(id) || !validEquipment(req.body)) {
        return res.status(400).json({
            error: 'Invalid equipment data'
        });
    }

    await equipmentService.updateEquipment(id, req.body);

    return res.json({
        message: 'Equipment updated successfully',
        equipment_id: Number(id)
    });
}));


// PATCH – Partially update equipment
router.patch('/:id', requireJsonBody, asyncRoute(async (req, res) => {

    const { id } = req.params;

    if (!positiveId(id) || !validEquipmentPatch(req.body)) {
        return res.status(400).json({
            error: 'Invalid equipment data'
        });
    }

    await equipmentService.patchEquipment(id, req.body);

    return res.json({
        message: 'Equipment updated successfully',
        equipment_id: Number(id)
    });
}));


// DELETE – Remove equipment
router.delete('/:id', asyncRoute(async (req, res) => {

    const { id } = req.params;

    if (!positiveId(id)) {
        return res.status(400).json({
            error: 'Invalid equipment ID'
        });
    }

    await equipmentService.deleteEquipment(id);

    return res.status(204).send();
}));

module.exports = router;
