// Media Basic Read Model
// Handles basic media read operations

export class MediaBasicReadModel {
  constructor(database) {
    this.db = database;
  }

  // Get all media
  async getAllMedia(limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM media 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(limit, offset).all();

      return result.results.map(media => this.formatMedia(media));
    } catch (error) {
      console.error('Error getting all media:', error);
      throw error;
    }
  }

  // Get media by ID
  async getMediaById(id) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM media WHERE id = ?
      `).bind(id).first();

      return result ? this.formatMedia(result) : null;
    } catch (error) {
      console.error('Error getting media by ID:', error);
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
