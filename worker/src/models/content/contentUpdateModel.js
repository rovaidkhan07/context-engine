// Content Update Model
// Handles content update operations

import { ContentReadModel } from './contentReadModel.js';

export class ContentUpdateModel {
  constructor(database) {
    this.db = database;
    this.contentRead = new ContentReadModel(database);
  }

  // Update content
  async updateContent(id, updateData) {
    try {
      const setClause = [];
      const values = [];

      Object.keys(updateData).forEach(key => {
        if (key === 'seo_keywords' || key === 'metadata') {
          setClause.push(`${key} = ?`);
          values.push(JSON.stringify(updateData[key]));
        } else {
          setClause.push(`${key} = ?`);
          values.push(updateData[key]);
        }
      });

      setClause.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);

      await this.db.prepare(`
        UPDATE content SET ${setClause.join(', ')} WHERE id = ?
      `).bind(...values).run();

      return await this.contentRead.getContentById(id);
    } catch (error) {
      console.error('Error updating content:', error);
      throw error;
    }
  }
}
