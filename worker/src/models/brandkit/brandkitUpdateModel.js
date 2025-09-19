// Brand Kit Update Model
// Handles brand kit update operations

import { BrandKitReadModel } from './brandkitReadModel.js';

export class BrandKitUpdateModel {
  constructor(database) {
    this.db = database;
    this.brandKitRead = new BrandKitReadModel(database);
  }

  // Update brand kit
  async updateBrandKit(id, updateData) {
    try {
      const {
        name,
        description,
        brand_colors,
        typography,
        logo_url,
        brand_voice,
        target_audience,
        brand_values,
        contact_info,
        social_links,
        brand_guidelines,
        metadata
      } = updateData;

      const updateFields = [];
      const bindValues = [];

      if (name !== undefined) {
        updateFields.push('name = ?');
        bindValues.push(name);
      }
      if (description !== undefined) {
        updateFields.push('description = ?');
        bindValues.push(description);
      }
      if (brand_colors !== undefined) {
        updateFields.push('brand_colors = ?');
        bindValues.push(JSON.stringify(brand_colors));
      }
      if (typography !== undefined) {
        updateFields.push('typography = ?');
        bindValues.push(JSON.stringify(typography));
      }
      if (logo_url !== undefined) {
        updateFields.push('logo_url = ?');
        bindValues.push(logo_url);
      }
      if (brand_voice !== undefined) {
        updateFields.push('brand_voice = ?');
        bindValues.push(brand_voice);
      }
      if (target_audience !== undefined) {
        updateFields.push('target_audience = ?');
        bindValues.push(target_audience);
      }
      if (brand_values !== undefined) {
        updateFields.push('brand_values = ?');
        bindValues.push(JSON.stringify(brand_values));
      }
      if (contact_info !== undefined) {
        updateFields.push('contact_info = ?');
        bindValues.push(JSON.stringify(contact_info));
      }
      if (social_links !== undefined) {
        updateFields.push('social_links = ?');
        bindValues.push(JSON.stringify(social_links));
      }
      if (brand_guidelines !== undefined) {
        updateFields.push('brand_guidelines = ?');
        bindValues.push(JSON.stringify(brand_guidelines));
      }
      if (metadata !== undefined) {
        updateFields.push('metadata = ?');
        bindValues.push(JSON.stringify(metadata));
      }

      updateFields.push('updated_at = ?');
      bindValues.push(new Date().toISOString());
      bindValues.push(id);

      const query = `
        UPDATE brand_kits 
        SET ${updateFields.join(', ')} 
        WHERE id = ?
      `;

      const result = await this.db.prepare(query).bind(...bindValues).run();

      if (result.meta.changes === 0) {
        return null;
      }

      return await this.brandKitRead.getBrandKitById(id);
    } catch (error) {
      console.error('Error updating brand kit:', error);
      throw error;
    }
  }
}
