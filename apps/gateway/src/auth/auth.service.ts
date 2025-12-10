import { Injectable } from '@nestjs/common';
import {
  RegisterUserDto,
  UserListRto,
  UserRto,
  LoginDto,
  LoginResponseRto,
} from '@app/common';
import { NetworkingService } from '@app/core';

@Injectable()
export class AuthService {
  constructor(private readonly networking: NetworkingService) {}

  async register(dto: RegisterUserDto): Promise<UserRto> {
    return this.networking.sendAndWait<UserRto, RegisterUserDto>(
      'auth.register',
      dto,
    );
  }

  async getAllUsers(): Promise<UserListRto> {
    return this.networking.sendAndWait<UserListRto, Record<string, never>>(
      'auth.list_users',
      {},
    );
  }

  async login(dto: LoginDto): Promise<LoginResponseRto> {
    return this.networking.sendAndWait<LoginResponseRto, LoginDto>(
      'auth.login',
      dto,
    );
  }
}
