import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable()
export class NetworkingService {
  constructor(
    @Inject('AUTH_CLIENT')
    private readonly authClient: ClientProxy,
  ) {}

  send<TResponse = any, TPayload = any>(
    pattern: string,
    payload: TPayload,
  ): Observable<TResponse> {
    return this.authClient.send<TResponse, TPayload>({ cmd: pattern }, payload);
  }

  async sendAndWait<TResponse = any, TPayload = any>(
    pattern: string,
    payload: TPayload,
  ): Promise<TResponse> {
    return firstValueFrom(
      this.authClient.send<TResponse, TPayload>({ cmd: pattern }, payload),
    );
  }
}
