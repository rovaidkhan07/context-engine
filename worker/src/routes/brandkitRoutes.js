// Brand Kit Routes
// Defines routes for brand kit CRUD operations

import { BrandKitModel } from '../models/brandkitModel.js';

export function setupBrandKitRoutes(router, env) {
  const brandKitModel = new BrandKitModel(env.DB);

  // ===== BRAND KIT CRUD ROUTES =====

  // GET /api/brandkits - Get all brand kits
  router.get('/api/brandkits', async (request) => {
    try {
      const url = new URL(request.url);
      const limit = parseInt(url.searchParams.get('limit') || '10');
      const offset = parseInt(url.searchParams.get('offset') || '0');
      const userId = url.searchParams.get('userId');

      let brandKits;
      if (userId) {
        brandKits = await brandKitModel.getBrandKitsByUserId(userId);
      } else {
        brandKits = await brandKitModel.getAllBrandKits(limit, offset);
      }

      return new Response(JSON.stringify({
        success: true,
        data: brandKits,
        message: 'Brand kits retrieved successfully'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Error fetching brand kits:', error);
      return new Response(JSON.stringify({
        success: false,
        message: 'Error fetching brand kits',
        error: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });

  // GET /api/brandkits/:id - Get brand kit by ID
  router.get('/api/brandkits/:id', async (request, { params }) => {
    try {
      const brandKit = await brandKitModel.getBrandKitById(params.id);
      
      if (!brandKit) {
        return new Response(JSON.stringify({
          success: false,
          message: 'Brand kit not found'
        }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        data: brandKit,
        message: 'Brand kit retrieved successfully'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Error fetching brand kit:', error);
      return new Response(JSON.stringify({
        success: false,
        message: 'Error fetching brand kit',
        error: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });

  // POST /api/brandkits - Create new brand kit
  router.post('/api/brandkits', async (request) => {
    try {
      const brandKitData = await request.json();
      
      // Validate required fields
      if (!brandKitData.brand_name) {
        return new Response(JSON.stringify({
          success: false,
          message: 'Brand name is required'
        }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const newBrandKit = await brandKitModel.createBrandKit(brandKitData);

      return new Response(JSON.stringify({
        success: true,
        data: newBrandKit,
        message: 'Brand kit created successfully'
      }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Error creating brand kit:', error);
      return new Response(JSON.stringify({
        success: false,
        message: 'Error creating brand kit',
        error: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });

  // PUT /api/brandkits/:id - Update brand kit
  router.put('/api/brandkits/:id', async (request, { params }) => {
    try {
      const updateData = await request.json();
      
      const updatedBrandKit = await brandKitModel.updateBrandKit(params.id, updateData);

      if (!updatedBrandKit) {
        return new Response(JSON.stringify({
          success: false,
          message: 'Brand kit not found'
        }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        data: updatedBrandKit,
        message: 'Brand kit updated successfully'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Error updating brand kit:', error);
      return new Response(JSON.stringify({
        success: false,
        message: 'Error updating brand kit',
        error: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });

  // DELETE /api/brandkits/:id - Delete brand kit
  router.delete('/api/brandkits/:id', async (request, { params }) => {
    try {
      const deleted = await brandKitModel.deleteBrandKit(params.id);

      if (!deleted) {
        return new Response(JSON.stringify({
          success: false,
          message: 'Brand kit not found'
        }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        message: 'Brand kit deleted successfully'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Error deleting brand kit:', error);
      return new Response(JSON.stringify({
        success: false,
        message: 'Error deleting brand kit',
        error: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });

  return router;
}
