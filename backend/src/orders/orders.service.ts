import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Order, OrderType } from '@order/shared';
import { CreateOrderDto } from './dto';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];

  create(dto: CreateOrderDto): Order {
    const order: Order = {
      id: uuid(),
      created_at: new Date().toISOString(),
      ...dto,
    };
    this.orders.push(order);
    return order;
  }

  findAll(
    page = 1,
    pageSize = 10,
    status?: OrderType,
  ): { data: Order[]; total: number } {
    let data = this.orders;
    if (status) data = data.filter(o => o.status === status);
    const total = data.length;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const totalPages = Math.ceil(total / pageSize);
    return { data: data.slice(start, end), total: totalPages };
  }

  findOne(id: string): Order {
    const order = this.orders.find(o => o.id === id);
    if (!order) throw new NotFoundException(`Order with id ${id} not found`);
    return order;
  }

  update(id: string, dto: Partial<CreateOrderDto>): Order {
    const order = this.findOne(id);
    Object.assign(order, dto);
    return order;
  }

  remove(id: string): { deleted: boolean } {
    const index = this.orders.findIndex(o => o.id === id);
    if (index === -1) return { deleted: false };
    this.orders.splice(index, 1);
    return { deleted: true };
  }
}
