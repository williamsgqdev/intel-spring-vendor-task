import { Body, Controller, Post } from '@nestjs/common';
import { VendorsService } from './vendors.service';
import { CurrentUser } from 'src/common/decorators';
import { User } from 'src/users/entities';
import { CreateVendorDto } from './dto';

@Controller('vendors')
export class VendorsController {
  constructor(private readonly vendorService: VendorsService) {}

  @Post()
  createVendor(
    @CurrentUser() user: User,
    @Body() creatVendorDto: CreateVendorDto,
  ) {
    return this.vendorService.createVendor(user, creatVendorDto);
  }
}
