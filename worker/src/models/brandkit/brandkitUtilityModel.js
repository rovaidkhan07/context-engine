// Brand Kit Utility Model
// Handles utility functions for brand kit operations

export class BrandKitUtilityModel {
  // Format brand kit object
  formatBrandKit(brandKit) {
    return {
      id: brandKit.id,
      user_id: brandKit.user_id,
      brand_name: brandKit.brand_name,
      original_prompt: brandKit.original_prompt,
      brand_slogan: brandKit.brand_slogan,
      brand_archetype: brandKit.brand_archetype,
      brand_positioning: brandKit.brand_positioning,
      // Include any other columns that exist in the actual table
      ...brandKit
    };
  }
}
