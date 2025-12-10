import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  RegisterUserDto,
  UserListRto,
  UserRto,
  LoginDto,
  LoginResponseRto,
} from '@app/common';
import { UsersService } from './users.service';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern({ cmd: 'auth.register' })
  async register(dto: RegisterUserDto): Promise<UserRto> {
    return this.usersService.register(dto);
  }

  @MessagePattern({ cmd: 'auth.list_users' })
  async findAll(): Promise<UserListRto> {
    return this.usersService.findAll();
  }

  @MessagePattern({ cmd: 'auth.login' })
  async login(dto: LoginDto): Promise<LoginResponseRto> {
    return this.usersService.login(dto);
  }
}