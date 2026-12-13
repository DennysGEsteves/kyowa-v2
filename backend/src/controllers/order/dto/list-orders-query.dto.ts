import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsMongoId,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { ORDER_STEP_MAX, ORDER_STEP_MIN } from '../../../entities/order/types/order-step';

export class ListOrdersPaginatedQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  sequentialId?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @IsOptional()
  @IsDateString()
  @MaxLength(10)
  createdAtFrom?: string;

  @IsOptional()
  @IsDateString()
  @MaxLength(10)
  createdAtTo?: string;

  @IsOptional()
  @IsMongoId()
  categoryId?: string;

  @IsOptional()
  @IsMongoId()
  clientId?: string;

  @IsOptional()
  @IsMongoId()
  storeId?: string;

  @IsOptional()
  @IsMongoId()
  sellerId?: string;

  @IsOptional()
  @IsMongoId()
  saleId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(ORDER_STEP_MIN)
  @Max(ORDER_STEP_MAX)
  step?: number;
}