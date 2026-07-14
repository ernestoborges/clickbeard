import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Role } from './role.model';
import { CreateRoleDto } from './dto/create-role.dto';

@Injectable()
export class RoleService {
  constructor(@InjectModel(Role) private roleModel: typeof Role) {}

  async create(data: CreateRoleDto) {
    return this.roleModel.create(data);
  }

  async findAll() {
    return this.roleModel.findAll();
  }
}
