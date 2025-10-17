'use client';

import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ORDER_ENUM } from '@order/shared';
import { Button, Form } from '../ui';
import { useTransition } from 'react';
import { createOrder } from '@/lib/api';
import { toast } from 'sonner';
import { FormInput, FormSelect } from '../common';

const orderFormSchema = z.object({
  customer_name: z.string().nonempty('This field is required.'),
  item: z.string().nonempty('This field is required.'),
  status: z.enum(ORDER_ENUM),
  quantity: z
    .string()
    .regex(/^\d+$/, 'Quantity must be a whole number.')
    .refine(val => Number(val) >= 1, 'Quantity must be at least 1.')
    .refine(val => Number(val) <= 1000, 'Quantity must be less than 1000.'),
});
type OrderFormValues = z.infer<typeof orderFormSchema>;

interface Props {
  cancelNew: () => void;
}
export function FormCrateOrder({ cancelNew }: Props) {
  const [isPending, startTransition] = useTransition();
  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      customer_name: '',
      item: '',
      status: 'pending',
      quantity: '1',
    },
  });

  async function onSubmit(values: OrderFormValues) {
    startTransition(async () => {
      try {
        const qNum = Number(values.quantity);
        await createOrder({ ...values, quantity: qNum });

        toast.success('Order successfully added');
        form.reset();
        cancelNew();
      } catch {
        toast.error('Failed to add an Order');
      }
    });
  }
  return (
    <div className="my-4 p-4 rounded-md bg-cyan-50">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <FormInput
            required
            control={form.control}
            name="customer_name"
            label={'Customer Name'}
            placeholder="Sergio García Maroto"
            autoComplete="name"
          />

          <FormInput
            required
            control={form.control}
            name="item"
            placeholder="MacBook"
            label={'Item'}
          />

          <FormInput
            required
            control={form.control}
            name="quantity"
            label={'Quantity'}
          />
          <FormSelect
            required
            control={form.control}
            name="status"
            label={'Status'}
            options={[
              { value: 'pending', label: 'Pending' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
          />

          <div className="flex gap-2">
            <Button type="submit" disabled={isPending}>
              Create
            </Button>
            <Button variant="outline" onClick={cancelNew}>
              Cancel
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
