import { IsOptional, IsInt, Min, IsIn } from 'class-validator';
import { Transform } from 'class-transformer';
import { ORDER_ENUM, OrderType } from '@order/shared';

export class FindOrdersDto {
  @IsOptional()
  @Transform(({ value }: { value: string }) => parseInt(value, 10))
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Transform(({ value }: { value: string }) => parseInt(value, 10))
  @IsInt()
  @Min(1)
  page_size?: number = 10;

  @IsOptional()
  @IsIn(ORDER_ENUM)
  status?: OrderType;
}
