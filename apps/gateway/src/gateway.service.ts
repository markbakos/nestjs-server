import { Injectable } from '@nestjs/common';

@Injectable()
export class GatewayService {
  healthCheck(): string {
    return 'Gateway is working';
  }
}
