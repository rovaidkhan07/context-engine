// Content Delete Model
// Handles content delete operations

export class ContentDeleteModel {
  constructor(database) {
    this.db = database;
  }

  // Delete content
  async deleteContent(id) {
    try {
      const result = await this.db.prepare(`
        DELETE FROM content WHERE id = ?
      `).bind(id).run();

      return result.meta.changes > 0;
    } catch (error) {
      console.error('Error deleting content:', error);
      throw error;
    }
  }
}
