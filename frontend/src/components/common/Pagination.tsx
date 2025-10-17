'use client';
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui';

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  total: number;
  limit: number;
  setLimit: (limit: number) => void;
}

export function Pagination({
  page,
  setPage,
  total = 0,
  limit,
  setLimit,
}: PaginationProps) {
  return (
    <div className="flex flex-col items-center gap-3 mt-4">
      <div className="flex gap-2 items-center">
        <Button
          variant="outline"
          onClick={() => setPage(page - 1)}
          disabled={page <= 1}
        >
          Previous
        </Button>

        <div className="flex items-center justify-center text-sm">
          <span className="px-2 py-1 font-medium">{page}</span>
          of
          <span className="px-2 py-1 font-medium">{total}</span>
        </div>

        <Button
          variant="outline"
          onClick={() => setPage(page + 1)}
          disabled={page >= total}
        >
          Next
        </Button>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Items per page:</span>
        <Select
          value={String(limit)}
          onValueChange={(val: string) => setLimit(Number(val))}
        >
          <SelectTrigger className="w-[100px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[2, 5, 10, 20].map(value => (
              <SelectItem key={value} value={String(value)}>
                {value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
