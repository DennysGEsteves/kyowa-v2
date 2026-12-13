import { CreateOrderDto } from '../../controllers/order/dto/create-order.dto';
import { UpdateOrderDto } from '../../controllers/order/dto/update-order.dto';
import { OrderDocument } from '../../repositories/order/schemas/order.schema';
import { resolveNameFilter } from '../../shared/util/string/name-filter';
import { OrderHistoryAction } from './types/order-history-action';
import { ORDER_INITIAL_STEP } from './types/order-step';
import type { OrderHistoryItem } from './types/order-history-item';
import type { OrderObsItem } from './types/order-obs-item';

export interface IOrderConstructorParams {
  id?: string;
  sequentialId?: number | null;
  name: string;
  nameFilter: string;
  application: string[];
  categoryId: string;
  clientId: string;
  storeId: string;
  sellerId: string;
  saleId?: string | null;
  step: number;
  totalService: string;
  totalProduct: string;
  createdAt?: Date;
  updatedAt?: Date;
  history: OrderHistoryItem[];
  obs: OrderObsItem[];
}

function resolveObsOnUpdate(
  current: OrderObsItem[],
  dto: UpdateOrderDto,
): OrderObsItem[] {
  if (dto.appendObs?.length) {
    return [...current, ...mapObsFromDto(dto.appendObs)];
  }
  if (dto.obs !== undefined) {
    return mapObsFromDto(dto.obs);
  }
  return current;
}

function mapObsFromDto(
  items:
    | CreateOrderDto['obs']
    | UpdateOrderDto['obs']
    | UpdateOrderDto['appendObs'],
): OrderObsItem[] {
  if (!items) {
    return [];
  }

  return items.map((item) => ({
    step: item.step,
    text: item.text,
    createdAt: item.createdAt ?? new Date(),
  }));
}

export class OrderEntity {
  public id?: string;
  public sequentialId: number | null;
  public name: string;
  public nameFilter: string;
  public application: string[];
  public categoryId: string;
  public clientId: string;
  public storeId: string;
  public sellerId: string;
  public saleId: string | null;
  public step: number;
  public totalService: string;
  public totalProduct: string;
  public createdAt?: Date;
  public updatedAt?: Date;
  public history: OrderHistoryItem[];
  public obs: OrderObsItem[];

  static fromCreateOrderDto(dto: CreateOrderDto): OrderEntity {
    const createdAt = new Date();
    const obs = mapObsFromDto(dto.obs);

    const saleId = dto.saleId ?? null;
    const history: OrderHistoryItem[] = [
      { action: OrderHistoryAction.Create, createdAt },
    ];
    if (saleId) {
      history.push({ action: OrderHistoryAction.Sale, createdAt });
    }

    return new OrderEntity({
      name: dto.name,
      nameFilter: resolveNameFilter(dto.name, dto.nameFilter),
      application: dto.application ?? [],
      categoryId: dto.categoryId,
      clientId: dto.clientId,
      storeId: dto.storeId,
      sellerId: dto.sellerId,
      saleId,
      step: dto.step ?? ORDER_INITIAL_STEP,
      totalService: dto.totalService,
      totalProduct: dto.totalProduct,
      createdAt,
      history,
      obs,
    });
  }

  static fromUpdateOrderDto(
    current: OrderEntity,
    dto: UpdateOrderDto,
  ): OrderEntity {
    const name = dto.name ?? current.name;

    return new OrderEntity({
      id: current.id,
      sequentialId: current.sequentialId,
      name,
      nameFilter:
        dto.nameFilter ??
        (dto.name !== undefined
          ? resolveNameFilter(dto.name, dto.nameFilter)
          : current.nameFilter),
      application:
        dto.application !== undefined ? dto.application : current.application,
      categoryId: dto.categoryId ?? current.categoryId,
      clientId: dto.clientId ?? current.clientId,
      storeId: dto.storeId ?? current.storeId,
      sellerId: dto.sellerId ?? current.sellerId,
      saleId: dto.saleId !== undefined ? dto.saleId : current.saleId,
      step: dto.step ?? current.step,
      totalService: dto.totalService ?? current.totalService,
      totalProduct: dto.totalProduct ?? current.totalProduct,
      createdAt: current.createdAt,
      updatedAt: current.updatedAt,
      history: current.history,
      obs: resolveObsOnUpdate(current.obs, dto),
    });
  }

  constructor(params: IOrderConstructorParams) {
    this.id = params.id;
    this.sequentialId = params.sequentialId ?? null;
    this.name = params.name;
    this.nameFilter = params.nameFilter;
    this.application = params.application;
    this.categoryId = params.categoryId;
    this.clientId = params.clientId;
    this.storeId = params.storeId;
    this.sellerId = params.sellerId;
    this.saleId = params.saleId ?? null;
    this.step = params.step;
    this.totalService = params.totalService;
    this.totalProduct = params.totalProduct;
    this.createdAt = params.createdAt;
    this.updatedAt = params.updatedAt;
    this.history = params.history;
    this.obs = params.obs;
  }

  static fromPersistData(document: OrderDocument): OrderEntity {
    return new OrderEntity({
      id: document._id.toString(),
      sequentialId: document.sequentialId ?? null,
      name: document.name,
      nameFilter: document.nameFilter,
      application: document.application ?? [],
      categoryId: document.categoryId.toString(),
      clientId: document.clientId.toString(),
      storeId: document.storeId.toString(),
      sellerId: document.sellerId.toString(),
      saleId: document.saleId?.toString() ?? null,
      step: document.step,
      totalService: document.totalService,
      totalProduct: document.totalProduct,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
      history: document.history.map((entry) => ({
        action: entry.action,
        createdAt: entry.createdAt,
        data: entry.data,
      })),
      obs: document.obs.map((entry) => ({
        step: entry.step,
        text: entry.text,
        createdAt: entry.createdAt,
      })),
    });
  }
}