import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';

import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.NODE_ENV === 'production' ? '.env.gateway' : ['.env.gateway', '.env'],
      ignoreEnvFile: false,
    }),
    CacheModule.register(),
    AuthModule,
  ],
})
export class GatewayModule {}
