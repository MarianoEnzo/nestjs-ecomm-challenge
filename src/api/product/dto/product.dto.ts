import { Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { variationTypesKeys } from 'src/database/entities/product.entity';

export class CreateProductVariationDto {
  @IsString()
  @IsNotEmpty()
  sizeCode: string;

  @IsString()
  @IsNotEmpty()
  colorName: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  imageUrls?: string[];
}

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsNumber()
  @IsNotEmpty()
  categoryId: number;

  @IsString()
  @IsIn(variationTypesKeys)
  variationType: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  about?: string[];

  @IsOptional()
  details?: Record<string, any>;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateProductVariationDto)
  variations: CreateProductVariationDto[];
}

export class ProductDetailsDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsIn(variationTypesKeys)
  variationType: string;

  @IsOptional()
  details?: Record<string, any>;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  about?: string[];

  @IsString()
  @IsOptional()
  description?: string;
}