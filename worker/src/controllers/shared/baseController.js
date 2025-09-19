// Base Controller
// Common functionality shared across all controllers

import { Logger, PerformanceMonitor, RequestContext } from '../../utils/logger.js';

export class BaseController {
  constructor(env) {
    this.env = env;
    this.logger = Logger;
    this.performance = PerformanceMonitor;
  }

  // Extract title from content
  extractTitle(content) {
    const lines = content.split('\n');
    const firstLine = lines[0].trim();
    return firstLine.length > 100 ? firstLine.substring(0, 100) + '...' : firstLine;
  }

  // Count words in content
  countWords(content) {
    return content.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  // Create success response
  createSuccessResponse(data, message, status = 200, context = {}) {
    this.logger.info(`Success response: ${message}`, {
      ...context,
      status,
      dataType: typeof data,
      dataSize: JSON.stringify(data).length
    });
    
    return new Response(JSON.stringify({
      success: true,
      data,
      message,
      timestamp: new Date().toISOString()
    }), {
      status,
      headers: { 
        'Content-Type': 'application/json',
        'X-Request-ID': context.requestId || 'unknown'
      }
    });
  }

  // Create error response
  createErrorResponse(error, message, status = 500, context = {}) {
    this.logger.error(`Error response: ${message}`, new Error(error), {
      ...context,
      status,
      errorType: typeof error
    });
    
    return new Response(JSON.stringify({
      success: false,
      error,
      message,
      timestamp: new Date().toISOString(),
      requestId: context.requestId || 'unknown'
    }), {
      status,
      headers: { 
        'Content-Type': 'application/json',
        'X-Request-ID': context.requestId || 'unknown'
      }
    });
  }

  // Validate required fields
  validateRequiredFields(body, requiredFields) {
    const missing = requiredFields.filter(field => !body[field]);
    if (missing.length > 0) {
      return {
        isValid: false,
        error: `Missing required fields: ${missing.join(', ')}`,
        message: `Please provide: ${missing.join(', ')}`
      };
    }
    return { isValid: true };
  }
}
