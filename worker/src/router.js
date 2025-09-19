// Router
// Main router configuration for the application

import { setupContentRoutes } from './routes/contentRoutes.js';
import { setupBrandKitRoutes } from './routes/brandkitRoutes.js';
import { setupHealthRoutes } from './routes/healthRoutes.js';

export class Router {
  constructor() {
    this.routes = new Map();
  }

  // Add route
  addRoute(method, path, handler) {
    const key = `${method.toUpperCase()}:${path}`;
    this.routes.set(key, handler);
  }

  // Get route
  get(path, handler) {
    this.addRoute('GET', path, handler);
  }

  // Post route
  post(path, handler) {
    this.addRoute('POST', path, handler);
  }

  // Put route
  put(path, handler) {
    this.addRoute('PUT', path, handler);
  }

  // Delete route
  delete(path, handler) {
    this.addRoute('DELETE', path, handler);
  }

  // Handle request
  async handleRequest(request) {
    const url = new URL(request.url);
    const method = request.method;
    const path = url.pathname;
    const startTime = performance.now();

    // Create request context for logging
    const context = {
      requestId: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      method,
      path,
      url: request.url,
      userAgent: request.headers.get('User-Agent'),
      ip: request.headers.get('CF-Connecting-IP') || 'unknown',
      timestamp: new Date().toISOString()
    };

    console.log(`[${context.requestId}] Handling request: ${method} ${path}`);

    try {
      // Try exact match first
      const exactKey = `${method}:${path}`;
      if (this.routes.has(exactKey)) {
        const handler = this.routes.get(exactKey);
        console.log(`[${context.requestId}] Found exact match: ${exactKey}`);
        
        // Add context to request
        request.context = context;
        const response = await handler(request);
        
        // Log response
        const duration = Math.round(performance.now() - startTime);
        console.log(`[${context.requestId}] Response: ${response.status} (${duration}ms)`);
        
        return response;
      }

      // Try parameterized routes
      for (const [routeKey, handler] of this.routes) {
        const colonIndex = routeKey.indexOf(':');
        const routeMethod = routeKey.substring(0, colonIndex);
        const routePath = routeKey.substring(colonIndex + 1);
        
        if (routeMethod === method && this.matchRoute(routePath, path)) {
          const params = this.extractParams(routePath, path);
          console.log(`[${context.requestId}] Found parameterized match: ${routeKey}`);
          
          // Add context to request
          request.context = context;
          const response = await handler(request, { params });
          
          // Log response
          const duration = Math.round(performance.now() - startTime);
          console.log(`[${context.requestId}] Response: ${response.status} (${duration}ms)`);
          
          return response;
        }
      }

      // No route found
      const duration = Math.round(performance.now() - startTime);
      console.log(`[${context.requestId}] No route found: ${method} ${path} (${duration}ms)`);
      return new Response('Not Found', { 
        status: 404,
        headers: { 
          'Content-Type': 'application/json',
          'X-Request-ID': context.requestId
        }
      });
    } catch (error) {
      const duration = Math.round(performance.now() - startTime);
      console.error(`[${context.requestId}] Request error: ${error.message} (${duration}ms)`, error);
      
      return new Response(JSON.stringify({
        success: false,
        error: 'Internal Server Error',
        message: 'An unexpected error occurred',
        requestId: context.requestId,
        timestamp: new Date().toISOString()
      }), {
        status: 500,
        headers: { 
          'Content-Type': 'application/json',
          'X-Request-ID': context.requestId
        }
      });
    }
  }

  // Match route with parameters
  matchRoute(routePath, requestPath) {
    const routeParts = routePath.split('/');
    const requestParts = requestPath.split('/');

    if (routeParts.length !== requestParts.length) {
      return false;
    }

    for (let i = 0; i < routeParts.length; i++) {
      const routePart = routeParts[i];
      const requestPart = requestParts[i];

      if (routePart.startsWith(':')) {
        continue; // Parameter match
      }

      if (routePart !== requestPart) {
        return false;
      }
    }

    return true;
  }

  // Extract parameters from route
  extractParams(routePath, requestPath) {
    const routeParts = routePath.split('/');
    const requestParts = requestPath.split('/');
    const params = {};

    for (let i = 0; i < routeParts.length; i++) {
      const routePart = routeParts[i];
      
      if (routePart.startsWith(':')) {
        const paramName = routePart.substring(1);
        params[paramName] = requestParts[i];
      }
    }

    return params;
  }

  // Setup all routes
  setupRoutes(env) {
    // Setup content routes
    setupContentRoutes(this, env);
    
    // Setup brand kit routes
    setupBrandKitRoutes(this, env);

    // Setup health check routes
    setupHealthRoutes(this, env);


    // Root route
    this.get('/', async () => {
      return new Response(JSON.stringify({ 
        message: 'Context Engine Worker API',
        version: '1.0.0',
        endpoints: {
          content: '/api/content',
          media: '/api/media (images, banners, logos)',
          health: '/health'
        }
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    });
  }
}
