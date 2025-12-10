import {
  Body,
  Controller,
  Get,
  Post,
  UseInterceptors,
  Inject,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import {
  RegisterUserDto,
  UserListRto,
  UserRto,
  LoginDto,
  LoginResponseRto,
} from '@app/common';
import { CacheInterceptor, CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { AuthService } from './auth.service';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiBody({ type: RegisterUserDto })
  @ApiResponse({ status: 201, type: UserRto })
  async register(@Body() dto: RegisterUserDto): Promise<UserRto> {
    const result = await this.authService.register(dto);
    
    await this.cacheManager.del('/auth/users');
    
    return result;
  }

  @Get('users')
  @UseInterceptors(CacheInterceptor)
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, type: UserListRto })
  async findAll(): Promise<UserListRto> {
    return this.authService.getAllUsers();
  }

  @Post('login')
  @ApiOperation({ summary: 'Login and receive JWT' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, type: LoginResponseRto })
  async login(@Body() dto: LoginDto): Promise<LoginResponseRto> {
    return this.authService.login(dto);
  }
}
