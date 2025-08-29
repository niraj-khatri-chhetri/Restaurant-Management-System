import React, { useEffect, useState } from 'react';

import { useFormik } from 'formik';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { useCategoryVariants } from '@hooks/api/useCategoryVariants';
import VariantSelector from './VariantSelector';
import { useCategoryContext } from '@pages/Vendor/Category/CreateUpdateCategory/CategoryContext';
import PageBreadcrumb from '@components/common/PageBreadCrumb';
import FormCardWrapper from '@components/Wrapper/FormCardWrapper';
import Row from '@components/Wrapper/Row';
import CategorySelector from '@pages/Vendor/Category/CreateUpdateCategory/CategorySelector';
import Input from '@components/Input';
import Button from '@components/Button/Button';
import CategoryModal from '@pages/Vendor/Category/CreateUpdateCategory/CategoryModal';
import { getProductInitialValues } from '@pages/Vendor/helper';
import SectionWrapper from '@components/Wrapper/SectionWrapper';
import { ProductFormValues } from 'types/product';
import { useCreateProductMutation } from '@store/vendor/product';
import { handleApiRequest } from '@utils/apiHandlers';
import ProductStepper from './ProductStepper';
import ProductInfoSection from './ProductInfoSection';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@store/store';
import { goToStep } from '@store/stepper/productStepper';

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

  const showSelectedCategory =
    !!selectedCategory && (selectedCategory.children?.length ?? 0) === 0;

  const { categoryVariants } = useCategoryVariants(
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
      const requestFn = () => createProduct(values);
      const options = {
        successMessage: 'Product successfully created',
        errorMessage: 'Product creation failed. Please try again',
        onSuccess: (data: any) => console.log('PRODUCT', data),
      };

      handleApiRequest(requestFn, options);
    },
  });

  const { handleSubmit, values, setFieldValue } = formik;
  console.log('🚀 ~ CreateProduct ~ values:', values);

  return (
    <>
      <PageBreadcrumb pageTitle="Create Product" />

      <div className="grid grid-cols-[3fr_1fr] gap-6">
        <FormCardWrapper title="Add New Product">
          <form onSubmit={handleSubmit}>
            {currentStep === 1 && (
              <>
                <div className="mb-4 ml-auto">
                  <CategorySelector
                    selectedCategory={selectedCategory}
                    showSelectedCategory={showSelectedCategory}
                    openModal={openModal}
                    resetCategory={resetCategory}
                  />
                </div>

                {/* VARIANT SECTION */}
                {categoryVariants && categoryVariants.length > 0 && (
                  <VariantSelector
                    categoryVariants={categoryVariants}
                    setFieldValue={setFieldValue}
                    values={values}
                  />
                )}
              </>
            )}

            {currentStep === 2 && <ProductInfoSection formik={formik} />}

            <div className="flex items-center justify-end gap-4">
              {currentStep > 1 && currentStep < 3 && (
                <Button
                  type="button"
                  variant="secondary"
                  text="Back"
                  rounded="full"
                  iconPosition="left"
                  onClick={() => dispatch(goToStep(currentStep - 1))}
                  icon={<ArrowLeft className="w-5 h-5" />}
                />
              )}
              {currentStep === 3 ? (
                <Button
                  type="submit"
                  variant="primary"
                  text="Submit"
                  rounded="full"
                  loading={isLoading}
                  icon={<ArrowRight className="w-5 h-5" />}
                />
              ) : (
                <Button
                  type="button"
                  variant="primary"
                  rounded="full"
                  text="Next"
                  onClick={() => dispatch(goToStep(currentStep + 1))}
                  icon={<ArrowRight className="w-5 h-5" />}
                />
              )}
            </div>
          </form>
        </FormCardWrapper>

        {/* Stepper Section */}
        <div className="flex ">
          <ProductStepper />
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
