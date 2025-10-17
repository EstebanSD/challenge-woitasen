'use client';

import { Order, OrderType } from '@order/shared';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import { useState } from 'react';

interface OrderTableProps {
  orders: Order[];
  onView?: (order: Order) => void;
  onEdit?: (order: Order) => void;
  onDelete?: (order: Order) => void;
}

export function OrderTable({
  orders,
  onView,
  onEdit,
  onDelete,
}: OrderTableProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleDelete = (order: Order) => {
    setSelectedOrder(order);
    setShowDeleteDialog(true);
  };

  const handleEdit = (order: Order) => {
    setSelectedOrder(order);
    setShowEditDialog(true);
  };

  const confirmDelete = () => {
    if (selectedOrder && onDelete) onDelete(selectedOrder);
    setShowDeleteDialog(false);
  };

  const confirmEdit = () => {
    if (selectedOrder && onEdit) onEdit(selectedOrder);
    setShowEditDialog(false);
  };

  if (!orders.length)
    return (
      <p className="text-center text-muted-foreground py-6">No orders found.</p>
    );

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer Name</TableHead>
            <TableHead>Item</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(order => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>
              <TableCell>{order.customer_name}</TableCell>
              <TableCell>{order.item}</TableCell>
              <TableCell>{order.quantity}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onView?.(order)}
                >
                  View
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(order)}
                >
                  Edit
                </Button>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(order)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Order</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete order{' '}
              <strong>{selectedOrder?.id}</strong>? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Order</DialogTitle>
            <DialogDescription />
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium">Status</label>
              <Select
                value={selectedOrder?.status ?? ''}
                onValueChange={(value: string) =>
                  setSelectedOrder(prev =>
                    prev ? { ...prev, status: value as OrderType } : prev,
                  )
                }
              >
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <label htmlFor="customer_name" className="text-sm font-medium">
              Customer Name
            </label>
            <Input
              id="customer_name"
              placeholder="Customer Name"
              type="text"
              value={selectedOrder?.customer_name ?? ''}
              onChange={e =>
                setSelectedOrder(prev =>
                  prev ? { ...prev, customer_name: e.target.value } : prev,
                )
              }
            />

            <label htmlFor="item" className="text-sm font-medium">
              Item
            </label>
            <Input
              id="item"
              placeholder="Item"
              type="text"
              value={selectedOrder?.item ?? ''}
              onChange={e =>
                setSelectedOrder(prev =>
                  prev ? { ...prev, item: e.target.value } : prev,
                )
              }
            />

            <label htmlFor="quantity" className="text-sm font-medium">
              Quantity
            </label>
            <Input
              id="quantity"
              placeholder="Quantity"
              type="number"
              value={selectedOrder?.quantity ?? ''}
              onChange={e =>
                setSelectedOrder(prev =>
                  prev ? { ...prev, quantity: Number(e.target.value) } : prev,
                )
              }
              onBlur={_e =>
                setSelectedOrder(prev =>
                  prev
                    ? { ...prev, quantity: Math.max(1, Number(prev.quantity)) }
                    : prev,
                )
              }
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmEdit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
