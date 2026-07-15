import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import type { InferAttributes, InferCreationAttributes } from 'sequelize';
import { User } from '../user/user.model';
import { Role } from './role.model';

@Table({ tableName: 'users_roles', timestamps: false })
export class UserRole extends Model<
  InferAttributes<UserRole>,
  InferCreationAttributes<UserRole>
> {
  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false, primaryKey: true })
  declare userId: string;

  @ForeignKey(() => Role)
  @Column({ type: DataType.UUID, allowNull: false, primaryKey: true })
  declare roleId: string;
}
