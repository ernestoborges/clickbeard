import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UniqueConstraintError, Op } from 'sequelize';
import { Schedule } from './schedule.model';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { User } from '../user/user.model';
import { Barber } from '../barber/barber.model';
import type { ScheduleResponseDto } from './dto/schedule-response.dto';
import { Specialty } from '../specialty/specialty.model';

@Injectable()
export class ScheduleService {
  constructor(
    @InjectModel(Schedule)
    private readonly scheduleModel: typeof Schedule,
  ) {}

  async create(data: CreateScheduleDto) {
    try {
      if (isNaN(new Date(data.date).getTime())) {
        throw new ConflictException('Data inválida');
      }
      data.date = new Date(data.date);

      const user = await User.findByPk(data.userId);
      if (!user) {
        throw new NotFoundException('Usuário não encontrado');
      }

      const barber = await Barber.findOne({ where: { id: data.barberId } });
      if (!barber) {
        throw new NotFoundException('Barbeiro não encontrado');
      }

      const existingSchedule = await this.scheduleModel.findOne({
        where: {
          barberId: data.barberId,
          date: {
            [Op.gt]: new Date(data.date.getTime() - 30 * 60 * 1000),
            [Op.lt]: new Date(data.date.getTime() + 30 * 60 * 1000),
          },
        },
      });
      if (existingSchedule) {
        throw new ConflictException(
          'Já existe um agendamento com essa data e horário',
        );
      }

      return await this.scheduleModel.create(data);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          'Já existe um agendamento com essa data e horário',
        );
      }

      throw error;
    }
  }

  async findAll(date?: string): Promise<ScheduleResponseDto[]> {
    const where: Record<string, unknown> = {};
    if (date) {
      const startDate = new Date(`${date}T00:00:00.000Z`);
      const endDate = new Date(`${date}T23:59:59.999Z`);

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        throw new ConflictException('Data inválida');
      }

      where.date = {
        [Op.gte]: startDate,
        [Op.lte]: endDate,
      };
    }

    const schedules = await this.scheduleModel.findAll({
      where,
      include: [
        { model: User, attributes: ['name', 'email'], required: true },
        {
          model: Barber,
          attributes: ['name'],
          required: true,
          include: [{ model: Specialty, attributes: ['name'], required: true }],
        },
        { model: Specialty, attributes: ['name'], required: true },
      ],
    });

    return schedules.map((s) => ({
      id: s.id,
      date: s.date,
      user: {
        name: (s.user as User).name,
        email: (s.user as User).email,
      },
      barber: {
        name: (s.barber as Barber).name,
        specialties: ((s.barber as Barber).specialties as Specialty[]).map(
          (specialty) => ({
            name: specialty.name,
          }),
        ),
      },
      selectedSpecialty: (s.specialty as Specialty).name,
    }));
  }

  async findOne(id: string) {
    const schedule = await this.scheduleModel.findByPk(id);
    if (!schedule) {
      throw new NotFoundException('Agendamento não encontrado');
    }

    return schedule;
  }

  async findByUserId(userId: string): Promise<ScheduleResponseDto[]> {
    const schedules = await this.scheduleModel.findAll({
      where: { userId },
      include: [
        { model: User, attributes: ['name', 'email'], required: true },
        {
          model: Barber,
          attributes: ['name'],
          required: true,
          include: [{ model: Specialty, attributes: ['name'], required: true }],
        },
        { model: Specialty, attributes: ['name'], required: true },
      ],
    });

    return schedules.map((s) => ({
      id: s.id,
      date: s.date,
      user: {
        name: (s.user as User).name,
        email: (s.user as User).email,
      },
      barber: {
        name: (s.barber as Barber).name,
        specialties: ((s.barber as Barber).specialties as Specialty[]).map(
          (specialty) => ({
            name: specialty.name,
          }),
        ),
      },
      selectedSpecialty: (s.specialty as Specialty).name,
    }));
  }

  async findByBarberId(barberId: string) {
    return this.scheduleModel.findAll({ where: { barberId } });
  }

  async remove(id: string) {
    const schedule = await this.findOne(id);
    if (!schedule) {
      throw new NotFoundException('Agendamento não encontrado');
    }

    if (schedule.date < new Date()) {
      throw new ConflictException(
        'Não é possível deletar um agendamento no passado',
      );
    }

    const now = new Date();
    const twoHoursBefore = new Date(schedule.date);
    twoHoursBefore.setHours(twoHoursBefore.getHours() - 2);
    if (now > twoHoursBefore) {
      throw new ConflictException(
        'Não é possível deletar um agendamento com menos de 2 horas de antecedência',
      );
    }

    await schedule.destroy();

    return { deleted: true };
  }
}
