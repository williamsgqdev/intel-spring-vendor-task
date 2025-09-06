import {
  IsAlpha,
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  IsStrongPassword,
} from 'class-validator';

export class SignUpDto {
  @IsNotEmpty()
  @IsAlpha()
  first_name: string;

  @IsNotEmpty()
  @IsAlpha()
  last_name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsPhoneNumber()
  phone_number: string;

  @IsStrongPassword(
    {},
    {
      message:
        'Password must be at least 8 characters long and must contain, An uppercase letter , a smaller case letter , a number and a symbol',
    },
  )
  @IsNotEmpty()
  password: string;
}
