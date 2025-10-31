import {
  IsEmail,
  IsStrongPassword,
  IsString,
  IsNotEmpty,
  IsAlpha,
  IsOptional,
} from 'class-validator';

export class UpdateUserDto {
  @IsEmail()
  @IsOptional()
  email: string;

  @IsNotEmpty()
  @IsString()
  @IsOptional()
  @IsStrongPassword({
    minLength: 6,
    minNumbers: 1,
    minSymbols: 1,
    minUppercase: 1,
  })
  password: string;

  @IsAlpha()
  @IsOptional()
  username: string;
}
