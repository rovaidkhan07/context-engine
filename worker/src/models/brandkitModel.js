// Brand Kit Model
// Orchestrates all brand kit database operations

import { BrandKitCreateModel } from './brandkit/brandkitCreateModel.js';
import { BrandKitReadModel } from './brandkit/brandkitReadModel.js';
import { BrandKitUpdateModel } from './brandkit/brandkitUpdateModel.js';
import { BrandKitDeleteModel } from './brandkit/brandkitDeleteModel.js';
import { BrandKitSearchModel } from './brandkit/brandkitSearchModel.js';

export class BrandKitModel {
  constructor(database) {
    this.db = database;
    this.create = new BrandKitCreateModel(database);
    this.read = new BrandKitReadModel(database);
    this.update = new BrandKitUpdateModel(database);
    this.delete = new BrandKitDeleteModel(database);
    this.search = new BrandKitSearchModel(database);
  }

  // Create brand kit
  async createBrandKit(brandKitData) {
    return await this.create.createBrandKit(brandKitData);
  }

  // Get brand kit by ID
  async getBrandKitById(id) {
    return await this.read.getBrandKitById(id);
  }

  // Get all brand kits for a user
  async getBrandKitsByUserId(userId) {
    return await this.read.getBrandKitsByUserId(userId);
  }

  // Get all brand kits
  async getAllBrandKits(limit = 50, offset = 0) {
    return await this.read.getAllBrandKits(limit, offset);
  }

  // Update brand kit
  async updateBrandKit(id, updateData) {
    return await this.update.updateBrandKit(id, updateData);
  }

  // Delete brand kit
  async deleteBrandKit(id) {
    return await this.delete.deleteBrandKit(id);
  }

  // Search brand kits
  async searchBrandKits(query, userId = null) {
    return await this.search.searchBrandKits(query, userId);
  }

  // Get brand kit statistics
  async getBrandKitStats(userId = null) {
    return await this.search.getBrandKitStats(userId);
  }
}