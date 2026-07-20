import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '../user/user.model';
import { Role } from '../role/role.model';
import { UserRole } from '../role/user-role.model';
import { Barber } from '../barber/barber.model';
import { Specialty } from '../specialty/specialty.model';
import { BarberSpecialty } from '../specialty/barber-specialty.model';
import { DatabaseSeedService } from './seed.service';

@Module({
  imports: [
    ConfigModule,
    SequelizeModule.forFeature([User, Role, UserRole]),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        dialect: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<string>('DB_PORT') || 5432),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASS'),
        database: configService.get<string>('DB_NAME'),
        autoLoadModels: true,
        synchronize: true,
        models: [User, Role, UserRole, Barber, Specialty, BarberSpecialty],
      }),
    }),
  ],
  providers: [DatabaseSeedService],
})
export class DatabaseModule {}
