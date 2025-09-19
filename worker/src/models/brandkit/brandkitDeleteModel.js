// Brand Kit Delete Model
// Handles brand kit delete operations

export class BrandKitDeleteModel {
  constructor(database) {
    this.db = database;
  }

  // Delete brand kit
  async deleteBrandKit(id) {
    try {
      const result = await this.db.prepare(`
        DELETE FROM brand_kits WHERE id = ?
      `).bind(id).run();

      return result.meta.changes > 0;
    } catch (error) {
      console.error('Error deleting brand kit:', error);
      throw error;
    }
  }
}
