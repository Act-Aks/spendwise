import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { UsersModule } from '../users/users.module'
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { jwtModuleOptions } from './auth.static'

@Module({
    controllers: [AuthController],
    imports: [UsersModule, JwtModule.register(jwtModuleOptions)],
    providers: [AuthService],
})
export class AuthModule {}
