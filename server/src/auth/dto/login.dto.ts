import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'O email fornecido não é válido' })
  declare email: string;

  @IsString()
  @IsNotEmpty()
  declare password: string;
}
