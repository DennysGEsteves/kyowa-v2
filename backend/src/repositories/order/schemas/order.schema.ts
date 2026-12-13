import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import {
  ORDER_HISTORY_ACTIONS,
  OrderHistoryAction,
} from '../../../entities/order/types/order-history-action';
import {
  ORDER_INITIAL_STEP,
  ORDER_STEP_MAX,
  ORDER_STEP_MIN,
} from '../../../entities/order/types/order-step';

@Schema({ _id: false })
export class OrderHistoryEntryDocument {
  @Prop({ required: true, enum: ORDER_HISTORY_ACTIONS, type: String })
  action!: OrderHistoryAction;

  @Prop({ required: true, type: Date })
  createdAt!: Date;

  @Prop({ type: Object, required: false })
  data?: Record<string, unknown>;
}

export const OrderHistoryEntrySchema = SchemaFactory.createForClass(
  OrderHistoryEntryDocument,
);

@Schema({ _id: false })
export class OrderObsEntryDocument {
  @Prop({ required: true, type: Number })
  step!: number;

  @Prop({ required: true, type: String, trim: true })
  text!: string;

  @Prop({ required: true, type: Date })
  createdAt!: Date;
}

export const OrderObsEntrySchema =
  SchemaFactory.createForClass(OrderObsEntryDocument);

export type OrderDocument = HydratedDocument<Order>;

@Schema({ collection: 'order', timestamps: true })
export class Order {
  @Prop({ type: Number, unique: true, sparse: true, index: true })
  sequentialId!: number | null;

  @Prop({ required: true, trim: true, maxlength: 255 })
  name!: string;

  @Prop({ required: true, trim: true, maxlength: 255, index: true })
  nameFilter!: string;

  @Prop({ type: [String], default: [] })
  application!: string[];

  @Prop({ type: Types.ObjectId, required: true, ref: 'ProductCategory', index: true })
  categoryId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, required: true, ref: 'Client', index: true })
  clientId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, required: true, ref: 'Store', index: true })
  storeId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, required: true, ref: 'User', index: true })
  sellerId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, default: null, ref: 'Sale', index: true })
  saleId!: Types.ObjectId | null;

  @Prop({
    required: true,
    type: Number,
    min: ORDER_STEP_MIN,
    max: ORDER_STEP_MAX,
    default: ORDER_INITIAL_STEP,
    index: true,
  })
  step!: number;

  @Prop({ required: true, type: String, trim: true })
  totalService!: string;

  @Prop({ required: true, type: String, trim: true })
  totalProduct!: string;

  @Prop({ type: [OrderHistoryEntrySchema], default: [] })
  history!: OrderHistoryEntryDocument[];

  @Prop({ type: [OrderObsEntrySchema], default: [] })
  obs!: OrderObsEntryDocument[];

  createdAt?: Date;
  updatedAt?: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);

OrderSchema.index({ storeId: 1, createdAt: -1 });
OrderSchema.index({ clientId: 1, createdAt: -1 });
OrderSchema.index({ sellerId: 1, createdAt: -1 });
OrderSchema.index({ categoryId: 1, createdAt: -1 });
OrderSchema.index({ step: 1, createdAt: -1 });