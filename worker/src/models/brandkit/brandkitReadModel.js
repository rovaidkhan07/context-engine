// Brand Kit Read Model
// Handles brand kit read operations

import { BrandKitUtilityModel } from './brandkitUtilityModel.js';

export class BrandKitReadModel {
  constructor(database) {
    this.db = database;
    this.utility = new BrandKitUtilityModel();
  }

  // Get brand kit by ID
  async getBrandKitById(id) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM brandkits WHERE id = ?
      `).bind(id).first();

      if (!result) {
        return null;
      }

      return this.utility.formatBrandKit(result);
    } catch (error) {
      console.error('Error getting brand kit by ID:', error);
      throw error;
    }
  }

  // Get all brand kits for a user
  async getBrandKitsByUserId(userId) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM brandkits WHERE user_id = ? ORDER BY created_at DESC
      `).bind(userId).all();

      return result.results.map(brandKit => this.utility.formatBrandKit(brandKit));
    } catch (error) {
      console.error('Error getting brand kits by user ID:', error);
      throw error;
    }
  }

  // Get all brand kits
  async getAllBrandKits(limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM brandkits 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(limit, offset).all();

      return result.results.map(brandKit => this.utility.formatBrandKit(brandKit));
    } catch (error) {
      console.error('Error getting all brand kits:', error);
      throw error;
    }
  }
}
