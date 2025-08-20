import React, { useMemo } from 'react';
import DataTable from '../../../components/DataTable/DataTable';
import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import Image from '../../../components/Media/Image';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';
import { ColumnDef } from '@tanstack/react-table';
import { Check, X } from 'lucide-react';
import {
  useFetchCategoriesQuery,
  useFetchCategoryHierarchyQuery,
} from '../../../store/vendor/category';
import BooleanBadge from '../../../components/DataTable/BooleanBadge';
import { getDocumentImageUrl } from '../../../utils/helpers';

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
  const { data, isLoading } = useFetchCategoriesQuery({});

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
        accessorKey: 'media',
        header: 'Image',
        cell: ({ getValue }) => {
          console.log('🚀 ~ getValue:', getValue());
          return (
            <Image
              classes="h-16 w-16 border rounded-md"
              imageUrl={
                typeof getValue()?.[0] === 'string'
                  ? getDocumentImageUrl(getValue()[0]) || ''
                  : ''
              }
              alt="preview"
            />
          );
        },
      },

      // {
      //   accessorKey: 'description',
      //   header: 'Description',
      //   cell: ({ getValue }) => {
      //     const [expanded, setExpanded] = React.useState(false);
      //     const value = getValue<string>() || '';
      //     const MAX_LENGTH = 50;

      //     if (!value)
      //       return <span className="text-gray-400 italic">No description</span>;

      //     const isLong = value.length > MAX_LENGTH;
      //     const text = expanded ? value : value.substring(0, MAX_LENGTH);

      //     return (
      //       <div className="flex items-center gap-1">
      //         <span>
      //           {text}
      //           {!expanded && isLong && '...'}
      //         </span>
      //         {isLong && (
      //           <button
      //             className="text-primary-600 hover:underline text-xs font-medium"
      //             onClick={() => setExpanded(!expanded)}
      //           >
      //             {expanded ? 'Show less' : 'Show more'}
      //           </button>
      //         )}
      //       </div>
      //     );
      //   },
      // },
      {
        accessorKey: 'leaf',
        header: 'Leaf',
        cell: ({ getValue }) => <BooleanBadge value={!!getValue()} />,
      },
      {
        accessorKey: 'level',
        header: 'Level',
        cell: ({ getValue }) => getValue(),
      },
      {
        accessorKey: 'disabled',
        header: 'Disabled',
        cell: ({ getValue }) => <BooleanBadge value={!!getValue()} />,
      },
    ],
    []
  );
  return (
    <>
      <PageBreadcrumb pageTitle="Category List" />
      <DataTable
        data={data?.data || []}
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
