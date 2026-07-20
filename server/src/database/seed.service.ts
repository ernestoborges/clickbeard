import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { User } from '../user/user.model';
import { Role } from '../role/role.model';
import { UserRole } from '../role/user-role.model';

@Injectable()
export class DatabaseSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(DatabaseSeedService.name);

  constructor(
    private readonly configService: ConfigService,
    @InjectModel(User)
    private readonly userModel: typeof User,
    @InjectModel(Role)
    private readonly roleModel: typeof Role,
    @InjectModel(UserRole)
    private readonly userRoleModel: typeof UserRole,
  ) {}

  private isEnabled(value?: string): boolean {
    return (value ?? 'false').toLowerCase() === 'true';
  }

  async onApplicationBootstrap(): Promise<void> {
    const shouldSeed = this.isEnabled(
      this.configService.get<string>('SEED_ADMIN_ON_START'),
    );

    if (!shouldSeed) {
      return;
    }

    const adminName =
      this.configService.get<string>('SEED_ADMIN_NAME') ?? 'Administrador';
    const adminEmail =
      this.configService.get<string>('SEED_ADMIN_EMAIL') ??
      'admin@clickbeard.local';
    const adminPassword =
      this.configService.get<string>('SEED_ADMIN_PASSWORD') ?? 'admin123';

    const [adminRole] = await this.roleModel.findOrCreate({
      where: { name: 'admin' },
      defaults: { name: 'admin' },
    });

    const existingAdmin = await this.userModel.findOne({
      where: { email: adminEmail },
    });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      const adminUser = await this.userModel.create({
        name: adminName,
        email: adminEmail,
        password: hashedPassword,
      });

      await this.userRoleModel.findOrCreate({
        where: { userId: adminUser.id, roleId: adminRole.id },
        defaults: { userId: adminUser.id, roleId: adminRole.id },
      });

      this.logger.log(`Usuario admin seed criado: ${adminEmail}`);
      return;
    }

    await this.userRoleModel.findOrCreate({
      where: { userId: existingAdmin.id, roleId: adminRole.id },
      defaults: { userId: existingAdmin.id, roleId: adminRole.id },
    });

    this.logger.log(`Usuario admin seed ja existente: ${adminEmail}`);
  }
}
