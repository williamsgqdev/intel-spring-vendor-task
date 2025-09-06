import { DataSource } from 'typeorm';
import { Wallet } from '../entities';
import { DATA_SOURCE, WALLET_REPOSITORY } from 'src/common/database';

export const walletProviders = [
  {
    provide: WALLET_REPOSITORY,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Wallet),
    inject: [DATA_SOURCE],
  },
];
