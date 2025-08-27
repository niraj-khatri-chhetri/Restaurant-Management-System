import React, { useState } from 'react';

import { useFormik } from 'formik';
import { ArrowRight } from 'lucide-react';

import { useCategoryVariants } from '@hooks/api/useCategoryVariants';
import VariantSelection from './VariantSelector';
import { useCategoryContext } from '@pages/Vendor/Category/CreateUpdateCategory/CategoryContext';
import PageBreadcrumb from '@components/common/PageBreadCrumb';
import FormCardWrapper from '@components/Wrapper/FormCardWrapper';
import Row from '@components/Wrapper/Row';
import CategorySelector from '@pages/Vendor/Category/CreateUpdateCategory/CategorySelector';
import Input from '@components/Input';
import Button from '@components/Button/Button';
import CategoryModal from '@pages/Vendor/Category/CreateUpdateCategory/CategoryModal';
import { getProductInitialValues } from '@pages/Vendor/helper';

interface CreateProductProps {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  categoryLoading?: boolean;
}

interface ProductFormValues {
  title: string;
  price: number | null;
  discount: number | null;
  stock: number | null;
  description: string;
  parent: string | undefined;
  variants: Array<{
    variantAttributes: Record<string, string[]>;
    sku: string;
    price: number | null;
    stock: number | null;
    images: any;
    isActive: boolean;
  }>;
}

const CreateProduct: React.FC<CreateProductProps> = ({
  isOpen,
  openModal,
  closeModal,
  categoryLoading = false,
}) => {
  const { selectedCategory, resetCategory } = useCategoryContext();

  const showSelectedCategory =
    !!selectedCategory && (selectedCategory.children?.length ?? 0) === 0;

  const { categoryVariants, variantLoading } = useCategoryVariants(
    selectedCategory?.categoryId
  );

  const formik = useFormik<ProductFormValues>({
    enableReinitialize: true,
    initialValues: getProductInitialValues({
      categoryVariants,
      selectedCategory,
    }),
    validationSchema: undefined,
    onSubmit: (values) => {
      console.log('Form submitted with values:', values);
      // Handle form submission
    },
  });

  const { handleSubmit, handleChange, values, setFieldValue } = formik;
  console.log('🚀 ~ CreateProduct ~ values:', values);

  return (
    <>
      <PageBreadcrumb pageTitle="Create Product" />
      <FormCardWrapper title="Add New Product">
        <form onSubmit={handleSubmit}>
          <Row column={4} className="mb-4 ml-auto">
            <CategorySelector
              selectedCategory={selectedCategory}
              showSelectedCategory={showSelectedCategory}
              openModal={openModal}
              resetCategory={resetCategory}
            />
          </Row>

          {/* VARIANT SECTION */}
          {categoryVariants && categoryVariants.length > 0 && (
            <VariantSelection
              categoryVariants={categoryVariants}
              setFieldValue={setFieldValue}
              values={values}
            />
          )}

          <Row column={2}>
            <Input
              type="text"
              name="title"
              id="title"
              placeholder="Enter product title"
              label="Product Title"
              onChange={handleChange}
              value={values.title}
              formik={formik}
              isRequired
            />
            <Input
              type="number"
              name="price"
              id="price"
              placeholder="Enter product price (in Rs.)"
              label="Enter Price"
              onChange={handleChange}
              value={values.price}
              formik={formik}
              isRequired
            />
          </Row>
          <Row column={2}>
            <Input
              type="number"
              name="discount"
              id="discount"
              placeholder="Enter discount percentage (%)"
              label="Product Discount"
              onChange={handleChange}
              value={values.discount}
              formik={formik}
              isRequired
            />
            <Input
              type="number"
              name="stock"
              id="stock"
              placeholder="Enter product quantity in stock"
              label="Enter stock quantity"
              onChange={handleChange}
              value={values.stock}
              formik={formik}
              isRequired
            />
          </Row>
          <Input
            type="textarea"
            name="description"
            id="description"
            placeholder="Enter product description"
            label="Description"
            onChange={handleChange}
            value={values.description}
            formik={formik}
            isRequired
          />

          <Button
            type="submit"
            variant="primary"
            text="Submit"
            rounded="full"
            className="mt-2"
            icon={<ArrowRight className="w-5 h-5" />}
          />
        </form>
      </FormCardWrapper>

      <CategoryModal
        isOpen={isOpen}
        closeModal={closeModal}
        categoryLoading={categoryLoading}
      />
    </>
  );
};

export default CreateProduct;
