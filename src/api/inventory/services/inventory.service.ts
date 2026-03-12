import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Inventory } from 'src/database/entities/inventory.entity';
import { UpdateInventoryDto } from '../dto/inventory.dto';
import { InventoryUpdatedEvent } from 'src/common/events';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private readonly repository: Repository<Inventory>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(data: { productVariationId: number; countryCode: string; quantity: number }) {
    const inventory = this.repository.create(data);
    return this.repository.save(inventory);
  }

  async findByVariation(productVariationId: number) {
    return this.repository.find({
      where: { productVariationId },
      relations: ['country'],
    });
  }

  async update(id: number, data: UpdateInventoryDto) {
    const inventory = await this.repository.findOne({
      where: { id },
      relations: ['productVariation'],
    });
    if (!inventory) throw new NotFoundException('Inventory not found');

    inventory.quantity = data.quantity;
    const saved = await this.repository.save(inventory);

    const totalStock = await this.repository
      .createQueryBuilder('inv')
      .innerJoin('inv.productVariation', 'pv')
      .where('pv.productId = :productId', {
        productId: inventory.productVariation.productId,
      })
      .select('SUM(inv.quantity)', 'total')
      .getRawOne();

    const event = new InventoryUpdatedEvent();
    event.productId = inventory.productVariation.productId;
    event.totalProductStock = parseInt(totalStock.total) || 0;
    this.eventEmitter.emit('inventory.updated', event);

    return saved;
  }
}