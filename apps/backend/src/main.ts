import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // CORS configuration
  app.enableCors({
    origin: ['http://localhost:5174', 'http://localhost:3000'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  })

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }))

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('OneMage Backend API')
    .setDescription('API backend do OneMage SaaS Platform')
    .setVersion('1.0')
    .addTag('health', 'Health check endpoints')
    .addTag('users', 'User management endpoints')
    .build()

  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api/docs', app, document)

  await app.listen(3002)
  console.log('🚀 Backend NestJS rodando em http://localhost:3002')
  console.log('📚 Documentação Swagger disponível em http://localhost:3002/api/docs')
}

bootstrap()