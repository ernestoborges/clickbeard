import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Barber } from './barber.model';
import { CreateBarberDto } from './dto/create-barber.dto';

@Injectable()
export class BarberService {
  constructor(@InjectModel(Barber) private barberModel: typeof Barber) {}

  async create(data: CreateBarberDto) {
    return this.barberModel.create(data);
  }

  async findAll() {
    return this.barberModel.findAll();
  }
}
