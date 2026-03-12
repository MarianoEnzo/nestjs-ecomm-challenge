import { Body, Controller, Get, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { InventoryService } from '../services/inventory.service';
import { UpdateInventoryDto } from '../dto/inventory.dto';
import { FindOneParams } from 'src/common/helper/findOneParams.dto';
import { Auth } from 'src/api/auth/guards/auth.decorator';
import { RoleIds } from 'src/api/role/enum/role.enum';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get('variation/:productVariationId')
  async findByVariation(
    @Param('productVariationId', ParseIntPipe) productVariationId: number,
  ) {
    return this.inventoryService.findByVariation(productVariationId);
  }

  @Auth(RoleIds.Admin, RoleIds.Merchant)
  @Patch(':id')
  async update(
    @Param() params: FindOneParams,
    @Body() body: UpdateInventoryDto,
  ) {
    return this.inventoryService.update(params.id, body);
  }
}