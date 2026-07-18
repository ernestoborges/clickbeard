import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';
import { Role } from '../role/role.model';
import { UserResponseDto } from './dto/user-response.dto';

type UserField = 'id' | 'name' | 'email' | 'roles';

type FindAllOptions = {
  include?: string;
  exclude?: string;
};

type UserListItem = Partial<UserResponseDto>;

const DEFAULT_FIELDS: UserField[] = ['name', 'email'];
const ALLOWED_FIELDS: UserField[] = ['id', 'name', 'email', 'roles'];

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  private parseFields(input?: string): Set<UserField> {
    if (!input) {
      return new Set<UserField>();
    }

    const fields = input
      .split(',')
      .map((field) => field.trim().toLowerCase())
      .filter((field): field is UserField =>
        ALLOWED_FIELDS.includes(field as UserField),
      );

    return new Set<UserField>(fields);
  }

  private resolveFields(options?: FindAllOptions): Set<UserField> {
    const includeFields = this.parseFields(options?.include);
    const excludeFields = this.parseFields(options?.exclude);
    const resolved = new Set<UserField>(DEFAULT_FIELDS);

    includeFields.forEach((field) => resolved.add(field));
    excludeFields.forEach((field) => resolved.delete(field));

    return resolved;
  }

  private toUserListItem(user: User, fields: Set<UserField>): UserListItem {
    const response: UserListItem = {};

    if (fields.has('id')) {
      response.id = user.id;
    }

    if (fields.has('name')) {
      response.name = user.name;
    }

    if (fields.has('email')) {
      response.email = user.email;
    }

    if (fields.has('roles')) {
      response.roles = (user.roles || []).map((role) => role.name);
    }

    return response;
  }

  private toUserResponse(user: User, includeRoles = false): UserResponseDto {
    const response: UserResponseDto = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    if (includeRoles) {
      response.roles = (user.roles || []).map((role) => role.name);
    }

    return response;
  }

  async findAll(options?: FindAllOptions): Promise<UserListItem[]> {
    const fields = this.resolveFields(options);
    const includeRoles = fields.has('roles');

    const users = await this.userModel.findAll({
      include: includeRoles
        ? [{ model: Role, attributes: ['name'], through: { attributes: [] } }]
        : [],
    });

    return users.map((user) => this.toUserListItem(user, fields));
  }

  async findOne(id: string, options?: FindAllOptions): Promise<UserListItem> {
    const fields = this.resolveFields(options);
    const includeRoles = fields.has('roles');

    const user = await this.userModel.findByPk(id, {
      include: includeRoles
        ? [{ model: Role, attributes: ['name'], through: { attributes: [] } }]
        : [],
    });

    if (!user) {
      throw new UnauthorizedException('Usuário não encontrado');
    }

    return this.toUserListItem(user, fields);
  }

  async findByEmail(email: string, includeRoles = false): Promise<User | null> {
    return this.userModel.findOne({
      where: { email },
      include: includeRoles
        ? [{ model: Role, attributes: ['name'], through: { attributes: [] } }]
        : [],
    });
  }

  async findByEmailPublic(
    email: string,
    includeRoles = false,
  ): Promise<UserResponseDto | null> {
    const user = await this.findByEmail(email, includeRoles);
    if (!user) {
      return null;
    }

    return this.toUserResponse(user, includeRoles);
  }
}
