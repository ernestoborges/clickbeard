import { Table, Column, Model, DataType } from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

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
}
