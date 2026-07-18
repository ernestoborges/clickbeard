export class ScheduleResponseDto {
  declare id: string;
  declare date: Date;
  declare user: { name: string; email: string };
  declare barber: {
    name: string;
    specialties: Array<{ name: string }>;
  };
  declare selectedSpecialty: string;
}
