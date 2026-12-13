import { Type } from 'class-transformer';
import {
  IsDate,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { ORDER_STEP_MAX, ORDER_STEP_MIN } from '../../../entities/order/types/order-step';

export class OrderObsItemDto {
  @Type(() => Number)
  @IsInt()
  @Min(ORDER_STEP_MIN)
  @Max(ORDER_STEP_MAX)
  readonly step!: number;

  @IsString()
  @IsNotEmpty()
  readonly text!: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  readonly createdAt?: Date;
}