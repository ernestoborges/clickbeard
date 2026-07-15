import {
  BelongsToMany,
  Column,
  DataType,
  Model,
  Table,
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  NonAttribute,
} from 'sequelize';
import { BarberSpecialty } from '../specialty/barber-specialty.model';
import { Specialty } from '../specialty/specialty.model';

@Table({ tableName: 'barbers' })
export class Barber extends Model<
  InferAttributes<Barber>,
  InferCreationAttributes<Barber>
> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: CreationOptional<string>;

  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare age: number;

  @Column({ type: DataType.DATE, allowNull: false })
  declare hireDate: Date;

  @BelongsToMany(() => Specialty, () => BarberSpecialty)
  declare specialties?: NonAttribute<Specialty[]>;
}
