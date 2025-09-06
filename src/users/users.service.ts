import { Inject, Injectable, Logger } from '@nestjs/common';
import { USER_REPOSITORY, WALLET_REPOSITORY } from 'src/common/database';
import { Repository } from 'typeorm';
import { User, Wallet } from './entities';
import { Currency } from './enums';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);
  constructor(
    @Inject(USER_REPOSITORY) private userRepository: Repository<User>,
    @Inject(WALLET_REPOSITORY) private walletRepository: Repository<Wallet>,
  ) {}

  async getUserByEmail(email: string) {
    return await this.userRepository.findOne({ where: { email } });
  }

  async getUserByPhoneNumber(phone_number: string) {
    return await this.userRepository.findOne({ where: { phone_number } });
  }

  async createUser(userPayload: User) {
    const user = await this.userRepository.save(userPayload);
    this.createNewUserWallets(user)
      .then()
      .catch((err) => {
        this.logger.error('Error creating wallet', err);
      });
    return user;
  }

  async createNewUserWallets(user: User) {
    const walletsPayload: Wallet[] = [];

    Object.values(Currency).forEach((currency) => {
      const payload = new Wallet();
      payload.user = user;
      payload.currency = currency;

      walletsPayload.push(payload);
    });

    await this.walletRepository.save(walletsPayload);
  }

  async getUserByIdAndEmail(id: string, email: string) {
    return await this.userRepository.findOne({ where: { id, email } });
  }

  async getUser(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone_number: true,
        created_at: true,
        updated_at: true,
        wallets: true,
        vendors: true,
      },
      relations: { wallets: true, vendors: true },
    });

    return {
      status: 'success',
      message: 'user profile',
      data: {
        user,
      },
    };
  }

  async getUsers() {
    const user = await this.userRepository.find({
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone_number: true,
        created_at: true,
        updated_at: true,
        wallets: true,
        vendors: true,
      },
      relations: { wallets: true, vendors: true },
    });

    return {
      status: 'success',
      message: 'users fetched successfully',
      data: {
        user,
      },
    };
  }
}
