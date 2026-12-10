'use strict';

const { ApiError } = require('../utils/ApiError');

class EquipmentService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllEquipment() {
        return await this.repository.findAll();
    }

    async createEquipment(equipment) {
        return await this.repository.create(equipment);
    }

    async getEquipmentById(id) {
        const equipment = await this.repository.findById(id);

        if (!equipment) {
            throw new ApiError(
                404,
                'EQUIPMENT_NOT_FOUND',
                'Equipment not found'
            );
        }

        return equipment;
    }

    async updateEquipment(id, equipment) {
        await this.getEquipmentById(id);

        return await this.repository.update(id, equipment);
    }

    async deleteEquipment(id) {
        await this.getEquipmentById(id);

        return await this.repository.delete(id);
    }
}

module.exports = { EquipmentService };
