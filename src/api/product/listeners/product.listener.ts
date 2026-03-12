import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';
import { InventoryUpdatedEvent } from 'src/common/events';
import { Product } from 'src/database/entities/product.entity';

@Injectable()
export class ProductListener {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {}

  @OnEvent('inventory.updated')
  async handleInventoryUpdated(event: InventoryUpdatedEvent) {
    if (event.totalProductStock > 0) return;

    await this.entityManager
      .createQueryBuilder()
      .update(Product)
      .set({ isActive: false })
      .where('id = :id', { id: event.productId })
      .execute();
  }
}