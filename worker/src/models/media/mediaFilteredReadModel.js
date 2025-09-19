// Media Filtered Read Model
// Handles filtered media read operations

import { MediaBasicReadModel } from './mediaBasicReadModel.js';

export class MediaFilteredReadModel {
  constructor(database) {
    this.db = database;
    this.basicRead = new MediaBasicReadModel(database);
  }

  // Get media by type
  async getMediaByType(mediaType, limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM media 
        WHERE media_type = ? 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(mediaType, limit, offset).all();

      return result.results.map(media => this.basicRead.formatMedia(media));
    } catch (error) {
      console.error('Error getting media by type:', error);
      throw error;
    }
  }

  // Get media by generation type
  async getMediaByGenerationType(generationType, limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM media 
        WHERE generation_type = ? 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(generationType, limit, offset).all();

      return result.results.map(media => this.basicRead.formatMedia(media));
    } catch (error) {
      console.error('Error getting media by generation type:', error);
      throw error;
    }
  }

  // Get media by status
  async getMediaByStatus(status, limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM media 
        WHERE status = ? 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(status, limit, offset).all();

      return result.results.map(media => this.basicRead.formatMedia(media));
    } catch (error) {
      console.error('Error getting media by status:', error);
      throw error;
    }
  }

  // Get pending media
  async getPendingMedia(limit = 20) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM media 
        WHERE status = 'pending' 
        ORDER BY created_at ASC 
        LIMIT ?
      `).bind(limit).all();

      return result.results.map(media => this.basicRead.formatMedia(media));
    } catch (error) {
      console.error('Error getting pending media:', error);
      throw error;
    }
  }
}
