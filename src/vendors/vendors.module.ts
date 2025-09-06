import { Module } from '@nestjs/common';
import { VendorsService } from './vendors.service';
import { VendorsController } from './vendors.controller';
import { vendorProviders } from './repositories';
import { DatabaseModule } from 'src/common/database';

@Module({
  imports: [DatabaseModule],
  providers: [...vendorProviders, VendorsService],
  controllers: [VendorsController],
})
export class VendorsModule {}
