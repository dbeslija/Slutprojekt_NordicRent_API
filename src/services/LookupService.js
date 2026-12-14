'use strict';

class LookupService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllCategories() {
        return await this.repository.findAllCategories();
    }

    async getAllDepots() {
        return await this.repository.findAllDepots();
    }
}

module.exports = { LookupService };