// Health Check Routes
// Provides health monitoring endpoints

import { HealthController } from '../controllers/healthController.js';

export function setupHealthRoutes(router, env) {
  const healthController = new HealthController(env);

  // Basic health check
  router.get('/health', async (request) => {
    return await healthController.getHealth(request);
  });

  // Detailed health check
  router.get('/health/detailed', async (request) => {
    return await healthController.getDetailedHealth(request);
  });

  // Readiness probe (for Kubernetes)
  router.get('/health/ready', async (request) => {
    const health = await healthController.getHealth(request);
    const data = await health.json();
    
    // Return 200 only if all critical services are healthy
    if (data.status === 'healthy') {
      return new Response(JSON.stringify({
        status: 'ready',
        timestamp: new Date().toISOString()
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    } else {
      return new Response(JSON.stringify({
        status: 'not ready',
        timestamp: new Date().toISOString(),
        reason: 'One or more services are unhealthy'
      }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });

  // Liveness probe (for Kubernetes)
  router.get('/health/live', async (request) => {
    return new Response(JSON.stringify({
      status: 'alive',
      timestamp: new Date().toISOString(),
      uptime: process.uptime ? process.uptime() : 'unknown'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  });
}
