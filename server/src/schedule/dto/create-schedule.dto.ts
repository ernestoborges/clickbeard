import { IsISO8601, IsNotEmpty } from 'class-validator';

export class CreateScheduleDto {
  @IsNotEmpty()
  declare userId: string;

  @IsNotEmpty()
  declare barberId: string;

  @IsNotEmpty()
  declare specialtyId: string;

  @IsNotEmpty()
  @IsISO8601()
  declare date: string;
}
