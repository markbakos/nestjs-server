import { ApiProperty } from '@nestjs/swagger';
import { UserRto } from '@app/common/dto/user/user.rto';

export class UserListRto {
  @ApiProperty({ type: [UserRto] })
  items: UserRto[];

  @ApiProperty({
    example: 1,
    description: 'Total number of users',
  })
  total: number;
}
