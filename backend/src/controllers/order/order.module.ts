import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ORDER_REPOSITORY } from '../../repositories/order/interfaces/i-order-repository';
import { OrderRepository } from '../../repositories/order/order.repository';
import { Order, OrderSchema } from '../../repositories/order/schemas/order.schema';
import { CreateOrderUseCase } from '../../usecases/order/create-order.usecase';
import { DeleteOrderUseCase } from '../../usecases/order/delete-order.usecase';
import { GetOrderByIdUseCase } from '../../usecases/order/get-order-by-id.usecase';
import { ListOrdersPaginatedUseCase } from '../../usecases/order/list-orders-paginated.usecase';
import { AppendOrderObservationUseCase } from '../../usecases/order/append-order-observation.usecase';
import { UpdateOrderStepUseCase } from '../../usecases/order/update-order-step.usecase';
import { UpdateOrderUseCase } from '../../usecases/order/update-order.usecase';
import { OrderController } from './order.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
  ],
  controllers: [OrderController],
  providers: [
    {
      provide: ORDER_REPOSITORY,
      useClass: OrderRepository,
    },
    CreateOrderUseCase,
    GetOrderByIdUseCase,
    ListOrdersPaginatedUseCase,
    UpdateOrderUseCase,
    AppendOrderObservationUseCase,
    UpdateOrderStepUseCase,
    DeleteOrderUseCase,
  ],
  exports: [ORDER_REPOSITORY],
})
export class OrderModule {}