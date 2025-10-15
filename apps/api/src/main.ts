import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)
    // biome-ignore lint/correctness/useHookAtTopLevel: not a React hook; safe to ignore as this is NestJS global middleware setup
    app.useGlobalPipes(new ValidationPipe())
    const config = new DocumentBuilder()
        .setTitle('Spendwise api documentation')
        .setDescription('This is documentation for the spendwise api.')
        .setVersion('1.0')
        .addTag('Expenses')
        .build()
    const documentFactory = () => SwaggerModule.createDocument(app, config)
    SwaggerModule.setup('api', app, documentFactory)
    await app.listen(process.env.PORT ?? 3000)
}
bootstrap()
