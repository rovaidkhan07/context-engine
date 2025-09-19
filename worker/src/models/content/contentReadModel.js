// Content Read Model
// Handles content read operations

export class ContentReadModel {
  constructor(database) {
    this.db = database;
  }

  // Get all content
  async getAllContent(limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM content 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(limit, offset).all();

      return result.results.map(content => this.formatContent(content));
    } catch (error) {
      console.error('Error getting all content:', error);
      throw error;
    }
  }

  // Get content by ID
  async getContentById(id) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM content WHERE id = ?
      `).bind(id).first();

      return result ? this.formatContent(result) : null;
    } catch (error) {
      console.error('Error getting content by ID:', error);
      throw error;
    }
  }

  // Get content by type
  async getContentByType(contentType, limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM content 
        WHERE content_type = ? 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(contentType, limit, offset).all();

      return result.results.map(content => this.formatContent(content));
    } catch (error) {
      console.error('Error getting content by type:', error);
      throw error;
    }
  }

  // Get content by method
  async getContentByMethod(method, limit = 50, offset = 0) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM content 
        WHERE generation_method = ? 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(method, limit, offset).all();

      return result.results.map(content => this.formatContent(content));
    } catch (error) {
      console.error('Error getting content by method:', error);
      throw error;
    }
  }

  // Format content object
  formatContent(content) {
    return {
      id: content.id,
      title: content.title,
      content: content.content,
      content_type: content.content_type,
      original_prompt: content.original_prompt,
      generation_method: content.generation_method,
      language: content.language,
      tone: content.tone,
      word_count: content.word_count,
      seo_keywords: content.seo_keywords ? JSON.parse(content.seo_keywords) : null,
      metadata: content.metadata ? JSON.parse(content.metadata) : null,
      created_at: content.created_at,
      updated_at: content.updated_at
    };
  }
}
