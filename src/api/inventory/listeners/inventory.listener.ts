import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Country } from 'src/database/entities/country.entity';
import { InventoryService } from '../services/inventory.service';
import { ProductVariationCreatedEvent } from 'src/common/events';

@Injectable()
export class InventoryListener {
  constructor(
    private readonly inventoryService: InventoryService,
    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,
  ) {}

  @OnEvent('product-variation.created')
  async handleProductVariationCreated(event: ProductVariationCreatedEvent) {
    const countries = await this.countryRepository.find();

    for (const country of countries) {
      await this.inventoryService.create({
        productVariationId: event.productVariationId,
        countryCode: country.code,
        quantity: 0,
      });
    }
  }
}