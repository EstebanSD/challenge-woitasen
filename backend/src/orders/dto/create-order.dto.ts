import { ORDER_ENUM, OrderType } from '@order/shared';
import { IsInt, Min, IsString, IsNotEmpty, IsIn } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customer_name: string;

  @IsString()
  @IsNotEmpty()
  item: string;

  @IsInt()
  @Min(1)
  quantity: number;

  @IsString()
  @IsNotEmpty()
  @IsIn(ORDER_ENUM)
  status: OrderType;
}
