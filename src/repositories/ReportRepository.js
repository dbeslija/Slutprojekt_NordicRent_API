'use strict';

class ReportRepository {
    constructor(pool, reportsCollection) {
        this.pool = pool;
        this.reportsCollection = reportsCollection;
    }

    // Check if equipment exists in MySQL
    async equipmentExists(equipmentId) {
        const [equipment] = await this.pool.execute(
            `SELECT equipment_id
             FROM equipment
             WHERE equipment_id = ?`,
            [equipmentId]
        );

        return equipment.length > 0;
    }

    // Save report in MongoDB
    async create(report) {
        const result = await this.reportsCollection().insertOne({
            equipmentId: Number(report.equipmentId),
            notes: report.notes,
            checklist: report.checklist,
            damageFlag: report.damageFlag,
            createdAt: new Date()
        });

        return result.insertedId;
    }

    // Retrieve reports for specific equipment
    async findByEquipmentId(equipmentId) {
        return await this.reportsCollection()
            .find({ equipmentId: equipmentId })
            .sort({ createdAt: -1 })
            .toArray();
    }
}

module.exports = { ReportRepository };