export class ProductVariationCreatedEvent {
  productVariationId: number;
  productId: number;
}

export class InventoryUpdatedEvent {
  productId: number;
  totalProductStock: number;
}