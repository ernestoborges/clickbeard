import { Type } from 'class-transformer';
import { IsDate, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateBarberDto {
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
}
