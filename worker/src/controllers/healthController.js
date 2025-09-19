// Health Check Controller
// Provides system health monitoring and status endpoints

import { Logger } from '../utils/logger.js';

export class HealthController {
  constructor(env) {
    this.env = env;
    this.logger = Logger;
  }

  // Basic health check
  async getHealth(request) {
    const startTime = performance.now();
    
    try {
      const health = {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        environment: this.env.ENVIRONMENT || 'development',
        uptime: process.uptime ? process.uptime() : 'unknown',
        checks: {}
      };

      // Check database connectivity
      try {
        const dbCheck = await this.checkDatabase();
        health.checks.database = dbCheck;
      } catch (error) {
        health.checks.database = { status: 'error', message: error.message };
        health.status = 'degraded';
      }

      // Check AI service connectivity
      try {
        const aiCheck = await this.checkAIService();
        health.checks.ai = aiCheck;
      } catch (error) {
        health.checks.ai = { status: 'error', message: error.message };
        health.status = 'degraded';
      }

      // Check storage connectivity
      try {
        const storageCheck = await this.checkStorage();
        health.checks.storage = storageCheck;
      } catch (error) {
        health.checks.storage = { status: 'error', message: error.message };
        health.status = 'degraded';
      }

      const duration = Math.round(performance.now() - startTime);
      health.responseTime = `${duration}ms`;

      this.logger.info('Health check completed', {
        status: health.status,
        duration,
        checks: Object.keys(health.checks).length
      });

      return new Response(JSON.stringify(health), {
        status: health.status === 'healthy' ? 200 : 503,
        headers: { 
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache'
        }
      });

    } catch (error) {
      this.logger.error('Health check failed', error);
      
      return new Response(JSON.stringify({
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: 'Health check failed',
        message: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  // Detailed health check with more information
  async getDetailedHealth(request) {
    const startTime = performance.now();
    
    try {
      const detailedHealth = {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        environment: this.env.ENVIRONMENT || 'development',
        uptime: process.uptime ? process.uptime() : 'unknown',
        system: await this.getSystemInfo(),
        checks: {},
        metrics: {}
      };

      // Database check with detailed metrics
      try {
        const dbCheck = await this.checkDatabaseDetailed();
        detailedHealth.checks.database = dbCheck;
        detailedHealth.metrics.database = {
          connectionTime: dbCheck.connectionTime,
          queryTime: dbCheck.queryTime
        };
      } catch (error) {
        detailedHealth.checks.database = { status: 'error', message: error.message };
        detailedHealth.status = 'degraded';
      }

      // AI service check with detailed metrics
      try {
        const aiCheck = await this.checkAIServiceDetailed();
        detailedHealth.checks.ai = aiCheck;
        detailedHealth.metrics.ai = {
          responseTime: aiCheck.responseTime,
          apiKeyValid: aiCheck.apiKeyValid
        };
      } catch (error) {
        detailedHealth.checks.ai = { status: 'error', message: error.message };
        detailedHealth.status = 'degraded';
      }

      // Storage check with detailed metrics
      try {
        const storageCheck = await this.checkStorageDetailed();
        detailedHealth.checks.storage = storageCheck;
        detailedHealth.metrics.storage = {
          writeTime: storageCheck.writeTime,
          readTime: storageCheck.readTime
        };
      } catch (error) {
        detailedHealth.checks.storage = { status: 'error', message: error.message };
        detailedHealth.status = 'degraded';
      }

      const duration = Math.round(performance.now() - startTime);
      detailedHealth.responseTime = `${duration}ms`;

      this.logger.info('Detailed health check completed', {
        status: detailedHealth.status,
        duration,
        checks: Object.keys(detailedHealth.checks).length
      });

      return new Response(JSON.stringify(detailedHealth), {
        status: detailedHealth.status === 'healthy' ? 200 : 503,
        headers: { 
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache'
        }
      });

    } catch (error) {
      this.logger.error('Detailed health check failed', error);
      
      return new Response(JSON.stringify({
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: 'Detailed health check failed',
        message: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  // Check database connectivity
  async checkDatabase() {
    const startTime = performance.now();
    
    try {
      // Simple query to test database connectivity
      const result = await this.env.DB.prepare('SELECT 1 as test').first();
      const duration = Math.round(performance.now() - startTime);
      
      if (result && result.test === 1) {
        return {
          status: 'healthy',
          message: 'Database connection successful',
          responseTime: `${duration}ms`
        };
      } else {
        throw new Error('Database query returned unexpected result');
      }
    } catch (error) {
      this.logger.error('Database health check failed', error);
      throw error;
    }
  }

  // Detailed database check
  async checkDatabaseDetailed() {
    const startTime = performance.now();
    
    try {
      // Test connection
      const connectionStart = performance.now();
      const result = await this.env.DB.prepare('SELECT 1 as test').first();
      const connectionTime = Math.round(performance.now() - connectionStart);
      
      if (!result || result.test !== 1) {
        throw new Error('Database query returned unexpected result');
      }

      // Test a more complex query
      const queryStart = performance.now();
      const tableCount = await this.env.DB.prepare(`
        SELECT COUNT(*) as count 
        FROM sqlite_master 
        WHERE type='table' AND name NOT LIKE 'sqlite_%'
      `).first();
      const queryTime = Math.round(performance.now() - queryStart);
      
      const totalTime = Math.round(performance.now() - startTime);
      
      return {
        status: 'healthy',
        message: 'Database connection and queries successful',
        connectionTime: `${connectionTime}ms`,
        queryTime: `${queryTime}ms`,
        totalTime: `${totalTime}ms`,
        tableCount: tableCount.count
      };
    } catch (error) {
      this.logger.error('Detailed database health check failed', error);
      throw error;
    }
  }

  // Check AI service connectivity
  async checkAIService() {
    const startTime = performance.now();
    
    try {
      if (!this.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY not configured');
      }

      // Simple test request to Gemini API
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'Test'
            }]
          }]
        })
      });

      const duration = Math.round(performance.now() - startTime);
      
      if (response.ok) {
        return {
          status: 'healthy',
          message: 'AI service connection successful',
          responseTime: `${duration}ms`
        };
      } else {
        throw new Error(`AI service returned status: ${response.status}`);
      }
    } catch (error) {
      this.logger.error('AI service health check failed', error);
      throw error;
    }
  }

  // Detailed AI service check
  async checkAIServiceDetailed() {
    const startTime = performance.now();
    
    try {
      if (!this.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY not configured');
      }

      // Test with a more complex request
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'Generate a simple test response'
            }]
          }],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 10
          }
        })
      });

      const responseTime = Math.round(performance.now() - startTime);
      
      if (response.ok) {
        const data = await response.json();
        return {
          status: 'healthy',
          message: 'AI service connection and generation successful',
          responseTime: `${responseTime}ms`,
          apiKeyValid: true,
          modelAvailable: true
        };
      } else {
        throw new Error(`AI service returned status: ${response.status}`);
      }
    } catch (error) {
      this.logger.error('Detailed AI service health check failed', error);
      throw error;
    }
  }

  // Check storage connectivity
  async checkStorage() {
    const startTime = performance.now();
    
    try {
      if (!this.env.CACHE_KV) {
        return {
          status: 'warning',
          message: 'Storage not configured (CACHE_KV not available)'
        };
      }

      // Test storage write/read
      const testKey = `health-check-${Date.now()}`;
      const testValue = 'test-value';
      
      await this.env.CACHE_KV.put(testKey, testValue, { expirationTtl: 60 });
      const retrievedValue = await this.env.CACHE_KV.get(testKey);
      await this.env.CACHE_KV.delete(testKey);
      
      const duration = Math.round(performance.now() - startTime);
      
      if (retrievedValue === testValue) {
        return {
          status: 'healthy',
          message: 'Storage connection successful',
          responseTime: `${duration}ms`
        };
      } else {
        throw new Error('Storage test failed - value mismatch');
      }
    } catch (error) {
      this.logger.error('Storage health check failed', error);
      throw error;
    }
  }

  // Detailed storage check
  async checkStorageDetailed() {
    const startTime = performance.now();
    
    try {
      if (!this.env.CACHE_KV) {
        return {
          status: 'warning',
          message: 'Storage not configured (CACHE_KV not available)'
        };
      }

      // Test write performance
      const writeStart = performance.now();
      const testKey = `health-check-detailed-${Date.now()}`;
      const testValue = JSON.stringify({ test: true, timestamp: Date.now() });
      
      await this.env.CACHE_KV.put(testKey, testValue, { expirationTtl: 60 });
      const writeTime = Math.round(performance.now() - writeStart);
      
      // Test read performance
      const readStart = performance.now();
      const retrievedValue = await this.env.CACHE_KV.get(testKey);
      const readTime = Math.round(performance.now() - readStart);
      
      // Cleanup
      await this.env.CACHE_KV.delete(testKey);
      
      const totalTime = Math.round(performance.now() - startTime);
      
      if (retrievedValue === testValue) {
        return {
          status: 'healthy',
          message: 'Storage connection and operations successful',
          writeTime: `${writeTime}ms`,
          readTime: `${readTime}ms`,
          totalTime: `${totalTime}ms`
        };
      } else {
        throw new Error('Storage test failed - value mismatch');
      }
    } catch (error) {
      this.logger.error('Detailed storage health check failed', error);
      throw error;
    }
  }

  // Get system information
  async getSystemInfo() {
    return {
      nodeVersion: process.version || 'unknown',
      platform: process.platform || 'unknown',
      arch: process.arch || 'unknown',
      memory: process.memoryUsage ? {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        external: Math.round(process.memoryUsage().external / 1024 / 1024)
      } : 'unknown',
      uptime: process.uptime ? Math.round(process.uptime()) : 'unknown'
    };
  }
}
