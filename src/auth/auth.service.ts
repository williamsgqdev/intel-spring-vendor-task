import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { LoginDto, SignUpDto } from './dto';
import { UsersService } from 'src/users/users.service';
import * as argon2 from 'argon2';
import { User } from 'src/users/entities';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { IAuthToken } from './interfaces';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async signup(signupDto: SignUpDto) {
    const { email, phone_number, password: plainPassword } = signupDto;

    const duplicateEmailCheck = await this.usersService.getUserByEmail(email);

    if (duplicateEmailCheck)
      throw new ConflictException('This email is already in use');

    const duplicatePhoneNumberCheck =
      await this.usersService.getUserByPhoneNumber(phone_number);
    if (duplicatePhoneNumberCheck)
      throw new ConflictException('This phone number is already in use');

    const password = await argon2.hash(plainPassword);

    const user = new User();
    user.first_name = signupDto.first_name;
    user.last_name = signupDto.last_name;
    user.email = email;
    user.phone_number = phone_number;
    user.password = password;
    await this.usersService.createUser(user);

    return {
      status: 'success',
      message: 'Registration successful, Kindly login ',
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.usersService.getUserByEmail(email);
    if (!user) throw new BadRequestException('Invalid login credentials');

    const passwordIsValid = await argon2.verify(user.password, password);

    if (!passwordIsValid)
      throw new BadRequestException('Invalid login credentials');

    const accessToken = await this.generateAccessToken({
      sub: user.id,
      email: user.email,
    });

    return {
      status: 'success',
      message: 'Login successful',
      data: {
        access_token: accessToken,
      },
    };
  }

  private async generateAccessToken(payload: IAuthToken) {
    const accessToken = await this.jwtService.signAsync(
      { sub: payload.sub, email: payload.email },
      {
        secret: this.configService.get<string>('AT_SECRET'),
        expiresIn: this.configService.get<number>('AT_EXPIRATION'),
      },
    );

    return accessToken;
  }

  public validateUserThroughToken(payload: IAuthToken) {
    return this.usersService.getUserByIdAndEmail(payload.sub, payload.email);
  }
}
