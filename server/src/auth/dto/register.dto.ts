import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^[A-Za-zÀ-ú](?:[A-Za-zÀ-ú ]*[A-Za-zÀ-ú])$/, {
    message:
      'O nome deve ter pelo menos 3 caracteres, não pode começar ou terminar com espaço e não pode conter números ou caracteres especiais',
  })
  declare name: string;

  @IsEmail({}, { message: 'O email fornecido não é válido' })
  declare email: string;

  @IsString()
  @IsNotEmpty()
  declare password: string;
}
