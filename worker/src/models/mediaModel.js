// Media Model
// Orchestrates all media database operations

import { MediaCreateModel } from './media/mediaCreateModel.js';
import { MediaReadModel } from './media/mediaReadModel.js';
import { MediaUpdateModel } from './media/mediaUpdateModel.js';
import { MediaDeleteModel } from './media/mediaDeleteModel.js';
import { MediaSearchModel } from './media/mediaSearchModel.js';

export class MediaModel {
  constructor(database) {
    this.db = database;
    this.create = new MediaCreateModel(database);
    this.read = new MediaReadModel(database);
    this.update = new MediaUpdateModel(database);
    this.delete = new MediaDeleteModel(database);
    this.search = new MediaSearchModel(database);
  }

  // Create new media entry
  async createMedia(mediaData) {
    return await this.create.createMedia(mediaData);
  }

  // Get all media
  async getAllMedia(limit = 50, offset = 0) {
    return await this.read.getAllMedia(limit, offset);
  }

  // Get media by ID
  async getMediaById(id) {
    return await this.read.getMediaById(id);
  }

  // Update media
  async updateMedia(id, updateData) {
    return await this.update.updateMedia(id, updateData);
  }

  // Delete media
  async deleteMedia(id) {
    return await this.delete.deleteMedia(id);
  }

  // Get media by type
  async getMediaByType(mediaType, limit = 50, offset = 0) {
    return await this.read.getMediaByType(mediaType, limit, offset);
  }

  // Get media by generation type
  async getMediaByGenerationType(generationType, limit = 50, offset = 0) {
    return await this.read.getMediaByGenerationType(generationType, limit, offset);
  }

  // Get media by status
  async getMediaByStatus(status, limit = 50, offset = 0) {
    return await this.read.getMediaByStatus(status, limit, offset);
  }

  // Search media
  async searchMedia(query, limit = 50, offset = 0) {
    return await this.search.searchMedia(query, limit, offset);
  }

  // Get media statistics
  async getMediaStats() {
    return await this.search.getMediaStats();
  }

  // Update media status
  async updateMediaStatus(id, status, additionalData = {}) {
    return await this.update.updateMediaStatus(id, status, additionalData);
  }

  // Get pending media
  async getPendingMedia(limit = 20) {
    return await this.read.getPendingMedia(limit);
  }
}