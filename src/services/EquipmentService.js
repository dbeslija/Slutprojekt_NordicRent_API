'use strict';

const { ApiError } = require('../utils/ApiError');

function toApiEquipment(equipment) {
    return {
        id: equipment.equipment_id,
        name: equipment.equipment_name,
        category: equipment.category_name,
        depot: equipment.depot_name,
        dailyRate: Number(equipment.daily_price),
        status: equipment.status
    };
}
class EquipmentService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllEquipment(filters = {}) {
        const equipment = await this.repository.findAll(filters);

        return equipment.map(toApiEquipment);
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

        return toApiEquipment(equipment);
    }

    async updateEquipment(id, equipment) {
        await this.getEquipmentById(id);

        return await this.repository.update(id, equipment);
    }
    async patchEquipment(id, equipment) {
        await this.getEquipmentById(id);

        return await this.repository.patch(id, equipment);
    }

    async deleteEquipment(id) {
        await this.getEquipmentById(id);

        return await this.repository.delete(id);
    }
}

module.exports = { EquipmentService };
