import { DataSource } from 'typeorm';
import { DATA_SOURCE, VENDOR_REPOSITORY } from 'src/common/database';
import { Vendor } from '../entities';

export const vendorProviders = [
  {
    provide: VENDOR_REPOSITORY,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Vendor),
    inject: [DATA_SOURCE],
  },
];
