import { DATA_SOURCE } from './provider.constants';
import dataSource from './orm.config';

export const databaseProviders = [
  {
    provide: DATA_SOURCE,
    useFactory: async () => {
      return dataSource.initialize();
    },
  },
];
