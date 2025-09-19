// Content Model
// Orchestrates all content database operations

import { ContentCreateModel } from './content/contentCreateModel.js';
import { ContentReadModel } from './content/contentReadModel.js';
import { ContentUpdateModel } from './content/contentUpdateModel.js';
import { ContentDeleteModel } from './content/contentDeleteModel.js';
import { ContentSearchModel } from './content/contentSearchModel.js';

export class ContentModel {
  constructor(database) {
    this.db = database;
    this.create = new ContentCreateModel(database);
    this.read = new ContentReadModel(database);
    this.update = new ContentUpdateModel(database);
    this.delete = new ContentDeleteModel(database);
    this.search = new ContentSearchModel(database);
  }

  // Create new content
  async createContent(contentData) {
    return await this.create.createContent(contentData);
  }

  // Get all content
  async getAllContent(limit = 50, offset = 0) {
    return await this.read.getAllContent(limit, offset);
  }

  // Get content by ID
  async getContentById(id) {
    return await this.read.getContentById(id);
  }

  // Update content
  async updateContent(id, updateData) {
    return await this.update.updateContent(id, updateData);
  }

  // Delete content
  async deleteContent(id) {
    return await this.delete.deleteContent(id);
  }

  // Get content by type
  async getContentByType(contentType, limit = 50, offset = 0) {
    return await this.read.getContentByType(contentType, limit, offset);
  }

  // Get content by method
  async getContentByMethod(method, limit = 50, offset = 0) {
    return await this.read.getContentByMethod(method, limit, offset);
  }

  // Search content
  async searchContent(query, limit = 50, offset = 0) {
    return await this.search.searchContent(query, limit, offset);
  }

  // Get content statistics
  async getContentStats() {
    return await this.search.getContentStats();
  }
}