import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthenticationService {
  healthCheck(): string {
    return 'Authentication is working';
  }
}
