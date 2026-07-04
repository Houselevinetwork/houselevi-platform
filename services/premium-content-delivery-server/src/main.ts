import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: (process.env.ALLOWED_ORIGINS || '').split(',').filter(Boolean),
    credentials: true,
  });
  // Cloud Run injects PORT=8080. Local dev falls back to the service port.
  const port = process.env.PORT || 4300;
  await app.listen(port, '0.0.0.0');
  console.log('premium-content-delivery-server listening on ' + port);
}
bootstrap();