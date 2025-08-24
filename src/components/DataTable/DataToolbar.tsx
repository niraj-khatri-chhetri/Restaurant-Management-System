import Button from '@components/Button/Button';
import clsx from 'clsx';
import { Plus, Search, Trash2 } from 'lucide-react';

export function DataTableToolbar({
  table,
  globalFilter,
  setGlobalFilter,
  handleNavigation,
}: any) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="relative w-3/5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" />
        <input
          value={globalFilter ?? ''}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search anything..."
          className="w-full rounded-full border px-9 pr-3 py-2 dark:bg-neutral-800 dark:border-neutral-700 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </div>
      <div className="flex gap-4 items-center justify-center">
        {/* <button
          disabled={!table.getSelectedRowModel().rows.length}
          className="rounded-md bg-neutral-900 text-white px-4 py-2 shadow-sm disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-900"
        >
          Delete Selected
        </button> */}

        {/* <Button
          variant="lightDanger"
          type="button"
          text="Delete Selected"
          icon={<Trash2 className="h-5 w-5" />}
        /> */}

        {handleNavigation && (
          <Button
            variant="primary"
            type="button"
            rounded="full"
            text="Add Category"
            onClick={handleNavigation}
            icon={<Plus className="h-5 w-5" />}
          />
        )}
      </div>
    </div>
  );
}
