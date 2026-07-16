import {
  Controller,
  Get,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
interface JwtPayload {
  id?: string;
  userId?: string;
  email: string;
  role?: string;
}

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  findAll(
    @Query('include') include?: string,
    @Query('exclude') exclude?: string,
  ) {
    return this.userService.findAll({ include, exclude });
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getProfile(
    @Req() req: Request & { user: JwtPayload },
    @Query('include') include?: string,
    @Query('exclude') exclude?: string,
  ) {
    const userId = req.user.userId ?? req.user.id;

    if (!userId || typeof userId !== 'string') {
      throw new UnauthorizedException('Usuário inválido no token');
    }

    return this.userService.findOne(userId, { include, exclude });
  }
}
