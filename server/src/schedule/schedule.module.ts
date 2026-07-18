import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Schedule } from './schedule.model';
import { ScheduleService } from './schedule.service';
import { ScheduleController } from './schedule.controller';
import { User } from '../user/user.model';
import { Barber } from '../barber/barber.model';
import { Specialty } from '../specialty/specialty.model';

@Module({
  imports: [SequelizeModule.forFeature([Schedule, User, Barber, Specialty])],
  controllers: [ScheduleController],
  providers: [ScheduleService],
  exports: [SequelizeModule],
})
export class ScheduleModule {}
