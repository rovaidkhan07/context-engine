// Structured Logger for Context Engine
// Provides consistent logging across all services

export class Logger {
  static log(level, message, context = {}) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level: level.toUpperCase(),
      message,
      context: {
        ...context,
        service: context.service || 'context-engine',
        version: context.version || '1.0.0'
      },
      requestId: context.requestId || this.generateRequestId()
    };
    
    // Color coding for different log levels
    const colors = {
      ERROR: '\x1b[31m', // Red
      WARN: '\x1b[33m',  // Yellow
      INFO: '\x1b[36m',  // Cyan
      DEBUG: '\x1b[90m', // Gray
      RESET: '\x1b[0m'   // Reset
    };
    
    const color = colors[level.toUpperCase()] || colors.RESET;
    console.log(`${color}[${logEntry.timestamp}] ${level.toUpperCase()}: ${message}${colors.RESET}`);
    
    // In production, you might want to send logs to an external service
    if (context.environment === 'production') {
      this.sendToExternalService(logEntry);
    }
  }
  
  static error(message, error, context = {}) {
    this.log('ERROR', message, {
      ...context,
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      }
    });
  }
  
  static warn(message, context = {}) {
    this.log('WARN', message, context);
  }
  
  static info(message, context = {}) {
    this.log('INFO', message, context);
  }
  
  static debug(message, context = {}) {
    this.log('DEBUG', message, context);
  }
  
  static apiRequest(method, url, context = {}) {
    this.info(`API Request: ${method} ${url}`, {
      ...context,
      type: 'api_request',
      method,
      url
    });
  }
  
  static apiResponse(method, url, statusCode, duration, context = {}) {
    this.info(`API Response: ${method} ${url} - ${statusCode} (${duration}ms)`, {
      ...context,
      type: 'api_response',
      method,
      url,
      statusCode,
      duration
    });
  }
  
  static databaseQuery(query, duration, context = {}) {
    this.debug(`Database Query: ${query} (${duration}ms)`, {
      ...context,
      type: 'database_query',
      query: query.substring(0, 100) + (query.length > 100 ? '...' : ''),
      duration
    });
  }
  
  static aiGeneration(service, prompt, duration, context = {}) {
    this.info(`AI Generation: ${service} (${duration}ms)`, {
      ...context,
      type: 'ai_generation',
      service,
      promptLength: prompt.length,
      duration
    });
  }
  
  static generateRequestId() {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  static async sendToExternalService(logEntry) {
    // In production, send logs to external service like DataDog, LogRocket, etc.
    try {
      await fetch('https://api.logging-service.com/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.LOGGING_API_KEY}`
        },
        body: JSON.stringify(logEntry)
      });
    } catch (error) {
      console.error('Failed to send log to external service:', error);
    }
  }
}

// Performance monitoring utilities
export class PerformanceMonitor {
  static startTimer(label) {
    const start = performance.now();
    return {
      end: () => {
        const duration = performance.now() - start;
        Logger.debug(`Timer: ${label}`, { duration: Math.round(duration) });
        return duration;
      }
    };
  }
  
  static async measureAsync(label, asyncFunction) {
    const timer = this.startTimer(label);
    try {
      const result = await asyncFunction();
      timer.end();
      return result;
    } catch (error) {
      timer.end();
      throw error;
    }
  }
}

// Request context middleware
export class RequestContext {
  static create(request) {
    return {
      requestId: Logger.generateRequestId(),
      method: request.method,
      url: request.url,
      userAgent: request.headers.get('User-Agent'),
      ip: request.headers.get('CF-Connecting-IP') || 'unknown',
      timestamp: new Date().toISOString()
    };
  }
}
