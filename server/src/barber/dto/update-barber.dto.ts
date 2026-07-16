import { Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsDate,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class UpdateBarberDto {
  @IsString()
  @IsNotEmpty()
  declare name: string;

  @Type(() => Number)
  @IsInt()
  @Min(18)
  declare age: number;

  @Type(() => Date)
  @IsDate()
  declare hireDate: Date;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsString({ each: true })
  declare specialtyIds?: string[];
}
