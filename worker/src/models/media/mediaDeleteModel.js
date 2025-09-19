// Media Delete Model
// Handles media delete operations

export class MediaDeleteModel {
  constructor(database) {
    this.db = database;
  }

  // Delete media
  async deleteMedia(id) {
    try {
      const result = await this.db.prepare(`
        DELETE FROM media WHERE id = ?
      `).bind(id).run();

      return result.meta.changes > 0;
    } catch (error) {
      console.error('Error deleting media:', error);
      throw error;
    }
  }
}
