// Input validation schemas using Zod
// Provides type-safe validation for all API endpoints

import { z } from 'zod';

// Common validation patterns
const uuidSchema = z.string().uuid('Invalid UUID format');
const nonEmptyString = z.string().min(1, 'Field cannot be empty');
const positiveNumber = z.number().positive('Must be a positive number');
const validUrl = z.string().url('Invalid URL format');

// Content generation validation
export const contentGenerationSchema = z.object({
  prompt: z.string()
    .min(10, 'Prompt must be at least 10 characters')
    .max(2000, 'Prompt cannot exceed 2000 characters'),
  contentType: z.enum(['blog', 'ad_copy', 'social_media', 'email', 'product_description'])
    .default('blog'),
  brandKitId: uuidSchema.optional(),
  userId: nonEmptyString,
  options: z.object({
    generateImages: z.boolean().optional().default(true),
    temperature: z.number().min(0).max(2).optional().default(0.7),
    wordCount: z.number().min(100).max(5000).optional(),
    language: z.string().length(2).optional().default('en'),
    tone: z.enum(['professional', 'casual', 'friendly', 'formal', 'creative']).optional()
  }).optional()
});

// Topic suggestions validation
export const topicSuggestionsSchema = z.object({
  brandKitId: uuidSchema,
  count: z.number().int().min(1).max(10).optional().default(4)
});

// Content CRUD validation
export const contentCreateSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  contentType: z.enum(['blog', 'ad_copy', 'social_media', 'email', 'product_description']),
  brandKitId: uuidSchema.optional(),
  userId: nonEmptyString,
  status: z.enum(['draft', 'published']).default('draft'),
  metadata: z.record(z.any()).optional()
});

export const contentUpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  content: z.string().min(1).optional(),
  status: z.enum(['draft', 'published']).optional(),
  metadata: z.record(z.any()).optional()
});

// Brandkit validation
export const brandkitCreateSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  tone: z.enum(['professional', 'casual', 'friendly', 'formal', 'creative']),
  targetAudience: z.string().min(1).max(200),
  industry: z.string().min(1).max(100),
  keyValues: z.array(z.string()).max(10).optional(),
  brandColors: z.array(z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid hex color')).max(5).optional(),
  userId: nonEmptyString
});

export const brandkitUpdateSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  tone: z.enum(['professional', 'casual', 'friendly', 'formal', 'creative']).optional(),
  targetAudience: z.string().min(1).max(200).optional(),
  industry: z.string().min(1).max(100).optional(),
  keyValues: z.array(z.string()).max(10).optional(),
  brandColors: z.array(z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid hex color')).max(5).optional()
});

// Media generation validation
export const imageGenerationSchema = z.object({
  prompt: z.string().min(10).max(500),
  options: z.object({
    width: z.number().int().min(256).max(2048).optional().default(1024),
    height: z.number().int().min(256).max(2048).optional().default(1024),
    style: z.enum(['realistic', 'artistic', 'minimalist', 'vintage', 'modern']).optional(),
    quality: z.enum(['standard', 'high']).optional().default('standard')
  }).optional(),
  userId: nonEmptyString
});

// Query parameter validation
export const paginationSchema = z.object({
  limit: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().min(1).max(100)).optional().default(10),
  offset: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().min(0)).optional().default(0),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc')
});

// Validation middleware factory
export function createValidationMiddleware(schema) {
  return async (request, next) => {
    try {
      let data;
      
      if (request.method === 'GET') {
        // For GET requests, validate query parameters
        const url = new URL(request.url);
        const queryParams = Object.fromEntries(url.searchParams);
        data = schema.parse(queryParams);
      } else {
        // For other methods, validate request body
        const body = await request.json();
        data = schema.parse(body);
      }
      
      // Attach validated data to request
      request.validatedData = data;
      return await next(request);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Validation Error',
          message: 'Invalid input data',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code
          })),
          timestamp: new Date().toISOString()
        }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      
      throw error;
    }
  };
}

// Utility function to validate request data
export async function validateRequest(request, schema) {
  try {
    let data;
    
    if (request.method === 'GET') {
      const url = new URL(request.url);
      const queryParams = Object.fromEntries(url.searchParams);
      data = schema.parse(queryParams);
    } else {
      const body = await request.json();
      data = schema.parse(body);
    }
    
    return { success: true, data };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: 'Validation Error',
        message: 'Invalid input data',
        details: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message,
          code: err.code
        }))
      };
    }
    
    throw error;
  }
}
