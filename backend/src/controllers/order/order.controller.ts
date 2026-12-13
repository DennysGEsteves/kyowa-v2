import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { OrderEntity } from '../../entities/order';
import { PaginatedResult } from '../../shared/types/pagination';
import { CreateOrderUseCase } from '../../usecases/order/create-order.usecase';
import { DeleteOrderUseCase } from '../../usecases/order/delete-order.usecase';
import { GetOrderByIdUseCase } from '../../usecases/order/get-order-by-id.usecase';
import { ListOrdersPaginatedUseCase } from '../../usecases/order/list-orders-paginated.usecase';
import { AppendOrderObservationUseCase } from '../../usecases/order/append-order-observation.usecase';
import { UpdateOrderStepUseCase } from '../../usecases/order/update-order-step.usecase';
import { UpdateOrderUseCase } from '../../usecases/order/update-order.usecase';
import { AppendOrderObservationDto } from './dto/append-order-observation.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { ListOrdersPaginatedQueryDto } from './dto/list-orders-query.dto';
import { UpdateOrderStepDto } from './dto/update-order-step.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Controller('orders')
export class OrderController {
  constructor(
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly getOrderByIdUseCase: GetOrderByIdUseCase,
    private readonly listOrdersPaginatedUseCase: ListOrdersPaginatedUseCase,
    private readonly updateOrderUseCase: UpdateOrderUseCase,
    private readonly appendOrderObservationUseCase: AppendOrderObservationUseCase,
    private readonly updateOrderStepUseCase: UpdateOrderStepUseCase,
    private readonly deleteOrderUseCase: DeleteOrderUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateOrderDto): Promise<OrderEntity> {
    return this.createOrderUseCase.execute(dto);
  }

  @Get()
  findPaginated(
    @Query() query: ListOrdersPaginatedQueryDto,
  ): Promise<PaginatedResult<OrderEntity>> {
    return this.listOrdersPaginatedUseCase.execute(query);
  }

  @Get(':id')
  findById(@Param('id') id: string): Promise<OrderEntity> {
    return this.getOrderByIdUseCase.execute(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateOrderDto,
  ): Promise<OrderEntity> {
    return this.updateOrderUseCase.execute(id, dto);
  }

  @Patch(':id/step')
  updateStep(
    @Param('id') id: string,
    @Body() dto: UpdateOrderStepDto,
  ): Promise<OrderEntity> {
    return this.updateOrderStepUseCase.execute(id, dto);
  }

  @Post(':id/observations')
  appendObservation(
    @Param('id') id: string,
    @Body() dto: AppendOrderObservationDto,
  ): Promise<OrderEntity> {
    return this.appendOrderObservationUseCase.execute(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.deleteOrderUseCase.execute(id);
  }
}