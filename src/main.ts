import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // Ativa CORS na criação do app
  const app = await NestFactory.create(AppModule, { cors: true });

  await app.listen(3300);
}
bootstrap();
