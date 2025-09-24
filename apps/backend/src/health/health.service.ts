import { Injectable } from '@nestjs/common'

@Injectable()
export class HealthService {
  getHealth() {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'onemage-backend',
      version: '1.0.0',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      memory: {
        used: process.memoryUsage().heapUsed,
        total: process.memoryUsage().heapTotal,
      },
      platform: process.platform,
      nodeVersion: process.version
    }
  }
}