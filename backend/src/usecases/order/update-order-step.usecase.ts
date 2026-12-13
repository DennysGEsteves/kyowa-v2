import {
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UpdateOrderStepDto } from '../../controllers/order/dto/update-order-step.dto';
import { OrderEntity } from '../../entities/order';
import { clampOrderStep } from '../../entities/order/types/order-step';
import { UpdateOrderUseCase } from './update-order.usecase';
import {
  IOrderRepository,
  ORDER_REPOSITORY,
} from '../../repositories/order/interfaces/i-order-repository';

@Injectable()
export class UpdateOrderStepUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: IOrderRepository,
    private readonly updateOrderUseCase: UpdateOrderUseCase,
  ) {}

  async execute(id: string, dto: UpdateOrderStepDto): Promise<OrderEntity> {
    const current = await this.orderRepository.findById(id);

    if (!current?.id) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    const step = clampOrderStep(dto.step);

    if (step === current.step) {
      return current;
    }

    return this.updateOrderUseCase.execute(id, { step });
  }
}