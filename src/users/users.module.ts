import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/common/database';
import { userProviders, walletProviders } from './repositories';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  imports: [DatabaseModule],
  providers: [...userProviders, ...walletProviders, UsersService],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
