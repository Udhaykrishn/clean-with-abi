import {
  IsEmail,
  IsStrongPassword,
  IsString,
  IsNotEmpty,
  IsAlpha,
} from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @IsStrongPassword({
    minLength: 6,
    minNumbers: 1,
    minSymbols: 1,
    minUppercase: 1,
  })
  password: string;

  @IsAlpha()
  username: string;
}
