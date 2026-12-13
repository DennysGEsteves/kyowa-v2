import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UpdateOrderDto } from '../../controllers/order/dto/update-order.dto';
import { OrderEntity } from '../../entities/order';
import {
  IOrderRepository,
  ORDER_REPOSITORY,
} from '../../repositories/order/interfaces/i-order-repository';
import { buildOrderUpdateHistoryEntries } from './build-order-update-history';

function ordersAreEqual(previous: OrderEntity, next: OrderEntity): boolean {
  return (
    previous.name === next.name &&
    previous.nameFilter === next.nameFilter &&
    JSON.stringify(previous.application) ===
      JSON.stringify(next.application) &&
    previous.categoryId === next.categoryId &&
    previous.clientId === next.clientId &&
    previous.storeId === next.storeId &&
    previous.sellerId === next.sellerId &&
    previous.saleId === next.saleId &&
    previous.step === next.step &&
    previous.totalService === next.totalService &&
    previous.totalProduct === next.totalProduct &&
    JSON.stringify(previous.obs) === JSON.stringify(next.obs)
  );
}

@Injectable()
export class UpdateOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: IOrderRepository,
  ) {}

  async execute(id: string, dto: UpdateOrderDto): Promise<OrderEntity> {
    const current = await this.orderRepository.findById(id);

    if (!current?.id) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    const updatedEntity = OrderEntity.fromUpdateOrderDto(current, dto);
    const appendObs =
      dto.appendObs?.length && updatedEntity.obs.length > current.obs.length
        ? updatedEntity.obs.slice(current.obs.length)
        : [];

    if (ordersAreEqual(current, updatedEntity)) {
      return current;
    }

    const historyEntries = buildOrderUpdateHistoryEntries(
      current,
      updatedEntity,
      appendObs,
    );

    if (historyEntries.length === 0) {
      return current;
    }

    const updated = await this.orderRepository.update(
      id,
      updatedEntity,
      historyEntries,
      appendObs,
    );

    if (!updated) {
      throw new BadRequestException('Não foi possível atualizar o pedido.');
    }

    return updated;
  }
}