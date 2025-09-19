// Test setup file
const { jest } = require('@jest/globals');

// Mock Cloudflare Workers environment
global.ENV = {
  GEMINI_API_KEY: 'test-gemini-key',
  DB: {
    prepare: jest.fn(),
    exec: jest.fn(),
    batch: jest.fn()
  },
  RATE_LIMIT_KV: {
    get: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  },
  CACHE_KV: {
    get: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  }
};

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
  info: jest.fn()
};

// Mock fetch for external API calls
global.fetch = jest.fn();

// Mock crypto for UUID generation
global.crypto = {
  randomUUID: jest.fn(() => 'test-uuid-123')
};
