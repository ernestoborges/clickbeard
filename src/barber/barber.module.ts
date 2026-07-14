import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Barber } from './barber.model';
import { BarberController } from './barber.controller';
import { BarberService } from './barber.service';

@Module({
  imports: [SequelizeModule.forFeature([Barber])],
  controllers: [BarberController],
  providers: [BarberService],
})
export class BarberModule {}
