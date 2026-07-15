import { Controller, Get, Query } from '@nestjs/common';
import { UserService } from './user.service';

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
}
