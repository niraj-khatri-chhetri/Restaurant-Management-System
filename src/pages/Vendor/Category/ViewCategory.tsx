import React, { useMemo } from 'react';
import DataTable from '../../../components/DataTable/DataTable';
import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';
import DataTableTanstack from '../../../components/DataTable/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { Check, X } from 'lucide-react';
import { useFetchCategoryQuery } from '../../../store/vendor/category';

// -------- types --------
type Row = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'active' | 'inactive';
  createdAt: number;
};

const ViewCategory = () => {
  const { data, isLoading } = useFetchCategoryQuery({});

  const columns = useMemo<ColumnDef<Row>[]>(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ getValue }) => getValue(),
      },

      {
        accessorKey: 'children',
        header: 'Children length',
        accessorFn: (row: any) => row.children?.length || 0,

        cell: ({ getValue }) => getValue(),
      },

      //  {
      //    accessorKey: 'role',
      //    header: 'Role',
      //    cell: ({ getValue }) => (
      //      <span className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium dark:border-neutral-700">
      //        {getValue<string>()}
      //      </span>
      //    ),
      //  },
      {
        accessorKey: 'leaf',
        header: 'Leaf',
        cell: ({ getValue }) =>
          getValue<string>() === 'true' ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-1 text-xs font-medium dark:bg-green-900/30 dark:text-green-300">
              <Check className="h-3.5 w-3.5" /> True
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 text-rose-800 px-2 py-1 text-xs font-medium dark:bg-rose-900/30 dark:text-rose-300">
              <X className="h-3.5 w-3.5" /> False
            </span>
          ),
      },
      //  {
      //    accessorKey: 'createdAt',
      //    header: 'Created',
      //    cell: ({ getValue }) => formatDate(getValue<number>()),
      //  },
    ],
    []
  );
  return (
    <>
      <PageBreadcrumb pageTitle="Category List" />
      <DataTableTanstack
        data={data?.data?.categories || []}
        columns={columns}
        isLoading={isLoading}
      />
    </>
  );
};

// -------- helpers --------
function formatDate(ts: number) {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

export default ViewCategory;
