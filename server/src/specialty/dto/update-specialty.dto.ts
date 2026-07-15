import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateSpecialtyDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  declare name?: string;
}
