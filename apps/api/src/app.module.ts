import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { LoggerModule } from 'nestjs-pino'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AuthModule } from './auth/auth.module'
import { ExpenseModule } from './expense/expense.module'

@Module({
    controllers: [AppController],
    imports: [
        AuthModule,
        ConfigModule.forRoot(),
        LoggerModule.forRoot({
            pinoHttp: {
                transport: {
                    options: { colorize: true },
                    target: 'pino-pretty',
                },
            },
        }),
        ExpenseModule,
    ],
    providers: [AppService],
})
export class AppModule {}
