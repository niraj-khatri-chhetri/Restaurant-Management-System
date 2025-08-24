import React, { useState } from 'react';
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';

import { DataTableToolbar } from './DataToolbar';
import { TableBody } from './TableBody';
import { TableFooter } from './TableFooter';

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  isLoading?: boolean;
  className?: string;
  handleNavigation?: () => void;
  manualPagination: boolean;

  state?: any;
  onPaginationChange?: (updater: any) => void;
  pageCount?: number;
  totalItems?: number;
}

// -------- main --------
export default function DataTableTanstack<T>({
  data,
  columns,
  isLoading = false,
  className = '',
  handleNavigation,

  manualPagination = true,
  state,
  onPaginationChange,
  pageCount,
  totalItems,
}: DataTableProps<T>) {
  const [dense, setDense] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');

  // ---- table ----
  const table = useReactTable({
    data,
    columns,
    manualPagination,
    state: {
      ...state,
      globalFilter,
    },

    pageCount,

    onPaginationChange,

    onGlobalFilterChange: setGlobalFilter,

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // // ---- handlers ----
  // const removeSelected = () => {
  //   const ids = table.getSelectedRowModel().rows.map((r) => r.original.id);
  //   if (!ids.length) return;
  //   setData((prev) => prev.filter((r) => !ids.includes(r.id)));
  //   table.resetRowSelection();
  // };

  return (
    <div className="min-h-screen w-full rounded-md bg-neutral-50 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 p-4">
      <div className="mx-auto max-w-full ">
        {/* controls - Search bar, navigation button */}

        <DataTableToolbar
          table={table}
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
          handleNavigation={handleNavigation}
        />

        <div className=" rounded-md border border-neutral-200 shadow-sm dark:border-neutral-800 bg-white dark:bg-neutral-950">
          <TableBody
            table={table}
            columns={columns}
            loading={isLoading}
            dense={dense}
          />

          {/* footer */}

          <TableFooter
            table={table}
            dense={dense}
            setDense={setDense}
            totalItems={totalItems}
          />
        </div>

        <div className="mt-6 text-xs opacity-70">
          Tip: click a header to sort. Click again to reverse. Third click
          clears sort.
        </div>
      </div>
    </div>
  );
}
