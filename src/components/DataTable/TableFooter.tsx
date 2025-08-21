import { ChevronLeft, ChevronRight } from 'lucide-react';

export function TableFooter({ table, dense, setDense }: any) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-neutral-200 dark:border-neutral-800">
      <div className="text-sm opacity-70">
        Showing{' '}
        {table.getRowModel().rows.length
          ? table.getState().pagination.pageIndex *
              table.getState().pagination.pageSize +
            1
          : 0}
        –
        {Math.min(
          (table.getState().pagination.pageIndex + 1) *
            table.getState().pagination.pageSize,
          table.getFilteredRowModel().rows.length
        )}{' '}
        of {table.getFilteredRowModel().rows.length}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm opacity-70">Rows</span>
        <select
          className="rounded-xl border border-neutral-300 bg-white px-3 py-2 transition-all cursor-pointer hover:border-primary-300  dark:bg-neutral-800 dark:border-neutral-700 "
          value={table.getState().pagination.pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
        >
          {[5, 10, 20, 50].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <label className="ml-auto inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={dense}
            onChange={(e) => setDense(e.target.checked)}
            className="h-4 w-4 bg-primary"
          />
          Dense
        </label>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-sm disabled:opacity-40 dark:border-neutral-700"
        >
          <ChevronLeft className="h-4 w-4" /> Prev
        </button>
        <div className="text-sm">
          Page {table.getState().pagination.pageIndex + 1} /{' '}
          {table.getPageCount()}
        </div>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-sm disabled:opacity-40 dark:border-neutral-700"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
