'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Order } from '@order/shared';
import { deleteOrder, getOrders, updateOrder } from '@/lib/api';
import { Pagination } from '@/components/common';
import { Button, Card } from '@/components/ui';
import { FormCrateOrder, OrderTable } from '@/components/order';

export default function Home() {
  const router = useRouter();
  const [orders, setOrders] = useState<{ data: Order[]; total: number }>({
    data: [],
    total: 0,
  });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [loading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getOrders(page, limit);

      setOrders(res);
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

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
