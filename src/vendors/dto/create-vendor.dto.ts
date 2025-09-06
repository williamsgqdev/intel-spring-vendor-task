import { IsEmail, IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class CreateVendorDto {
  @IsNotEmpty()
  @IsString()
  business_name: string;

  @IsNotEmpty()
  @IsString()
  business_address: string;

  @IsNotEmpty()
  @IsEmail()
  business_email: string;

  @IsNotEmpty()
  @IsPhoneNumber()
  business_phone_number: string;

  @IsNotEmpty()
  @IsString()
  country: string;

  @IsNotEmpty()
  @IsString()
  state: string;
}
