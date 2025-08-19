import React, { useEffect, useMemo, useState } from 'react';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Search,
  Loader2,
} from 'lucide-react';

// -------- types --------
type Row = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'active' | 'inactive';
  createdAt: number;
};

interface DataTableProps {
  data: T[];
  columns: ColumnDef<T>[];
  isLoading?: boolean;
  className?: string;
}

// -------- main --------
export default function DataTableTanstack({
  data,
  columns,
  isLoading = false,
  className = '',
}: DataTableProps) {
  console.log('🚀 ~ DataTableTanstack ~ data:', data);
  const [loading, setLoading] = useState(true);
  const [dense, setDense] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');

  // const [data, setData] = useState<Row[]>(() => makeMockRows(128));

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  // ---- columns ----
  // const columns = useMemo<ColumnDef<Row>[]>(
  //   () => [
  //     {
  //       id: 'select',
  //       header: ({ table }) => (
  //         <input
  //           type="checkbox"
  //           checked={table.getIsAllPageRowsSelected()}
  //           onChange={table.getToggleAllPageRowsSelectedHandler()}
  //         />
  //       ),
  //       cell: ({ row }) => (
  //         <input
  //           type="checkbox"
  //           checked={row.getIsSelected()}
  //           onChange={row.getToggleSelectedHandler()}
  //         />
  //       ),
  //     },
  //     { accessorKey: 'name', header: 'Name' },
  //     {
  //       accessorKey: 'email',
  //       header: 'Email',
  //       cell: ({ getValue }) => (
  //         <a
  //           href={`mailto:${getValue<string>()}`}
  //           className="underline decoration-dotted underline-offset-4 hover:opacity-80"
  //         >
  //           {getValue<string>()}
  //         </a>
  //       ),
  //     },
  //     {
  //       accessorKey: 'role',
  //       header: 'Role',
  //       cell: ({ getValue }) => (
  //         <span className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium dark:border-neutral-700">
  //           {getValue<string>()}
  //         </span>
  //       ),
  //     },
  //     {
  //       accessorKey: 'status',
  //       header: 'Status',
  //       cell: ({ getValue }) =>
  //         getValue<string>() === 'active' ? (
  //           <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-1 text-xs font-medium dark:bg-green-900/30 dark:text-green-300">
  //             <Check className="h-3.5 w-3.5" /> Active
  //           </span>
  //         ) : (
  //           <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 text-rose-800 px-2 py-1 text-xs font-medium dark:bg-rose-900/30 dark:text-rose-300">
  //             <X className="h-3.5 w-3.5" /> Inactive
  //           </span>
  //         ),
  //     },
  //     {
  //       accessorKey: 'createdAt',
  //       header: 'Created',
  //       cell: ({ getValue }) => formatDate(getValue<number>()),
  //     },
  //   ],
  //   []
  // );

  // ---- table ----
  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter,
    },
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
    <div className="min-h-screen w-full bg-neutral-50 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 p-6">
      <div className="mx-auto max-w-6xl">
        {/* <Header /> */}

        {/* controls */}
        <div className="mb-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          <div className="relative col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" />
            <input
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search name, email, role, status..."
              className="w-full rounded-2xl border border-neutral-300 bg-white pl-9 pr-3 py-2 outline-none ring-0 focus:border-neutral-400 dark:bg-neutral-800 dark:border-neutral-700"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm opacity-70">Rows</span>
            <select
              className="rounded-xl border border-neutral-300 bg-white px-3 py-2 dark:bg-neutral-800 dark:border-neutral-700"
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
                className="h-4 w-4"
              />
              Dense
            </label>
          </div>

          <div className="flex items-center gap-2 justify-end">
            <button
              // onClick={removeSelected}
              className="rounded-2xl bg-neutral-900 text-white px-4 py-2 shadow-sm hover:opacity-90 disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-900"
              disabled={!table.getSelectedRowModel().rows.length}
              title={
                table.getSelectedRowModel().rows.length
                  ? `Delete ${table.getSelectedRowModel().rows.length} selected`
                  : 'Select rows to enable'
              }
            >
              Delete Selected
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-200 shadow-sm dark:border-neutral-800 bg-white dark:bg-neutral-950">
          <div className="overflow-x-auto">
            <table
              className={`w-full table-auto ${dense ? 'text-sm' : 'text-base'}`}
            >
              <thead className="bg-neutral-100/80 dark:bg-neutral-900/60 sticky top-0 backdrop-blur">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-4 py-3 text-left font-semibold tracking-tight cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800/40"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {header.column.getCanSort() && (
                            <ArrowUpDown className={`h-4 w-4 opacity-40`} />
                          )}
                          {{
                            asc: <span className="text-xs opacity-60">↑</span>,
                            desc: <span className="text-xs opacity-60">↓</span>,
                          }[header.column.getIsSorted() as string] ?? null}
                        </span>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-6 py-12 text-center"
                    >
                      <div className="inline-flex items-center gap-2 opacity-70">
                        <Loader2 className="h-5 w-5 animate-spin" /> Loading
                        data…
                      </div>
                    </td>
                  </tr>
                ) : table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-t border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50/60 dark:hover:bg-neutral-900/40"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-4 py-3 whitespace-nowrap"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-6 py-12 text-center opacity-70"
                    >
                      No results. Try a different search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* footer */}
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
        </div>

        <div className="mt-6 text-xs opacity-70">
          Tip: click a header to sort. Click again to reverse. Third click
          clears sort.
        </div>
      </div>
    </div>
  );
}

// -------- helpers --------
function makeMockRows(n: number): Row[] {
  const roles: Row['role'][] = ['Admin', 'Editor', 'Viewer'];
  const statuses: Row['status'][] = ['active', 'inactive'];
  const first = [
    'Aarav',
    'Samira',
    'Prakash',
    'Niraj',
    'Sita',
    'Anita',
    'Suman',
    'Kiran',
    'Ravi',
    'Maya',
  ];
  const last = ['Kc', 'Shrestha', 'Gurung', 'Thapa', 'Rai', 'Adhikari'];

  const items: Row[] = [];
  for (let i = 0; i < n; i++) {
    const name = `${pick(first)} ${pick(last)}`;
    const email = slug(name) + i + '@example.com';
    items.push({
      id: cryptoId(),
      name,
      email,
      role: pick(roles),
      status: pick(statuses),
      createdAt:
        Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 365),
    });
  }
  return items;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z]+/g, '.')
    .replace(/^\.|\.$/g, '');
}
function cryptoId() {
  return Math.random().toString(36).slice(2, 9);
}
function formatDate(ts: number) {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

function Header() {
  return (
    <div className="mb-4 flex items-center justify-between border border-red-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          TanStack Table + Tailwind
        </h1>
        <p className="text-sm opacity-70">
          Search • Sort • Pagination • Selection • Dense mode • Responsive
        </p>
      </div>
      <ThemeToggle />
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [dark]);
  return (
    <button
      onClick={() => setDark((d) => !d)}
      className="rounded-2xl border px-4 py-2 text-sm shadow-sm hover:bg-neutral-50 dark:hover:bg-neutral-800 dark:border-neutral-700"
    >
      {'Toggle ' + (dark ? 'Light' : 'Dark')}
    </button>
  );
}
