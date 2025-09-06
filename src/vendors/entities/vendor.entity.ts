import { User } from 'src/users/entities';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('vendors')
export class Vendor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.vendors)
  user: User;

  @Column({ type: 'varchar', length: 100 })
  business_name: string;

  @Column({ type: 'varchar' })
  business_address: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  business_email: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  business_phone_number: string;

  @Column({ type: 'varchar', length: 100 })
  country: string;

  @Column({ type: 'varchar', length: 100 })
  state: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
