import { ApiProperty } from '@nestjs/swagger';
import { UserRto } from '@app/common/dto/user/user.rto';

export class LoginResponseRto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token',
  })
  accessToken: string;

  @ApiProperty({ type: UserRto })
  user: UserRto;
}