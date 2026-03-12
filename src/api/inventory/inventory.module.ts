import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Inventory } from 'src/database/entities/inventory.entity';
import { Country } from 'src/database/entities/country.entity';
import { InventoryController } from './controller/inventory.controller';
import { InventoryService } from './services/inventory.service';
import { InventoryListener } from './listeners/inventory.listener';
import { UserModule } from '../user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Inventory, Country]), UserModule],
  controllers: [InventoryController],
  providers: [InventoryService, InventoryListener],
  exports: [InventoryService],
})
export class InventoryModule {}