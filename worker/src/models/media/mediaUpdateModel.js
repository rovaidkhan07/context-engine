// Media Update Model
// Handles media update operations

import { MediaReadModel } from './mediaReadModel.js';

export class MediaUpdateModel {
  constructor(database) {
    this.db = database;
    this.mediaRead = new MediaReadModel(database);
  }

  // Update media
  async updateMedia(id, updateData) {
    try {
      const setClause = [];
      const values = [];

      Object.keys(updateData).forEach(key => {
        if (key === 'metadata') {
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
        UPDATE media SET ${setClause.join(', ')} WHERE id = ?
      `).bind(...values).run();

      return await this.mediaRead.getMediaById(id);
    } catch (error) {
      console.error('Error updating media:', error);
      throw error;
    }
  }

  // Update media status
  async updateMediaStatus(id, status, additionalData = {}) {
    try {
      const updateData = { status, ...additionalData };
      return await this.updateMedia(id, updateData);
    } catch (error) {
      console.error('Error updating media status:', error);
      throw error;
    }
  }
}
