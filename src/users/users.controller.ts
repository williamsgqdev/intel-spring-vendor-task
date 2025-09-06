import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { CurrentUser } from 'src/common/decorators';
import { User } from './entities';
import { Public } from 'src/auth/decorators';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getUser(@CurrentUser() user: User) {
    return this.usersService.getUser(user.id);
  }

  @Public()
  @Get()
  getUsers() {
    return this.usersService.getUsers();
  }
}
