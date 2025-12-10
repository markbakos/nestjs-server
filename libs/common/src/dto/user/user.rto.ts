import { ApiProperty } from '@nestjs/swagger';

export class UserRto {
  @ApiProperty({
    example: '6653fc9d4c50f929e7d2a5f1',
    description: 'Unique identifier of the user',
  })
  id: string;

  @ApiProperty({
    description: 'Unique email of the user',
    example: 'test@example.com',
  })
  email: string;

  @ApiProperty({
    description: 'Username of the user',
    example: 'test',
  })
  username: string;

  @ApiProperty({
    example: '2025-12-10T10:15:30.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2025-12-10T10:15:30.000Z',
  })
  updatedAt: Date;
}
