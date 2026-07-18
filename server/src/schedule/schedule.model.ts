import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  NonAttribute,
} from 'sequelize';
import { Barber } from '../barber/barber.model';
import { User } from '../user/user.model';
import { Specialty } from '../specialty/specialty.model';

@Table({ tableName: 'schedules' })
export class Schedule extends Model<
  InferAttributes<Schedule>,
  InferCreationAttributes<Schedule>
> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: CreationOptional<string>;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false, primaryKey: true })
  declare userId: string;

  @ForeignKey(() => Barber)
  @Column({ type: DataType.UUID, allowNull: false, primaryKey: true })
  declare barberId: string;

  @ForeignKey(() => Specialty)
  @Column({ type: DataType.UUID, allowNull: false, primaryKey: true })
  declare specialtyId: string;

  @Column({ type: DataType.DATE, allowNull: false })
  declare date: Date;

  @BelongsTo(() => User)
  declare user?: NonAttribute<User>;

  @BelongsTo(() => Barber)
  declare barber?: NonAttribute<Barber>;

  @BelongsTo(() => Specialty)
  declare specialty?: NonAttribute<Specialty>;
}
