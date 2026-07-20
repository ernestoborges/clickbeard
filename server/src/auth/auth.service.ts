import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { UniqueConstraintError } from 'sequelize';
import { User } from '../user/user.model';
import { RegisterDto } from './dto/register.dto';
import { Role } from '../role/role.model';
import { UserRole } from '../role/user-role.model';

type UserResponse = {
  id: string;
  name: string;
  email: string;
  roles: string[];
};

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
    @InjectModel(Role)
    private readonly roleModel: typeof Role,
    @InjectModel(UserRole)
    private readonly userRoleModel: typeof UserRole,
    private readonly jwtService: JwtService,
  ) {}

  private toUserResponse(user: User): UserResponse {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      roles: (user.roles || []).map((role) => role.name),
    };
  }

  async register(data: RegisterDto): Promise<UserResponse> {
    const existingUser = await this.userModel.findOne({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictException('Já existe um usuário com esse e-mail');
    }

    try {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await this.userModel.create({
        name: data.name,
        email: data.email,
        password: hashedPassword,
      });

      const [userRole] = await this.roleModel.findOrCreate({
        where: { name: 'user' },
        defaults: { name: 'user' },
      });

      await this.userRoleModel.findOrCreate({
        where: {
          userId: user.id,
          roleId: userRole.id,
        },
        defaults: {
          userId: user.id,
          roleId: userRole.id,
        },
      });

      const userWithRoles = await this.userModel.findByPk(user.id, {
        include: [
          { model: Role, attributes: ['name'], through: { attributes: [] } },
        ],
      });

      if (!userWithRoles) {
        throw new ConflictException(
          'Não foi possível carregar o usuário criado',
        );
      }

      return this.toUserResponse(userWithRoles);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException('Já existe um usuário com esse e-mail');
      }

      throw error;
    }
  }

  async login(email: string, password: string) {
    if (!email || !password) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const user = await this.userModel.findOne({
      where: { email },
      include: [
        { model: Role, attributes: ['name'], through: { attributes: [] } },
      ],
    });

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const roles = (user.roles || []).map((role) => role.name);
    const payload = { sub: user.id, email: user.email, roles };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
