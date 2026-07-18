import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../role/role.decorator';
import { RolesGuard } from '../role/role.guard';
import { ScheduleService } from './schedule.service';

@Controller('schedules')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ScheduleController {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Roles('admin')
  @Get()
  findAllSchedules(@Query('date') date: string) {
    return this.scheduleService.findAll(date);
  }

  @Get('availability')
  findAvailability(
    @Query('barberId') barberId: string,
    @Query('date') date: string,
  ) {
    return this.scheduleService.findAvailability(barberId, date);
  }

  @Get(':id')
  findMySchedules(@Param('id') id: string) {
    return this.scheduleService.findByUserId(id);
  }

  @Post()
  create(@Body() data: CreateScheduleDto) {
    return this.scheduleService.create(data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.scheduleService.remove(id);
  }
}
