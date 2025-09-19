// Brand Kit Search Model
// Handles brand kit search and statistics operations

import { BrandKitUtilityModel } from './brandkitUtilityModel.js';

export class BrandKitSearchModel {
  constructor(database) {
    this.db = database;
    this.utility = new BrandKitUtilityModel();
  }

  // Search brand kits
  async searchBrandKits(query, userId = null) {
    try {
      let sql = `
        SELECT * FROM brand_kits 
        WHERE (name LIKE ? OR description LIKE ?)
      `;
      const bindValues = [`%${query}%`, `%${query}%`];

      // Note: No user_id filtering since column doesn't exist
      sql += ` ORDER BY created_at DESC`;

      const result = await this.db.prepare(sql).bind(...bindValues).all();

      return result.results.map(brandKit => this.utility.formatBrandKit(brandKit));
    } catch (error) {
      console.error('Error searching brand kits:', error);
      throw error;
    }
  }

  // Get brand kit statistics
  async getBrandKitStats(userId = null) {
    try {
      let sql = 'SELECT COUNT(*) as total FROM brand_kits';
      const bindValues = [];

      if (userId) {
        sql += ' WHERE user_id = ?';
        bindValues.push(userId);
      }

      const result = await this.db.prepare(sql).bind(...bindValues).first();

      return {
        total: result.total
      };
    } catch (error) {
      console.error('Error getting brand kit stats:', error);
      throw error;
    }
  }
}
