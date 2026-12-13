import { Inject, Injectable } from '@nestjs/common';
import { ListOrdersPaginatedQueryDto } from '../../controllers/order/dto/list-orders-query.dto';
import { OrderEntity } from '../../entities/order';
import {
  IOrderRepository,
  ORDER_REPOSITORY,
} from '../../repositories/order/interfaces/i-order-repository';
import { PaginatedResult } from '../../shared/types/pagination';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

@Injectable()
export class ListOrdersPaginatedUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepository: IOrderRepository,
  ) {}

  async execute(
    query: ListOrdersPaginatedQueryDto,
  ): Promise<PaginatedResult<OrderEntity>> {
    const page = query.page ?? DEFAULT_PAGE;
    const limit = query.limit ?? DEFAULT_LIMIT;

    return this.orderRepository.findPaginated(
      {
        sequentialId: query.sequentialId,
        name: query.name,
        createdAtFrom: query.createdAtFrom,
        createdAtTo: query.createdAtTo,
        categoryId: query.categoryId,
        clientId: query.clientId,
        storeId: query.storeId,
        sellerId: query.sellerId,
        saleId: query.saleId,
        step: query.step,
      },
      { page, limit },
    );
  }
}