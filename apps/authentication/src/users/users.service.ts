import {
  Injectable,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';

import {
  RegisterUserDto,
  UserListRto,
  UserRto,
  LoginDto,
  LoginResponseRto,
} from '@app/common';
import { UserRepository } from './user.repository';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  private toRto(user: User & { _id: any; createdAt?: Date; updatedAt?: Date }): UserRto {
    return {
      id: user._id.toString(),
      email: user.email,
      username: user.username,
      createdAt: user['createdAt'] as Date,
      updatedAt: user['updatedAt'] as Date,
    };
  }

  async register(dto: RegisterUserDto): Promise<UserRto> {
    try {
      const existing = await this.userRepository.findByEmail(dto.email);
      
      if (existing) {
        throw new RpcException({
          statusCode: 409,
          message: 'User with this email already exists',
          error: 'Conflict',
        });
      }

      const existingUsername = await this.userRepository.findByUsername(dto.username);

      if (existingUsername) {
        throw new RpcException({
          statusCode: 409,
          message: 'User with this username already exists',
          error: 'Conflict',
        });
      }

      const passwordHash = await bcrypt.hash(dto.password, 10);

      const created = await this.userRepository.create({
        email: dto.email,
        username: dto.username,
        passwordHash,
      });

      return this.toRto(created as any);
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to register user',
        error: error.message || 'Internal Server Error',
      });
    }
  }

  async findAll(): Promise<UserListRto> {
    try {
      const users = await this.userRepository.findAll();
      const items = users.map((u) => this.toRto(u as any));

      return {
        items,
        total: items.length,
      };
    } catch (error) {
      throw new RpcException({
        statusCode: 500,
        message: 'Failed to fetch users',
        error: error.message || 'Internal Server Error',
      });
    }
  }
}
