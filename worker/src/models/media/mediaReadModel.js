// Media Read Model
// Orchestrates media read operations

import { MediaBasicReadModel } from './mediaBasicReadModel.js';
import { MediaFilteredReadModel } from './mediaFilteredReadModel.js';

export class MediaReadModel {
  constructor(database) {
    this.db = database;
    this.basicRead = new MediaBasicReadModel(database);
    this.filteredRead = new MediaFilteredReadModel(database);
  }

  // Get all media
  async getAllMedia(limit = 50, offset = 0) {
    return await this.basicRead.getAllMedia(limit, offset);
  }

  // Get media by ID
  async getMediaById(id) {
    return await this.basicRead.getMediaById(id);
  }

  // Get media by type
  async getMediaByType(mediaType, limit = 50, offset = 0) {
    return await this.filteredRead.getMediaByType(mediaType, limit, offset);
  }

  // Get media by generation type
  async getMediaByGenerationType(generationType, limit = 50, offset = 0) {
    return await this.filteredRead.getMediaByGenerationType(generationType, limit, offset);
  }

  // Get media by status
  async getMediaByStatus(status, limit = 50, offset = 0) {
    return await this.filteredRead.getMediaByStatus(status, limit, offset);
  }

  // Get pending media
  async getPendingMedia(limit = 20) {
    return await this.filteredRead.getPendingMedia(limit);
  }
}