import { NestFactory } from '@nestjs/core';
import { AppModule } from './app';

async function bootstrap() {
    process.loadEnvFile('.env');
    const app = await NestFactory.create(AppModule);
    app.enableCors({ origins: ['http://localhost:5173']});
    await app.listen(3000);
}
bootstrap();