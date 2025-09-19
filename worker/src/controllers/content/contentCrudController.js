// Content CRUD Controller
// Handles content CRUD operations

import { BaseController } from '../shared/baseController.js';
import { ContentModel } from '../../models/contentModel.js';

export class ContentCrudController extends BaseController {
  constructor(env) {
    super(env);
    this.contentModel = new ContentModel(env.DB);
  }

  // Get all content
  async getAllContent(request) {
    try {
      const url = new URL(request.url);
      const limit = parseInt(url.searchParams.get('limit')) || 50;
      const offset = parseInt(url.searchParams.get('offset')) || 0;

      const content = await this.contentModel.getAllContent(limit, offset);

      return this.createSuccessResponse({
        content,
        pagination: {
          limit,
          offset,
          count: content.length
        }
      }, 'Content retrieved successfully');
    } catch (error) {
      console.error('Error getting all content:', error);
      return this.createErrorResponse('Failed to retrieve content', error.message);
    }
  }

  // Get content by ID
  async getContentById(request, id) {
    try {
      if (!id) {
        return this.createErrorResponse('Invalid content ID', 'Please provide a valid content ID', 400);
      }

      const content = await this.contentModel.getContentById(id);

      if (!content) {
        return this.createErrorResponse('Content not found', `No content found with ID: ${id}`, 404);
      }

      return this.createSuccessResponse(content, 'Content retrieved successfully');
    } catch (error) {
      console.error('Error getting content by ID:', error);
      return this.createErrorResponse('Failed to retrieve content', error.message);
    }
  }

  // Update content
  async updateContent(request, id) {
    try {
      if (!id) {
        return this.createErrorResponse('Invalid content ID', 'Please provide a valid content ID', 400);
      }

      const updateData = await request.json();
      const updatedContent = await this.contentModel.updateContent(id, updateData);

      if (!updatedContent) {
        return this.createErrorResponse('Content not found', `No content found with ID: ${id}`, 404);
      }

      return this.createSuccessResponse(updatedContent, 'Content updated successfully');
    } catch (error) {
      console.error('Error updating content:', error);
      return this.createErrorResponse('Failed to update content', error.message);
    }
  }

  // Delete content
  async deleteContent(request, id) {
    try {
      if (!id) {
        return this.createErrorResponse('Invalid content ID', 'Please provide a valid content ID', 400);
      }

      const deleted = await this.contentModel.deleteContent(id);

      if (!deleted) {
        return this.createErrorResponse('Content not found', `No content found with ID: ${id}`, 404);
      }

      return this.createSuccessResponse(null, 'Content deleted successfully');
    } catch (error) {
      console.error('Error deleting content:', error);
      return this.createErrorResponse('Failed to delete content', error.message);
    }
  }
}
