import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MessagingService } from '../../messaging/messaging.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { SafeUser, UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly messagingService: MessagingService,
  ) {}

  async register(dto: RegisterDto) {
    const user = await this.usersService.create(dto);
    await this.messagingService.publish('user.created', {
      userId: user.id,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt,
    });
    return this.buildAuthResponse(user);
  }

  async login(dto: LoginDto) {
    const validation = await this.usersService.validateCredentials(dto.email, dto.password);
    if (!validation.user) {
      throw new UnauthorizedException(
        validation.blockReason || 'Email hoặc mật khẩu không đúng',
      );
    }

    const user = validation.user;

    await this.messagingService.publish('auth.login', {
      userId: user.id,
      email: user.email,
      at: new Date().toISOString(),
    });

    return this.buildAuthResponse(user);
  }

  verifyToken(token: string) {
    return this.jwtService.verify(token, {
      secret: process.env.JWT_SECRET || 'dev-secret',
    });
  }

  private buildAuthResponse(user: SafeUser) {
    const roles = (user.roles || []).map((role) => role.name);
    const permissions = Array.from(
      new Set(
        (user.roles || [])
          .flatMap((role) => role.permissions || [])
          .map((permission) => permission.name),
      ),
    );

    const payload = {
      sub: user.id,
      email: user.email,
      username: user.username,
      roles,
      permissions,
    };
    const accessToken = this.jwtService.sign(payload);
    return {
      accessToken,
      user,
    };
  }
}
