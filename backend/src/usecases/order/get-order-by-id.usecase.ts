import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { OrderEntity } from '../../entities/order';
import {
  IOrderRepository,
  ORDER_REPOSITORY,
} from '../../repositories/order/interfaces/i-order-repository';

@Injectable()
export class GetOrderByIdUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: IOrderRepository,
  ) {}

  async execute(id: string): Promise<OrderEntity> {
    const order = await this.orderRepository.findById(id);

    if (!order?.id) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    return order;
  }
}