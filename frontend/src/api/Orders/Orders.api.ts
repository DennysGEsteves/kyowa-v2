import type { Order } from "@entities";
import type { PaginatedResult } from "@types/pagination";
import { Fetch } from "@utils";
import type {
  AppendOrderObservationDTO,
  CreateOrderDTO,
  ListOrdersParams,
  UpdateOrderDTO,
  UpdateOrderStepDTO,
} from "./Orders.dto";

export const OrdersApi = () => {
  const path = `/orders`;

  async function getPaginated(
    params: ListOrdersParams,
  ): Promise<PaginatedResult<Order>> {
    const response = await Fetch.get<PaginatedResult<Order>>({
      url: path,
      config: { params },
    });

    return response.data;
  }

  async function getById(id: string): Promise<Order> {
    const response = await Fetch.get<Order>({
      url: `${path}/${id}`,
    });

    return response.data;
  }

  async function create(data: CreateOrderDTO): Promise<Order> {
    const response = await Fetch.post<Order>({
      url: path,
      data,
    });

    return response.data;
  }

  async function update(id: string, data: UpdateOrderDTO): Promise<Order> {
    const response = await Fetch.patch<Order>({
      url: `${path}/${id}`,
      data,
    });

    return response.data;
  }

  async function updateStep(
    id: string,
    data: UpdateOrderStepDTO,
  ): Promise<Order> {
    const response = await Fetch.patch<Order>({
      url: `${path}/${id}/step`,
      data,
    });

    return response.data;
  }

  async function appendObservation(
    id: string,
    data: AppendOrderObservationDTO,
  ): Promise<Order> {
    const response = await Fetch.post<Order>({
      url: `${path}/${id}/observations`,
      data,
    });

    return response.data;
  }

  async function remove(id: string): Promise<void> {
    await Fetch.delete({
      url: `${path}/${id}`,
    });
  }

  return {
    getPaginated,
    getById,
    create,
    update,
    updateStep,
    appendObservation,
    remove,
  };
};