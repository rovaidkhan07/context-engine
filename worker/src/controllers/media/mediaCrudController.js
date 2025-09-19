// Media CRUD Controller
// Handles all media CRUD operations

import { MediaModel } from '../../models/mediaModel.js';
import { BaseController } from '../shared/baseController.js';

export class MediaCrudController extends BaseController {
  constructor(env) {
    super(env);
    this.mediaModel = new MediaModel(env.DB);
  }

  // GET /api/media - Get all media
  async getAllMedia(request) {
    try {
      const url = new URL(request.url);
      const limit = parseInt(url.searchParams.get('limit')) || 50;
      const offset = parseInt(url.searchParams.get('offset')) || 0;

      const media = await this.mediaModel.getAllMedia(limit, offset);
      
      return this.createSuccessResponse({
        data: media,
        pagination: { limit, offset, count: media.length }
      }, 'Media retrieved successfully');
    } catch (error) {
      console.error('Error getting all media:', error);
      return this.createErrorResponse('Failed to retrieve media', error.message);
    }
  }

  // GET /api/media/:id - Get media by ID
  async getMediaById(request, id) {
    try {
      const media = await this.mediaModel.getMediaById(id);
      
      if (!media) {
        return this.createErrorResponse('Media not found', `No media found with ID: ${id}`, 404);
      }

      return this.createSuccessResponse(media, 'Media retrieved successfully');
    } catch (error) {
      console.error('Error getting media by ID:', error);
      return this.createErrorResponse('Failed to retrieve media', error.message);
    }
  }

  // DELETE /api/media/:id - Delete media
  async deleteMedia(request, id) {
    try {
      const deleted = await this.mediaModel.deleteMedia(id);
      
      if (!deleted) {
        return this.createErrorResponse('Media not found', `No media found with ID: ${id}`, 404);
      }

      return this.createSuccessResponse(null, 'Media deleted successfully');
    } catch (error) {
      console.error('Error deleting media:', error);
      return this.createErrorResponse('Failed to delete media', error.message);
    }
  }
}
