import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';
import {
  ORDER_STEP_MAX,
  ORDER_STEP_MIN,
} from '../../../entities/order/types/order-step';

export class UpdateOrderStepDto {
  @Type(() => Number)
  @IsInt()
  @Min(ORDER_STEP_MIN)
  @Max(ORDER_STEP_MAX)
  readonly step!: number;
}