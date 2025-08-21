import React, { useMemo, useState } from 'react';
import DataTable from '@components/DataTable/DataTable';
import PageBreadcrumb from '@components/common/PageBreadCrumb';
import Image from '@components/Media/Image';
import { ColumnDef } from '@tanstack/react-table';
import {
  useFetchCategoriesQuery,
  useFetchCategoryVariantsQuery,
} from '@store/vendor/category';
import BooleanBadge from '@components/DataTable/BooleanBadge';
import { getDocumentImageUrl } from '@utils/helpers';
import { Edit, Eye, Trash2 } from 'lucide-react';
import { useModal } from '@hooks/useModal';
import { Category } from './types';
import VariantModal from './VariantModal';
import { useNavigate } from 'react-router-dom';

const ViewCategory: React.FC = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useFetchCategoriesQuery({});

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const { isOpen, closeModal, openModal } = useModal();

  const { data: categoryVariants, isLoading: variantLoading } =
    useFetchCategoryVariantsQuery(selectedCategory?.categoryId!, {
      skip: !isOpen,
    });

  const variantTemplates = categoryVariants?.data?.variantTemplates || [];

  const handleCategoryUpdate = (data: Category) => {
    navigate(`/dashboard/edit-category/${data?.categoryId}`);
  };

  const columns = useMemo<ColumnDef<Category>[]>(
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
        cell: ({ getValue }) => getValue<string>(),
      },
      {
        accessorKey: 'media',
        header: 'Image',
        cell: ({ getValue }) => {
          const value = getValue<string[]>();
          return (
            <Image
              classes="h-14 w-14 border rounded-md"
              imageUrl={
                Array.isArray(value) && value[0]
                  ? getDocumentImageUrl(value[0]) || ''
                  : ''
              }
              alt="preview"
            />
          );
        },
      },
      {
        accessorKey: 'leaf',
        header: 'Leaf',
        cell: ({ getValue }) => <BooleanBadge value={!!getValue<boolean>()} />,
      },
      {
        accessorKey: 'level',
        header: 'Level',
        cell: ({ getValue }) => getValue<number>(),
      },
      {
        accessorKey: 'disabled',
        header: 'Disabled',
        cell: ({ getValue }) => <BooleanBadge value={!!getValue<boolean>()} />,
      },
      {
        accessorKey: 'hasVariants',
        header: 'Has Variant',
        cell: ({ getValue, row }) => (
          <div className="flex justify-start gap-4 items-center">
            <BooleanBadge value={!!getValue<boolean>()} />
            <span
              onClick={() => {
                setSelectedCategory(row.original);
                openModal();
              }}
              className=" border rounded-md p-1 shadow-sm"
            >
              <Eye className="h-7 w-7 text-primary cursor-pointer hover:text-primary-700 transition-all" />
            </span>
          </div>
        ),
      },

      {
        accessorKey: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex justify-start gap-4 items-center">
            <span
              className="relative group border rounded-md p-1 shadow-sm"
              onClick={() => handleCategoryUpdate(row.original)}
            >
              <Edit className="h-7 w-7 text-primary-500 cursor-pointer hover:text-primary-700 transition-all" />

              {/* Tooltip (to the right) */}
              <div
                className="absolute left-full top-1/2 -translate-y-1/2 ml-2
                        flex items-center gap-1
                        bg-gray-800 text-white text-xs px-2 py-1 rounded 
                        opacity-0 group-hover:opacity-100 transition-opacity 
                        whitespace-nowrap shadow-lg"
              >
                <Edit className="h-3 w-3 text-white" />
                <span>Edit</span>
              </div>
            </span>
          </div>
        ),
      },
    ],
    []
  );

  const handleNavigation = () => navigate('/dashboard/create-category');

  return (
    <>
      <PageBreadcrumb pageTitle="Category List" />
      <DataTable
        data={data?.data || []}
        columns={columns}
        isLoading={isLoading}
        handleNavigation={handleNavigation}
      />

      <VariantModal
        closeModal={closeModal}
        isOpen={isOpen}
        variantLoading={variantLoading}
        variantTemplates={variantTemplates}
      />
    </>
  );
};

export default ViewCategory;
