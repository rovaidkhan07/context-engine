// Brand Kit Create Model
// Handles brand kit creation operations

export class BrandKitCreateModel {
  constructor(database) {
    this.db = database;
  }

  // Create brand kit
  async createBrandKit(brandKitData) {
    try {
      const {
        user_id,
        brand_name,
        original_prompt,
        brand_slogan,
        brand_archetype,
        brand_positioning
      } = brandKitData;

      // Generate UUID for id
      const id = crypto.randomUUID();

      const result = await this.db.prepare(`
        INSERT INTO brandkits (
          id, user_id, brand_name, original_prompt, 
          brand_slogan, brand_archetype, brand_positioning
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).bind(
        id,
        user_id || null,
        brand_name || null,
        original_prompt || null,
        brand_slogan || null,
        brand_archetype || null,
        brand_positioning || null
      ).run();

      return {
        id: id,
        ...brandKitData
      };
    } catch (error) {
      console.error('Error creating brand kit:', error);
      throw error;
    }
  }
}
