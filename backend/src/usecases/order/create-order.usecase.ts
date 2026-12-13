import { Inject, Injectable } from '@nestjs/common';
import { CreateOrderDto } from '../../controllers/order/dto/create-order.dto';
import { OrderEntity } from '../../entities/order';
import {
  IOrderRepository,
  ORDER_REPOSITORY,
} from '../../repositories/order/interfaces/i-order-repository';

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: IOrderRepository,
  ) {}

  async execute(dto: CreateOrderDto): Promise<OrderEntity> {
    const order = OrderEntity.fromCreateOrderDto(dto);
    return this.orderRepository.create(order);
  }
}