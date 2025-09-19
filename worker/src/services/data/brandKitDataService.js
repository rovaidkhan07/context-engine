// Brand Kit Data Service
// Fetches brand kit data from D1 database for content generation

export class BrandKitDataService {
  constructor(database) {
    this.db = database;
  }

  // Get brand kit by ID for content generation
  async getBrandKitById(id) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM brandkits WHERE id = ?
      `).bind(id).first();

      if (!result) {
        return null;
      }

      // Format brand kit data for content generation - handle all 59 columns
      return {
        // Core brand information
        id: result.id,
        user_id: result.user_id,
        brand_name: result.brand_name,
        original_prompt: result.original_prompt,
        brand_slogan: result.brand_slogan,
        brand_archetype: result.brand_archetype,
        brand_positioning: result.brand_positioning,
        
        // Map to expected fields for content generation
        name: result.brand_name,
        brand_voice: result.tone_of_voice || result.brand_archetype || 'Professional',
        target_audience: result.target_audience || result.brand_positioning || 'General',
        
        // Include all available data for comprehensive brand context
        ...result,
        
        // Ensure JSON fields are parsed if they exist
        brand_values: result.core_values ? (typeof result.core_values === 'string' ? JSON.parse(result.core_values) : result.core_values) : [],
        brand_colors: result.color_palette ? (typeof result.color_palette === 'string' ? JSON.parse(result.color_palette) : result.color_palette) : {},
        typography: result.typography ? (typeof result.typography === 'string' ? JSON.parse(result.typography) : result.typography) : {},
        mission_statement: result.mission_statement,
        vision_statement: result.vision_statement,
        brand_story: result.brand_story,
        messaging_pillars: result.messaging_pillars,
        brand_emotions: result.brand_emotions,
        language_style_guide: result.language_style_guide,
        content_guidelines: result.content_guidelines,
        customer_personas: result.customer_personas,
        customer_journey: result.customer_journey,
        competitive_analysis: result.competitive_analysis,
        positioning_map: result.positioning_map,
        usp: result.usp,
        taglines: result.taglines,
        marketing_strategies: result.marketing_strategies,
        seo_strategy: result.seo_strategy,
        hashtag_strategy: result.hashtag_strategy,
        social_media_strategies: result.social_media_strategies,
        brand_architecture: result.brand_architecture,
        internal_guidelines: result.internal_guidelines,
        employer_branding: result.employer_branding,
        crisis_communication: result.crisis_communication,
        domain_strategy: result.domain_strategy,
        brand_training: result.brand_training,
        generation_step: result.generation_step,
        is_complete: result.is_complete,
        created_at: result.created_at,
        updated_at: result.updated_at
      };
    } catch (error) {
      console.error('Error fetching brand kit by ID:', error);
      return null;
    }
  }

  // Get brand kit by user ID for content generation
  async getBrandKitByUserId(userId) {
    try {
      const result = await this.db.prepare(`
        SELECT * FROM brandkits WHERE user_id = ? ORDER BY created_at DESC LIMIT 1
      `).bind(userId).first();

      if (!result) {
        return null;
      }

      // Format brand kit data for content generation - handle all 59 columns
      return {
        // Core brand information
        id: result.id,
        user_id: result.user_id,
        brand_name: result.brand_name,
        original_prompt: result.original_prompt,
        brand_slogan: result.brand_slogan,
        brand_archetype: result.brand_archetype,
        brand_positioning: result.brand_positioning,
        
        // Map to expected fields for content generation
        name: result.brand_name,
        brand_voice: result.tone_of_voice || result.brand_archetype || 'Professional',
        target_audience: result.target_audience || result.brand_positioning || 'General',
        
        // Include all available data for comprehensive brand context
        ...result,
        
        // Ensure JSON fields are parsed if they exist
        brand_values: result.core_values ? (typeof result.core_values === 'string' ? JSON.parse(result.core_values) : result.core_values) : [],
        brand_colors: result.color_palette ? (typeof result.color_palette === 'string' ? JSON.parse(result.color_palette) : result.color_palette) : {},
        typography: result.typography ? (typeof result.typography === 'string' ? JSON.parse(result.typography) : result.typography) : {},
        mission_statement: result.mission_statement,
        vision_statement: result.vision_statement,
        brand_story: result.brand_story,
        messaging_pillars: result.messaging_pillars,
        brand_emotions: result.brand_emotions,
        language_style_guide: result.language_style_guide,
        content_guidelines: result.content_guidelines,
        customer_personas: result.customer_personas,
        customer_journey: result.customer_journey,
        competitive_analysis: result.competitive_analysis,
        positioning_map: result.positioning_map,
        usp: result.usp,
        taglines: result.taglines,
        marketing_strategies: result.marketing_strategies,
        seo_strategy: result.seo_strategy,
        hashtag_strategy: result.hashtag_strategy,
        social_media_strategies: result.social_media_strategies,
        brand_architecture: result.brand_architecture,
        internal_guidelines: result.internal_guidelines,
        employer_branding: result.employer_branding,
        crisis_communication: result.crisis_communication,
        domain_strategy: result.domain_strategy,
        brand_training: result.brand_training,
        generation_step: result.generation_step,
        is_complete: result.is_complete,
        created_at: result.created_at,
        updated_at: result.updated_at
      };
    } catch (error) {
      console.error('Error fetching brand kit by user ID:', error);
      return null;
    }
  }

  // Get all brand kits for testing and selection
  async getAllBrandKits(limit = 10) {
    try {
      const result = await this.db.prepare(`
        SELECT id, user_id, brand_name, brand_slogan, brand_archetype, brand_positioning 
        FROM brandkits 
        ORDER BY created_at DESC 
        LIMIT ?
      `).bind(limit).all();

      return result.results || [];
    } catch (error) {
      console.error('Error fetching all brand kits:', error);
      return [];
    }
  }
}
