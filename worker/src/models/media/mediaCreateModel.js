// Media Create Model
// Handles media creation operations

export class MediaCreateModel {
  constructor(database) {
    this.db = database;
  }

  // Create new media entry
  async createMedia(mediaData) {
    try {
      // Ensure required fields are not undefined
      const safeData = {
        title: mediaData.title || null,
        media_type: mediaData.media_type || 'image',
        generation_type: mediaData.generation_type || 'custom',
        prompt: mediaData.prompt || '',
        model_used: mediaData.model_used || null,
        file_url: mediaData.file_url || null,
        thumbnail_url: mediaData.thumbnail_url || null,
        width: mediaData.width || null,
        height: mediaData.height || null,
        duration: mediaData.duration || null,
        file_size: mediaData.file_size || null,
        metadata: mediaData.metadata ? JSON.stringify(mediaData.metadata) : null,
        status: mediaData.status || 'pending'
      };
      
      const result = await this.db.prepare(`
        INSERT INTO media (
          title, media_type, generation_type, prompt, model_used,
          file_url, thumbnail_url, width, height, duration,
          file_size, metadata, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        safeData.title,
        safeData.media_type,
        safeData.generation_type,
        safeData.prompt,
        safeData.model_used,
        safeData.file_url,
        safeData.thumbnail_url,
        safeData.width,
        safeData.height,
        safeData.duration,
        safeData.file_size,
        safeData.metadata,
        safeData.status
      ).run();

      return await this.getMediaById(result.meta.last_row_id);
    } catch (error) {
      console.error('Error creating media:', error);
      throw error;
    }
  }

  // Get media by ID (helper method for createMedia)
  async getMediaById(id) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM media WHERE id = ?
      `).bind(id).first();

      if (!result) {
        return null;
      }

      return this.formatMedia(result);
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
