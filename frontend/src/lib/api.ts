/* eslint-disable no-undef */
import { Order, OrderType } from '@order/shared';

const BASE_URL = 'http://localhost:3001'; // TODO

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Error en la API');
  }

  return res.json() as Promise<T>;
}

// Orders
export const getOrders = (
  page = 1,
  page_size = 10,
  status?: OrderType,
): Promise<{ data: Order[]; total: number }> => {
  const params = new URLSearchParams({
    page: page.toString(),
    page_size: page_size.toString(),
  });
  if (status) params.append('status', status);
  return request(`/orders?${params.toString()}`);
};

export const getOrder = (id: string): Promise<Order> =>
  request(`/orders/${id}`);

export const createOrder = (
  data: Omit<Order, 'id' | 'created_at'>,
): Promise<Order> =>
  request('/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const updateOrder = (id: string, data: Partial<Order>): Promise<Order> =>
  request(`/orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const deleteOrder = (id: string): Promise<void> =>
  request(`/orders/${id}`, { method: 'DELETE' });
