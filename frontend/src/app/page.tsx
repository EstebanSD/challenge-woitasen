'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Order, ORDER_ENUM, OrderType } from '@order/shared';
import { deleteOrder, getOrders, updateOrder } from '@/lib/api';
import { Pagination } from '@/components/common';
import {
  Button,
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui';
import { FormCrateOrder, OrderTable } from '@/components/order';

export default function Home() {
  const router = useRouter();
  const [orders, setOrders] = useState<{ data: Order[]; total: number }>({
    data: [],
    total: 0,
  });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [statusFilter, setStatusFilter] = useState<OrderType | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getOrders(
        page,
        limit,
        statusFilter !== 'all' ? statusFilter : undefined,
      );
      setOrders(res);
    } finally {
      setLoading(false);
    }
  }, [page, limit, statusFilter]);

  useEffect(() => {
    void fetchOrders();
  }, [fetchOrders, refresh]);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Orders</h1>
        <Button onClick={() => setOpen(true)}>Add Order</Button>
      </div>

      {open && (
        <FormCrateOrder
          cancelNew={() => {
            setOpen(false);
            setRefresh(prev => !prev);
          }}
        />
      )}

      <Card className="p-4 shadow-md">
        <div className="flex gap-2 mb-4">
          <Select
            value={statusFilter}
            onValueChange={(val: string) => {
              setStatusFilter(val as OrderType | 'all');
              setPage(1);
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {ORDER_ENUM.map(status => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <p className="text-center py-10">Loading...</p>
        ) : (
          <OrderTable
            orders={orders.data}
            onView={order => router.push(`/${order.id}`)}
            onEdit={async order => {
              await updateOrder(order.id, order);
              setRefresh(prev => !prev);
            }}
            onDelete={async order => {
              await deleteOrder(order.id);
              setRefresh(prev => !prev);
            }}
          />
        )}

        <div className="mt-4">
          <Pagination
            page={page}
            setPage={setPage}
            total={orders.total}
            limit={limit}
            setLimit={setLimit}
          />
        </div>
      </Card>
    </div>
  );
}
