'use strict';

class ReportService {
    constructor(repository) {
        this.repository = repository;
    }

    async createReport(report) {

        const equipmentExists =
            await this.repository.equipmentExists(report.equipmentId);

        if (!equipmentExists) {
            return null;
        }

        return await this.repository.create(report);
    }

    async getReportsByEquipmentId(equipmentId) {
        return await this.repository.findByEquipmentId(equipmentId);
    }
}

module.exports = { ReportService };