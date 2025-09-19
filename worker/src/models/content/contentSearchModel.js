// Content Search Model
// Handles content search and statistics operations

export class ContentSearchModel {
  constructor(database) {
    this.db = database;
  }

  // Search content
  async searchContent(query, limit = 50, offset = 0) {
    try {
      const searchTerm = `%${query}%`;
      const result = await this.db.prepare(`
        SELECT * FROM content 
        WHERE title LIKE ? OR content LIKE ? OR original_prompt LIKE ?
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `).bind(searchTerm, searchTerm, searchTerm, limit, offset).all();

      return result.results.map(content => this.formatContent(content));
    } catch (error) {
      console.error('Error searching content:', error);
      throw error;
    }
  }

  // Get content statistics
  async getContentStats() {
    try {
      const totalResult = await this.db.prepare(`
        SELECT COUNT(*) as total FROM content
      `).first();

      const typeResult = await this.db.prepare(`
        SELECT content_type, COUNT(*) as count 
        FROM content 
        GROUP BY content_type
      `).all();

      const methodResult = await this.db.prepare(`
        SELECT generation_method, COUNT(*) as count 
        FROM content 
        GROUP BY generation_method
      `).all();

      return {
        total: totalResult.total,
        byType: typeResult.results,
        byMethod: methodResult.results
      };
    } catch (error) {
      console.error('Error getting content stats:', error);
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
