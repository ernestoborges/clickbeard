import { Controller, Post, Body, UseGuards, Get } from '@nestjs/common';
import { BarberService } from './barber.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../role/role.guard';
import { Roles } from '../role/role.decorator';
import { CreateBarberDto } from './dto/create-barber.dto';

@Controller('barbers')
export class BarberController {
  constructor(private readonly barberService: BarberService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  create(@Body() body: CreateBarberDto) {
    return this.barberService.create(body);
  }

  @Get()
  findAll() {
    return this.barberService.findAll();
  }
}
