import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  ORDER_STEP_MAX,
  ORDER_STEP_MIN,
} from '../../../entities/order/types/order-step';

export class AppendOrderObservationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(4000)
  readonly text!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(ORDER_STEP_MIN)
  @Max(ORDER_STEP_MAX)
  readonly step?: number;
}