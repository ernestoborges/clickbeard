import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { BarberService } from './barber.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../role/role.guard';
import { Roles } from '../role/role.decorator';
import { CreateBarberDto } from './dto/create-barber.dto';
import { UpdateBarberDto } from './dto/update-barber.dto';
import { UpdateBarberSpecialtiesDto } from './dto/update-barber-specialties.dto';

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

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':barberId')
  update(@Param('barberId') barberId: string, @Body() data: UpdateBarberDto) {
    return this.barberService.update(barberId, data);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':barberId/specialties')
  updateSpecialties(
    @Param('barberId') barberId: string,
    @Body() data: UpdateBarberSpecialtiesDto,
  ) {
    return this.barberService.updateSpecialties(barberId, data.specialtyIds);
  }
}
