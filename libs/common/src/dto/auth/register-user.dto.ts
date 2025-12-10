import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsEmail, IsString, MinLength, MaxLength } from "class-validator";

export class RegisterUserDto {
  @ApiProperty({
    description: "Unique email of the user",
    example: "test@example.com",
  })
  @IsEmail()
  @Transform(({ value }) => value?.trim().toLowerCase())
  email: string;

  @ApiProperty({
    description: "Username of the user",
    example: "test",
  })
  @IsString()
  @MinLength(3)
  @MaxLength(16)
  username: string;

  @ApiProperty({
    description: "Password of the user",
    example: "Password123@",
  })
  @IsString()
  @MinLength(8)
  @MaxLength(32)
  password: string;
}