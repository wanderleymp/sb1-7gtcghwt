import { Controller, Get } from '@nestjs/common'
import { ApiTags, ApiResponse } from '@nestjs/swagger'
import { HealthService } from './health.service'

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiResponse({ 
    status: 200, 
    description: 'Health check response',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'OK' },
        timestamp: { type: 'string', example: '2024-01-15T10:30:00.000Z' },
        service: { type: 'string', example: 'onemage-backend' },
        version: { type: 'string', example: '1.0.0' }
      }
    }
  })
  getHealth() {
    return this.healthService.getHealth()
  }
}