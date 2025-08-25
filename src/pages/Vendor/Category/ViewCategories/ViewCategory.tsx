import React, { useMemo, useState } from 'react';
import DataTable from '@components/DataTable/DataTable';
import PageBreadcrumb from '@components/common/PageBreadCrumb';
import Image from '@components/Media/Image';
import { ColumnDef } from '@tanstack/react-table';
import {
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
  useFetchCategoryVariantsQuery,
} from '@store/vendor/category';
import BooleanBadge from '@components/DataTable/BooleanBadge';
import { getDocumentImageUrl } from '@utils/helpers';
import { Edit, Eye, Trash2 } from 'lucide-react';
import { useDataOverlay, useModal } from '@hooks/useModal';
import { Category } from './types';
import VariantModal from './VariantModal';
import { useNavigate } from 'react-router-dom';
import { handleApiRequest } from '@utils/apiHandlers';
import DeleteModal from '@components/Modal/DeleteModal';
import ActionButton from '@components/Actions/ActionsCell';

const ViewCategory: React.FC = () => {
  const navigate = useNavigate();

  const [pagination, setPagination] = useState({
    pageIndex: 0, // react-table is 0-based
    pageSize: 5,
  });
  console.log('🚀 ~ ViewCategory ~ pagination:', pagination);

  const { overlay, openOverlay, closeOverlay } = useDataOverlay();

  const { data, isLoading, isFetching } = useFetchCategoriesQuery({
    page: pagination.pageIndex + 1, // backend is 1-based
    limit: pagination.pageSize,
  });

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  const {
    data: categoryVariants,
    isLoading: variantLoading,
    isFetching: variantFetching,
  } = useFetchCategoryVariantsQuery(selectedCategory?.categoryId!, {
    skip: overlay?.type === 'variant' && !overlay?.isOpen,
  });

  const [deleteCategory, { isLoading: deleteLoading }] =
    useDeleteCategoryMutation();

  const variantTemplates = categoryVariants?.data?.variantTemplates || [];

  const handleCategoryUpdate = (data: Category) => {
    navigate(`/dashboard/edit-category/${data?.categoryId}`);
  };

  const onDelete = async (category: Category) => {
    setSelectedCategory(category);
    openOverlay(category, 'delete');
  };

  const handleDeleteCategory = () => {
    const requestFn = () => deleteCategory(selectedCategory?.categoryId);
    const options = {
      successMessage: 'Category deleted successfully',
      errorMessage: 'Category deletion failed. Please try again later',
      onSuccess: () => closeOverlay('delete'),
    };
    handleApiRequest(requestFn, options);
  };

  const columns = useMemo<ColumnDef<Category>[]>(
    () => [
      // {
      //   id: 'select',
      //   header: ({ table }) => (
      //     <input
      //       type="checkbox"
      //       checked={table.getIsAllPageRowsSelected()}
      //       onChange={table.getToggleAllPageRowsSelectedHandler()}
      //     />
      //   ),
      //   cell: ({ row }) => (
      //     <input
      //       type="checkbox"
      //       checked={row.getIsSelected()}
      //       onChange={row.getToggleSelectedHandler()}
      //     />
      //   ),
      // },
      {
        id: 'S.N.',
        header: 'S.N.',
        cell: ({ row }) => {
          // Simple and reliable approach
          const startingNumber = pagination.pageIndex * pagination.pageSize;
          const serialNumber = startingNumber + row.index + 1;

          return serialNumber;
        },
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

            <ActionButton
              onClick={() => {
                openOverlay(null, 'variant');
                setSelectedCategory(row.original);
                // openModal();
              }}
              icon={
                <Eye className="h-6 w-6 text-primary cursor-pointer hover:text-primary-700 transition-all" />
              }
              toolTipIcon={<Eye className="h-3 w-3 " />}
              tooltipText="View"
              className="text-primary-500 hover:text-primary-700"
            />
          </div>
        ),
      },

      {
        accessorKey: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex justify-start gap-2 items-center">
            {/* <span
              className="relative group border rounded-md p-1 shadow-sm bg-gray-50"
              onClick={() => handleCategoryUpdate(row.original)}
            >
              <Edit className="h-5 w-5 text-primary-500  cursor-pointer hover:text-primary-700 transition-all" />

              <div
                className="absolute right-full top-1/2 -translate-y-1/2 mr-2
                        flex items-center gap-1
                        bg-gray-800 text-white text-xs px-2 py-1 rounded 
                        opacity-0 group-hover:opacity-100 transition-opacity 
                        whitespace-nowrap shadow-lg"
              >
                <Edit className="h-3 w-3 text-white" />
                <span>Edit</span>
              </div>
            </span>
            <span
              className="relative group border rounded-md p-1 shadow-sm bg-gray-50"
              onClick={() => onDelete(row.original)}
            >
              <Trash2 className="h-6 w-6 text-red-500 cursor-pointer hover:text-red-700 transition-all" />

              <div
                className="absolute left-full top-1/2 -translate-y-1/2 ml-2
                        flex items-center gap-1
                        bg-gray-800 text-white text-xs px-2 py-1 rounded 
                        opacity-0 group-hover:opacity-100 transition-opacity 
                        whitespace-nowrap shadow-lg"
              >
                <Trash2 className="h-3 w-3 text-white" />
                <span>Delete</span>
              </div>
            </span> */}

            <ActionButton
              onClick={() => handleCategoryUpdate(row.original)}
              icon={<Edit className="h-5 w-5" />}
              toolTipIcon={<Edit className="h-3 w-3" />}
              tooltipText="Edit"
              className="text-primary-500 hover:text-primary-700"
              tooltipPosition="left"
            />
            <ActionButton
              onClick={() => onDelete(row.original)}
              icon={<Trash2 className="h-6 w-6" />}
              toolTipIcon={<Trash2 className="h-3 w-3" />}
              tooltipText="Delete"
              className="text-red-500 hover:text-red-700"
            />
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
        isLoading={isLoading || isFetching}
        handleNavigation={handleNavigation}
        //pagination
        manualPagination
        state={{ pagination }}
        onPaginationChange={setPagination}
        pageCount={Math.ceil(
          (data?.pagination.total || 0) / pagination.pageSize
        )} //  backend total
        totalItems={data?.pagination.total || 0} //  pass total
      />

      <VariantModal
        // closeModal={closeModal}
        // isOpen={isOpen}
        isOpen={overlay?.type === 'variant' && overlay?.isOpen}
        closeModal={() => closeOverlay('variant')}
        variantLoading={variantLoading || variantFetching}
        variantTemplates={variantTemplates}
      />

      <DeleteModal
        openOverlay={overlay?.type === 'delete' && overlay?.isOpen}
        onDeleteConfirm={handleDeleteCategory}
        onClose={() => closeOverlay('delete')}
        loading={deleteLoading}
      />
    </>
  );
};

export default ViewCategory;
