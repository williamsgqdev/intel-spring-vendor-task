import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { CreateVendorDto } from './dto';
import { Vendor } from './entities';
import { Repository } from 'typeorm';
import { VENDOR_REPOSITORY } from 'src/common/database';
import { User } from 'src/users/entities';

@Injectable()
export class VendorsService {
  constructor(
    @Inject(VENDOR_REPOSITORY) private vendorRepository: Repository<Vendor>,
  ) {}

  async createVendor(user: User, createVendorDto: CreateVendorDto) {
    const { business_phone_number, business_email } = createVendorDto;

    const duplicateEmailCheck = await this.vendorRepository.findOne({
      where: { business_email },
    });

    if (duplicateEmailCheck)
      throw new ConflictException(
        'This email is already associated with a vendor',
      );

    const duplicatePhoneNumberCheck = await this.vendorRepository.findOne({
      where: { business_phone_number },
    });

    if (duplicatePhoneNumberCheck)
      throw new ConflictException(
        'This phone number is already associated with a vendor',
      );

    const vendorPayload = new Vendor();
    vendorPayload.user = user;
    vendorPayload.business_name = createVendorDto.business_name;
    vendorPayload.business_address = createVendorDto.business_address;
    vendorPayload.business_email = business_email;
    vendorPayload.business_phone_number = business_phone_number;
    vendorPayload.country = createVendorDto.country;
    vendorPayload.state = createVendorDto.state;

    const vendor = await this.vendorRepository.save(vendorPayload);
    const { user: _, ...vendorOnly } = vendor;
    return {
      status: 'success',
      message: 'vendor created',
      data: {
        vendor: vendorOnly,
      },
    };
  }
}
