import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import type { InferAttributes, InferCreationAttributes } from 'sequelize';
import { Barber } from '../barber/barber.model';
import { Specialty } from './specialty.model';

@Table({ tableName: 'barbers_specialties', timestamps: false })
export class BarberSpecialty extends Model<
  InferAttributes<BarberSpecialty>,
  InferCreationAttributes<BarberSpecialty>
> {
  @ForeignKey(() => Barber)
  @Column({ type: DataType.UUID, allowNull: false, primaryKey: true })
  declare barberId: string;

  @ForeignKey(() => Specialty)
  @Column({ type: DataType.UUID, allowNull: false, primaryKey: true })
  declare specialtyId: string;
}
