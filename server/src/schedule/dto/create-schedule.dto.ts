import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty } from 'class-validator';

export class CreateScheduleDto {
  @IsNotEmpty()
  declare userId: string;

  @IsNotEmpty()
  declare barberId: string;

  @IsNotEmpty()
  declare specialtyId: string;

  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  declare date: Date;
}
