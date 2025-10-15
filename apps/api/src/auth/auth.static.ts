import { JwtModuleOptions } from '@nestjs/jwt'

export const jwtConstants = { secret: process.env.JWT_SECRET }
export const jwtModuleOptions: JwtModuleOptions = {
    global: true,
    secret: jwtConstants.secret,
    signOptions: { expiresIn: '3600s' },
}
export const PASSWORD_SALT = 10
