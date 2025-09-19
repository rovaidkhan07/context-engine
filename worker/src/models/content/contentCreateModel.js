// Content Create Model
// Handles content creation operations

export class ContentCreateModel {
  constructor(database) {
    this.db = database;
  }

  // Create new content (using only existing columns)
  async createContent(contentData) {
    try {
      // Store additional data in metadata JSON field for now
      const metadata = {
        subtitle: contentData.subtitle,
        author: contentData.author,
        meta_description: contentData.meta_description,
        subheadings: contentData.subheadings,
        cta: contentData.cta,
        hashtags: contentData.hashtags,
        keywords: contentData.keywords,
        sections: contentData.sections,
        brand_kit_id: contentData.brand_kit_id,
        user_id: contentData.user_id,
        reading_time: contentData.reading_time,
        ...(contentData.metadata || {})
      };

      const result = await this.db.prepare(`
        INSERT INTO content (
          title, content, content_type, original_prompt, generation_method,
          language, tone, word_count, seo_keywords, metadata
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        contentData.title || null,
        contentData.content,
        contentData.content_type || 'blog',
        contentData.original_prompt || null,
        contentData.generation_method || 'generate',
        contentData.language || 'en',
        contentData.tone || null,
        contentData.word_count || null,
        contentData.seo_keywords ? JSON.stringify(contentData.seo_keywords) : null,
        JSON.stringify(metadata)
      ).run();

      return await this.getContentById(result.meta.last_row_id);
    } catch (error) {
      console.error('Error creating content:', error);
      throw error;
    }
  }

  // Get content by ID (helper method for createContent)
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

  // Format content object (extract from metadata for compatibility)
  formatContent(content) {
    const metadata = content.metadata ? JSON.parse(content.metadata) : {};
    
    return {
      id: content.id,
      title: content.title,
      subtitle: metadata.subtitle,
      author: metadata.author,
      content: content.content,
      content_type: content.content_type,
      original_prompt: content.original_prompt,
      generation_method: content.generation_method,
      language: content.language,
      tone: content.tone,
      word_count: content.word_count,
      seo_keywords: content.seo_keywords ? JSON.parse(content.seo_keywords) : null,
      metadata: metadata,
      meta_description: metadata.meta_description,
      subheadings: metadata.subheadings,
      cta: metadata.cta,
      hashtags: metadata.hashtags,
      keywords: metadata.keywords,
      sections: metadata.sections,
      brand_kit_id: metadata.brand_kit_id,
      user_id: metadata.user_id,
      reading_time: metadata.reading_time,
      created_at: content.created_at,
      updated_at: content.updated_at
    };
  }
}
