import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, Types } from 'mongoose';
import { OrderEntity } from '../../entities/order';
import { OrderHistoryItem } from '../../entities/order/types/order-history-item';
import { OrderObsItem } from '../../entities/order/types/order-obs-item';
import {
  endOfDateOnly,
  startOfDateOnly,
} from '../../shared/util/date/date-only-range';
import { escapeRegExp } from '../../shared/util/string/escape-regexp';
import { toNameFilter } from '../../shared/util/string/name-filter';
import { PaginatedResult } from '../../shared/types/pagination';
import {
  IOrderRepository,
  OrderListFilters,
} from './interfaces/i-order-repository';
import { Order, OrderDocument } from './schemas/order.schema';

function toObjectIdOrNull(
  value: string | null | undefined,
): Types.ObjectId | null {
  if (!value) {
    return null;
  }
  return new Types.ObjectId(value);
}

@Injectable()
export class OrderRepository implements IOrderRepository {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<OrderDocument>,
  ) {}

  private async getNextSequentialId(): Promise<number> {
    const latest = await this.orderModel
      .findOne({ sequentialId: { $ne: null } })
      .sort({ sequentialId: -1 })
      .select('sequentialId')
      .lean()
      .exec();

    return (latest?.sequentialId ?? 0) + 1;
  }

  async create(data: OrderEntity): Promise<OrderEntity> {
    const sequentialId = await this.getNextSequentialId();

    const created = await this.orderModel.create({
      sequentialId,
      name: data.name,
      nameFilter: data.nameFilter,
      application: data.application,
      categoryId: new Types.ObjectId(data.categoryId),
      clientId: new Types.ObjectId(data.clientId),
      storeId: new Types.ObjectId(data.storeId),
      sellerId: new Types.ObjectId(data.sellerId),
      saleId: toObjectIdOrNull(data.saleId),
      step: data.step,
      totalService: data.totalService,
      totalProduct: data.totalProduct,
      history: data.history.map((entry) => ({
        action: entry.action,
        createdAt: entry.createdAt,
        ...(entry.data !== undefined ? { data: entry.data } : {}),
      })),
      obs: data.obs.map((entry) => ({
        step: entry.step,
        text: entry.text,
        createdAt: entry.createdAt,
      })),
    });

    return OrderEntity.fromPersistData(created);
  }

  async findById(id: string): Promise<OrderEntity | null> {
    const order = await this.orderModel.findById(id).exec();
    return order ? OrderEntity.fromPersistData(order) : null;
  }

  async update(
    id: string,
    data: OrderEntity,
    historyEntries: OrderHistoryItem[] = [],
    appendObs: OrderObsItem[] = [],
  ): Promise<OrderEntity | null> {
    const $set: Record<string, unknown> = {
      name: data.name,
      nameFilter: data.nameFilter,
      application: data.application,
      categoryId: new Types.ObjectId(data.categoryId),
      clientId: new Types.ObjectId(data.clientId),
      storeId: new Types.ObjectId(data.storeId),
      sellerId: new Types.ObjectId(data.sellerId),
      saleId: toObjectIdOrNull(data.saleId),
      step: data.step,
      totalService: data.totalService,
      totalProduct: data.totalProduct,
    };

    if (appendObs.length === 0) {
      $set.obs = data.obs.map((entry) => ({
        step: entry.step,
        text: entry.text,
        createdAt: entry.createdAt,
      }));
    }

    const updateQuery: Record<string, unknown> = { $set };

    const $push: Record<string, unknown> = {};

    if (appendObs.length > 0) {
      $push.obs = {
        $each: appendObs.map((entry) => ({
          step: entry.step,
          text: entry.text,
          createdAt: entry.createdAt,
        })),
      };
    }

    if (historyEntries.length > 0) {
      $push.history = {
        $each: historyEntries.map((entry) => ({
          action: entry.action,
          createdAt: entry.createdAt,
          ...(entry.data !== undefined ? { data: entry.data } : {}),
        })),
      };
    }

    if (Object.keys($push).length > 0) {
      updateQuery.$push = $push;
    }

    const order = await this.orderModel
      .findByIdAndUpdate(id, updateQuery, { new: true, runValidators: true })
      .exec();

    return order ? OrderEntity.fromPersistData(order) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.orderModel.findByIdAndDelete(id).exec();
    return result !== null;
  }

  async findPaginated(
    filters: OrderListFilters,
    pagination: { page: number; limit: number },
  ): Promise<PaginatedResult<OrderEntity>> {
    const query: FilterQuery<OrderDocument> = {};

    if (filters.sequentialId !== undefined) {
      query.sequentialId = filters.sequentialId;
    }

    if (filters.name) {
      const normalizedName = toNameFilter(filters.name);
      if (normalizedName) {
        query.nameFilter = { $regex: escapeRegExp(normalizedName) };
      }
    }

    if (filters.createdAtFrom || filters.createdAtTo) {
      query.createdAt = {};
      if (filters.createdAtFrom) {
        query.createdAt.$gte = startOfDateOnly(filters.createdAtFrom);
      }
      if (filters.createdAtTo) {
        query.createdAt.$lte = endOfDateOnly(filters.createdAtTo);
      }
    }

    if (filters.categoryId) {
      query.categoryId = new Types.ObjectId(filters.categoryId);
    }

    if (filters.clientId) {
      query.clientId = new Types.ObjectId(filters.clientId);
    }

    if (filters.storeId) {
      query.storeId = new Types.ObjectId(filters.storeId);
    }

    if (filters.sellerId) {
      query.sellerId = new Types.ObjectId(filters.sellerId);
    }

    if (filters.saleId) {
      query.saleId = new Types.ObjectId(filters.saleId);
    }

    if (filters.step !== undefined) {
      query.step = filters.step;
    }

    const skip = (pagination.page - 1) * pagination.limit;

    const [total, orders] = await Promise.all([
      this.orderModel.countDocuments(query).exec(),
      this.orderModel
        .find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pagination.limit)
        .exec(),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / pagination.limit);

    return {
      data: orders.map((order) => OrderEntity.fromPersistData(order)),
      meta: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        totalPages,
      },
    };
  }
}