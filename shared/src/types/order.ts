export const ORDER_ENUM = ['pending', 'completed', 'cancelled'] as const;
export type OrderType = (typeof ORDER_ENUM)[number];

export interface Order {
  id: string;
  customer_name: string;
  item: string;
  quantity: number;
  status: OrderType;
  created_at: string;
}
