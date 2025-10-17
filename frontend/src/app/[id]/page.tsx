import { OrderCard } from '@/components/order';
import { getOrder } from '@/lib/api';

interface Props {
  params: Promise<{ id: string }>;
}
export default async function Page({ params }: Props) {
  const { id } = await params;

  let order = null;
  let errorMessage = '';

  try {
    order = await getOrder(id);
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : 'Failed to load order';
  }

  if (errorMessage) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-xl font-semibold mb-2">Error loading order</h2>
        <p className="text-muted-foreground">{errorMessage}</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-xl font-semibold mb-2">Order not found</h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <OrderCard order={order} />
    </div>
  );
}
