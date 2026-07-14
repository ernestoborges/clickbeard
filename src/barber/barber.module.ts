import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Barber } from './barber.model';
import { BarberController } from './barber.controller';
import { BarberService } from './barber.service';
import { Specialty } from '../specialty/specialty.model';
import { BarberSpecialty } from '../specialty/barber-specialty.model';

@Module({
  imports: [SequelizeModule.forFeature([Barber, Specialty, BarberSpecialty])],
  controllers: [BarberController],
  providers: [BarberService],
})
export class BarberModule {}
