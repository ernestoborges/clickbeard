import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Barber } from './barber.model';
import { CreateBarberDto } from './dto/create-barber.dto';
import { UpdateBarberDto } from './dto/update-barber.dto';
import { Specialty } from '../specialty/specialty.model';
import { BarberSpecialty } from '../specialty/barber-specialty.model';

@Injectable()
export class BarberService {
  constructor(
    @InjectModel(Barber)
    private barberModel: typeof Barber,
    @InjectModel(Specialty)
    private specialtyModel: typeof Specialty,
    @InjectModel(BarberSpecialty)
    private barberSpecialtyModel: typeof BarberSpecialty,
  ) {}

  async create(data: CreateBarberDto) {
    return this.barberModel.create(data);
  }

  async findAll() {
    return this.barberModel.findAll({
      include: [
        {
          model: Specialty,
          attributes: ['id', 'name'],
          through: { attributes: [] },
        },
      ],
    });
  }

  private async resolveSpecialties(specialtyIds: string[]) {
    const uniqueSpecialtyIds = [...new Set(specialtyIds)];

    const specialties = await this.specialtyModel.findAll({
      where: { id: uniqueSpecialtyIds },
      attributes: ['id'],
    });

    const foundIds = new Set(specialties.map((specialty) => specialty.id));
    const missingIds = uniqueSpecialtyIds.filter((id) => !foundIds.has(id));

    if (missingIds.length > 0) {
      throw new BadRequestException({
        message: 'Uma ou mais especialidades não existem',
        missingSpecialtyIds: missingIds,
      });
    }

    return uniqueSpecialtyIds;
  }

  async update(barberId: string, data: UpdateBarberDto): Promise<Barber> {
    const barber = await this.barberModel.findByPk(barberId);
    if (!barber) {
      throw new NotFoundException('Barbeiro não encontrado');
    }

    await barber.update({
      name: data.name,
      age: data.age,
      hireDate: data.hireDate,
    });

    const specialtyIds = data.specialtyIds ?? [];
    const resolvedSpecialtyIds = await this.resolveSpecialties(specialtyIds);

    await this.barberSpecialtyModel.destroy({ where: { barberId } });

    if (resolvedSpecialtyIds.length > 0) {
      await this.barberSpecialtyModel.bulkCreate(
        resolvedSpecialtyIds.map((specialtyId) => ({
          barberId,
          specialtyId,
        })),
      );
    }

    const updatedBarber = await this.barberModel.findByPk(barberId, {
      include: [
        {
          model: Specialty,
          attributes: ['id', 'name'],
          through: { attributes: [] },
        },
      ],
    });

    if (!updatedBarber) {
      throw new NotFoundException('Barbeiro não encontrado');
    }

    return updatedBarber;
  }

  async updateSpecialties(barberId: string, specialtyIds: string[]) {
    const barber = await this.barberModel.findByPk(barberId);
    if (!barber) {
      throw new NotFoundException('Barbeiro não encontrado');
    }

    const uniqueSpecialtyIds = await this.resolveSpecialties(specialtyIds);

    await this.barberSpecialtyModel.destroy({ where: { barberId } });

    if (uniqueSpecialtyIds.length > 0) {
      await this.barberSpecialtyModel.bulkCreate(
        uniqueSpecialtyIds.map((specialtyId) => ({
          barberId,
          specialtyId,
        })),
      );
    }

    return {
      barberId,
      specialtyIds: uniqueSpecialtyIds,
    };
  }
}
