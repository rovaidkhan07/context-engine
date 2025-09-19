// Media Search Model
// Handles media search and statistics operations

export class MediaSearchModel {
  constructor(database) {
    this.db = database;
  }

  // Search media
  async searchMedia(query, limit = 50, offset = 0) {
    try {
      const searchTerm = `%${query}%`;
      const result = await this.db.prepare(`
        SELECT * FROM media 
        WHERE title LIKE ? OR prompt LIKE ? OR generation_type LIKE ?
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(searchTerm, searchTerm, searchTerm, limit, offset).all();

      return result.results.map(media => this.formatMedia(media));
    } catch (error) {
      console.error('Error searching media:', error);
      throw error;
    }
  }

  // Get media statistics
  async getMediaStats() {
    try {
      const totalResult = await this.db.prepare(`
        SELECT COUNT(*) as total FROM media
      `).first();

      const typeResult = await this.db.prepare(`
        SELECT media_type, COUNT(*) as count 
        FROM media 
        GROUP BY media_type
      `).all();

      const generationTypeResult = await this.db.prepare(`
        SELECT generation_type, COUNT(*) as count 
        FROM media 
        GROUP BY generation_type
      `).all();

      const statusResult = await this.db.prepare(`
        SELECT status, COUNT(*) as count 
        FROM media 
        GROUP BY status
      `).all();

      return {
        total: totalResult.total,
        byType: typeResult.results,
        byGenerationType: generationTypeResult.results,
        byStatus: statusResult.results
      };
    } catch (error) {
      console.error('Error getting media stats:', error);
      throw error;
    }
  }

  // Format media object
  formatMedia(media) {
    return {
      id: media.id,
      title: media.title,
      media_type: media.media_type,
      generation_type: media.generation_type,
      prompt: media.prompt,
      model_used: media.model_used,
      file_url: media.file_url,
      thumbnail_url: media.thumbnail_url,
      width: media.width,
      height: media.height,
      duration: media.duration,
      file_size: media.file_size,
      metadata: media.metadata ? JSON.parse(media.metadata) : null,
      status: media.status,
      created_at: media.created_at,
      updated_at: media.updated_at
    };
  }
}
