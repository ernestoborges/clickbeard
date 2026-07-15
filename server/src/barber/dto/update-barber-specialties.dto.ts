import { ArrayUnique, IsArray, IsUUID } from 'class-validator';

export class UpdateBarberSpecialtiesDto {
  @IsArray()
  @ArrayUnique()
  @IsUUID('4', { each: true })
  declare specialtyIds: string[];
}
