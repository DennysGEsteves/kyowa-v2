import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AppendOrderObservationDto } from '../../controllers/order/dto/append-order-observation.dto';
import { OrderEntity } from '../../entities/order';
import { clampOrderStep } from '../../entities/order/types/order-step';
import { UpdateOrderUseCase } from './update-order.usecase';
import {
  IOrderRepository,
  ORDER_REPOSITORY,
} from '../../repositories/order/interfaces/i-order-repository';

@Injectable()
export class AppendOrderObservationUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: IOrderRepository,
    private readonly updateOrderUseCase: UpdateOrderUseCase,
  ) {}

  async execute(
    id: string,
    dto: AppendOrderObservationDto,
  ): Promise<OrderEntity> {
    const current = await this.orderRepository.findById(id);

    if (!current?.id) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    const step = clampOrderStep(dto.step ?? current.step);
    const text = dto.text.trim();

    if (!text) {
      throw new BadRequestException('Informe o texto da observação.');
    }

    return this.updateOrderUseCase.execute(id, {
      appendObs: [
        {
          step,
          text,
          createdAt: new Date(),
        },
      ],
    });
  }
}