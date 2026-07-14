import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { BarberSpecialty } from './barber-specialty.model';
import { Specialty } from './specialty.model';
import { SpecialtyController } from './specialty.controller';
import { SpecialtyService } from './specialty.service';

@Module({
  imports: [SequelizeModule.forFeature([Specialty, BarberSpecialty])],
  controllers: [SpecialtyController],
  providers: [SpecialtyService],
  exports: [SequelizeModule],
})
export class SpecialtyModule {}
