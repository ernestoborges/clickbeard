import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UniqueConstraintError } from 'sequelize';
import { CreateSpecialtyDto } from './dto/create-specialty.dto';
import { UpdateSpecialtyDto } from './dto/update-specialty.dto';
import { Specialty } from './specialty.model';

@Injectable()
export class SpecialtyService {
  constructor(
    @InjectModel(Specialty)
    private readonly specialtyModel: typeof Specialty,
  ) {}

  async create(data: CreateSpecialtyDto) {
    try {
      return await this.specialtyModel.create(data);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          'Já existe uma especialidade com esse nome',
        );
      }

      throw error;
    }
  }

  async findAll() {
    return this.specialtyModel.findAll();
  }

  async update(id: string, data: UpdateSpecialtyDto) {
    const specialty = await this.specialtyModel.findByPk(id);
    if (!specialty) {
      throw new NotFoundException('Especialidade não encontrada');
    }

    try {
      return await specialty.update(data);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          'Já existe uma especialidade com esse nome',
        );
      }

      throw error;
    }
  }

  async remove(id: string) {
    const specialty = await this.specialtyModel.findByPk(id);
    if (!specialty) {
      throw new NotFoundException('Especialidade não encontrada');
    }

    await specialty.destroy();

    return { deleted: true };
  }
}
