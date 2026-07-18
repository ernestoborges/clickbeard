import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { BarberModule } from './barber/barber.module';
import { RolesModule } from './role/role.module';
import { SpecialtyModule } from './specialty/specialty.module';
import { ScheduleModule } from './schedule/schedule.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    UserModule,
    AuthModule,
    BarberModule,
    RolesModule,
    SpecialtyModule,
    ScheduleModule,
  ],
})
export class AppModule {}
