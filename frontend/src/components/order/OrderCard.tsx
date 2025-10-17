import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
} from '@/components/ui';
import { Order } from '@order/shared';
import { format } from 'date-fns';

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  return (
    <Card className="max-w-md mx-auto shadow-sm border border-muted">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">
            {order.customer_name}
          </CardTitle>
          <Badge
            variant={
              order.status === 'completed'
                ? 'default'
                : order.status === 'cancelled'
                  ? 'destructive'
                  : 'secondary'
            }
          >
            {order.status}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {format(new Date(order.created_at), 'dd MMM yyyy, HH:mm')}
        </p>
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="flex justify-between">
          <span className="font-medium text-muted-foreground">Item:</span>
          <span>{order.item}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium text-muted-foreground">Quantity:</span>
          <span>{order.quantity}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium text-muted-foreground">ID:</span>
          <span className="text-xs text-muted-foreground">{order.id}</span>
        </div>
      </CardContent>
    </Card>
  );
}
