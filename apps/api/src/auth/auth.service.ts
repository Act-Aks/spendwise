import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import Bcrypt from 'bcrypt'
import { Logger } from 'nestjs-pino'
import { UsersService } from '../users/users.service'
import { PASSWORD_SALT } from './auth.static'
import { LoginDto } from './dto/login.dto'
import { RegisterDto } from './dto/register.dto'

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
        private readonly logger: Logger,
    ) {}

    async register(registerDto: RegisterDto) {
        const user = await this.usersService.getUserByEmail(registerDto.email)
        if (user) {
            throw new ConflictException('Email already exists!')
        }

        const hashedPassword = await Bcrypt.hash(registerDto.password, PASSWORD_SALT)
        const registeredUser = await this.usersService.createUser({ ...registerDto, password: hashedPassword })

        this.logger.log(`Registered new user: ${registeredUser.id}`)
        const payload = { email: registeredUser.email, sub: registeredUser.id }
        return { accessToken: await this.jwtService.signAsync(payload) }
    }

    async login(loginDto: LoginDto) {
        const user = await this.usersService.getUserByEmail(loginDto.email)
        if (!user) {
            this.logger.error(`Login failed user with email ${loginDto.email} not found!`)
            throw new UnauthorizedException('Email or password is incorrect!')
        }

        const passwordMatch = await Bcrypt.compare(loginDto.password, user.password)
        if (!passwordMatch) {
            this.logger.error('Login failed password does not match')
            throw new UnauthorizedException('Email or password is incorrect!')
        }

        this.logger.log(`Login successful: ${user.id}`)
        const payload = { email: user.email, sub: user.id }
        return { accessToken: await this.jwtService.signAsync(payload) }
    }
}
