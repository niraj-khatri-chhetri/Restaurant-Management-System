import React, { useEffect } from 'react';

import { useFormik } from 'formik';
import { ArrowRight } from 'lucide-react';
import * as Yup from 'yup';

import { useCategoryVariants } from '@hooks/api/useCategoryVariants';
import VariantSelector from './VariantSelector';
import { useCategoryContext } from '@pages/Vendor/Category/CreateUpdateCategory/CategoryContext';
import PageBreadcrumb from '@components/common/PageBreadCrumb';
import CategorySelector from '@pages/Vendor/Category/CreateUpdateCategory/CategorySelector';
import Button from '@components/Button/Button';
import CategoryModal from '@pages/Vendor/Category/CreateUpdateCategory/CategoryModal';
import {
  getProductInitialValues,
  getStepStatus,
} from '@pages/Vendor/helpers/formHelpers';
import { ProductFormValues } from 'types/product';
import { useCreateProductMutation } from '@store/vendor/product';
import { handleApiRequest } from '@utils/apiHandlers';
import ProductStepper from './ProductStepper';
import ProductVariantSection from './ProductVariantSection';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@store/store';
import ProductInfoSection from './ProductInfoSection';
import { validationSchemas } from '@validation/commonSchemas';
import { getFormikErrorMessage } from '@utils/helpers';
import { getProductValidationSchema } from '@pages/Vendor/validation/productValidation';
import { isVariantStateComplete } from '@pages/Vendor/helpers/productUtils';

interface CreateProductProps {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  categoryLoading?: boolean;
}

const CreateProduct: React.FC<CreateProductProps> = ({
  isOpen,
  openModal,
  closeModal,
  categoryLoading = false,
}) => {
  const dispatch = useDispatch();
  const { currentStep, steps } = useSelector(
    (state: RootState) => state.stepper
  );
  const [createProduct, { isLoading }] = useCreateProductMutation();

  const { selectedCategory, resetCategory } = useCategoryContext();
  console.log('🚀 ~ CreateProduct ~ selectedCategory:', selectedCategory);

  const showSelectedCategory =
    !!selectedCategory && (selectedCategory.children?.length ?? 0) === 0;

  const { categoryVariants } = useCategoryVariants(
    selectedCategory?.categoryId
  );

  const formik = useFormik<ProductFormValues>({
    // enableReinitialize: true,
    initialValues: getProductInitialValues({
      categoryVariants,
      selectedCategory,
    }),
    validationSchema: getProductValidationSchema(categoryVariants),
    onSubmit: (values) => {
      console.log('🚀 ~ CreateProduct ~ values:', values);
      const requestFn = () => createProduct(values);
      const options = {
        successMessage: 'Product successfully created',
        errorMessage: 'Product creation failed. Please try again',
        onSuccess: (data: any) => console.log('PRODUCT', data),
      };

      handleApiRequest(requestFn, options);
    },
  });

  const { handleSubmit, values, touched, errors, setFieldTouched } = formik;
  console.log('🚀 ~ CreateProduct ~ values:', values);

  useEffect(() => {
    if (showSelectedCategory) {
      setFieldTouched('category', false);
    }
  }, [selectedCategory]);

  // useEffect(() => {
  //   const steps = getStepStatus(values, formik.errors, formik.touched);
  //   console.log('🚀 ~ CreateProduct ~ steps:', steps);
  // }, [formik.values, formik.touched, formik.errors]);

  return (
    <>
      <PageBreadcrumb pageTitle="Create Product" />

      <div className="grid grid-cols-[4fr_1fr] gap-4">
        {/* <FormCardWrapper title="Add New Product"> */}
        {/* <div className="bg-gray-50 border rounded-md p-4 mb-4"> */}
        <form
          className=" max-h-[calc(100vh-100px)] pr-2 scrollbar-hide"
          onSubmit={handleSubmit}
        >
          <ProductInfoSection formik={formik} />

          <>
            <div className="mb-4">
              <CategorySelector
                selectedCategory={selectedCategory}
                showSelectedCategory={showSelectedCategory}
                openModal={openModal}
                resetCategory={resetCategory}
                formik={formik}
              />
            </div>

            {/* VARIANT SECTION */}
            {categoryVariants.length > 0 && selectedCategory && (
              <VariantSelector
                categoryVariants={categoryVariants}
                formik={formik}
              />
            )}
          </>

          {selectedCategory && isVariantStateComplete(values.variantState) && (
            <ProductVariantSection formik={formik} />
          )}

          <div className="flex items-center justify-end gap-4 mt-4">
            <Button
              type="submit"
              variant="primary"
              text="Submit"
              rounded="full"
              loading={isLoading}
              icon={<ArrowRight className="w-5 h-5" />}
            />
          </div>
        </form>
        {/* </div> */}
        {/* </FormCardWrapper> */}

        {/* Stepper Section */}
        <div className="relative">
          <div className="sticky top-24">
            <ProductStepper />
          </div>
        </div>
      </div>

      <CategoryModal
        isOpen={isOpen}
        closeModal={closeModal}
        categoryLoading={categoryLoading}
      />
    </>
  );
};

export default CreateProduct;
