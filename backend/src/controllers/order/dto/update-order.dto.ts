import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { ORDER_STEP_MAX, ORDER_STEP_MIN } from '../../../entities/order/types/order-step';
import { OrderObsItemDto } from './order-obs-item.dto';

export class UpdateOrderDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  readonly name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  readonly nameFilter?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  readonly application?: string[];

  @IsOptional()
  @IsMongoId()
  readonly categoryId?: string;

  @IsOptional()
  @IsMongoId()
  readonly clientId?: string;

  @IsOptional()
  @IsMongoId()
  readonly storeId?: string;

  @IsOptional()
  @IsMongoId()
  readonly sellerId?: string;

  @IsOptional()
  @IsMongoId()
  readonly saleId?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(ORDER_STEP_MIN)
  @Max(ORDER_STEP_MAX)
  readonly step?: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  readonly totalService?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  readonly totalProduct?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderObsItemDto)
  readonly obs?: OrderObsItemDto[];

  /** Inclui observações sem substituir as já gravadas (várias por etapa). */
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderObsItemDto)
  readonly appendObs?: OrderObsItemDto[];
}