import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import { ArrowRight, Trash2 } from 'lucide-react';
import clsx from 'clsx';

import PageBreadcrumb from '@components/common/PageBreadCrumb';
import FormCardWrapper from '@components/Wrapper/FormCardWrapper';
import Input from '@components/Input';
import Button from '@components/Button/Button';
import Row from '@components/Wrapper/Row';
import Switch from '@components/Input/Switch';

import { getFormikErrorMessage } from '@utils/helpers';
import { useToggle } from '@hooks/common/useToggle';

import CategoryModal from './CategoryModal';
import { useCategoryContext } from './CategoryContext';
import CategorySelector from './CategorySelector';

import TemplateSection from './TemplateSection';
import {
  useCategorySubmit,
  useCategoryValidationSchema,
} from '@pages/Vendor/hooks/categoryHooks';

export type ToggleState = {
  isVariant: boolean;
  isSpecification: boolean;
};

export interface variant {
  name: string;
  type?: string;
  options: string[];
  isRequired: boolean;
  displayOrder: number;
}

export interface CategoryFormValues {
  name: string;
  description: string;
  media: File | null;
  hasVariant?: boolean;
  variantTemplates?: variant[];
  specificationTemplates?: variant[];
  parent?: string;
  categoryId?: number;
}

interface CreateCategoryProps {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  categoryLoading?: boolean;
  formData: CategoryFormValues;
}

export const createEmptyTemplate = (): variant => ({
  name: '',
  options: [],
  displayOrder: 1,
  isRequired: true,
  type: 'select',
});

const CreateCategory: React.FC<CreateCategoryProps> = ({
  isOpen,
  openModal,
  closeModal,
  categoryLoading = false,
  formData,
}) => {
  const { selectedCategory, resetCategory } = useCategoryContext();

  const { onSubmit, isLoading, updateCategoryLoading } = useCategorySubmit({
    categoryId: formData?.categoryId,
    resetCategory,
  });

  // when category is selected
  useEffect(() => {
    if (showSelectedCategory || formData?.variantTemplates?.length) {
      onToggle('isVariant');
    }
  }, [selectedCategory, formData]);

  const showSelectedCategory =
    !!selectedCategory && (selectedCategory.children?.length ?? 0) === 0;

  const { toggle, onToggle, setOff } = useToggle<ToggleState>({
    isVariant: false,
    isSpecification: false,
  });

  const validationSchema = useCategoryValidationSchema(toggle);

  const initialValues: CategoryFormValues = {
    name: formData?.name || '',
    description: formData?.description || '',
    media: null,
    // ...(toggle.isVariant && { variantTemplates: [createEmptyTemplate()] }),

    // ...(formData &&
    //   formData?.variantTemplates &&
    //   formData?.variantTemplates.length > 0 && {
    //     variantTemplates: formData?.variantTemplates,
    //   }),

    ...(formData?.variantTemplates?.length
      ? { variantTemplates: formData.variantTemplates }
      : toggle.isVariant && { variantTemplates: [createEmptyTemplate()] }),

    ...(toggle.isSpecification && {
      specificationTemplates: [createEmptyTemplate()],
    }),

    ...(showSelectedCategory && { parent: selectedCategory?._id }),
  };

  const formik = useFormik<CategoryFormValues>({
    enableReinitialize: true,
    initialValues,
    validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit,
  });
  const { handleSubmit, handleChange, values, errors, touched, setFieldValue } =
    formik;
  console.log('🚀 ~ CreateCategory ~ errors:', errors);

  const addMoreVariant = (key: keyof CategoryFormValues) => {
    const currentList = values[key] as variant[] | undefined;

    const newVariant: variant = {
      name: '',
      options: [],
      displayOrder: (currentList?.length || 0) + 1,
      isRequired: true,
      type: 'select',
    };

    setFieldValue(key, [...(currentList || []), newVariant]);
  };

  const removeVariant = (key: keyof CategoryFormValues, index: number) => {
    const currentVariants = values[key] as variant[] | undefined;

    const filteredVariants = (currentVariants || []).filter(
      (_: any, variantIndex: number) => index !== variantIndex
    );

    setFieldValue(key, filteredVariants);
  };

  return (
    <>
      <PageBreadcrumb pageTitle="Category" />
      <FormCardWrapper
        title={!!formData ? 'Update category' : 'Add new category'}
        className="max-w-full"
      >
        <form onSubmit={handleSubmit}>
          {!formData && (
            <Row column={2} className="mb-4">
              {/* <div
                onClick={openModal}
                className={clsx(
                  'flex items-center justify-between px-4 py-2 rounded-lg border shadow-sm cursor-pointer transition',
                  showSelectedCategory
                    ? 'bg-primary-50 border-primary-200 hover:bg-primary-100'
                    : 'bg-gray-50 border-gray-300 hover:bg-gray-100'
                )}
              >
                <span
                  className={clsx(
                    'text-base font-medium',
                    showSelectedCategory ? 'text-primary-800' : 'text-gray-500'
                  )}
                >
                  {showSelectedCategory
                    ? selectedCategory?.name
                    : 'Select Category'}
                </span>
                {showSelectedCategory && (
                  <Trash2
                    className="h-5 w-5 text-red-500 cursor-pointer hover:text-red-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      resetCategory?.();
                      setOff('isVariant');
                    }}
                  />
                )}
              </div> */}

              <CategorySelector
                selectedCategory={selectedCategory}
                showSelectedCategory={!!selectedCategory}
                openModal={openModal}
                resetCategory={resetCategory}
                formik={formik}
              />
            </Row>
          )}

          <Row className="" column={2}>
            <Input
              type="text"
              name="name"
              id="name"
              placeholder="Enter category name"
              label="Category Name"
              onChange={handleChange}
              value={values.name}
              formik={formik}
              isRequired
              errorMessage={getFormikErrorMessage('name', errors, touched)}
            />
          </Row>
          {/* Variant section */}
          {toggle.isVariant && (
            <TemplateSection
              title="Variants"
              values={values.variantTemplates || []}
              baseName="variantTemplates"
              setFieldValue={setFieldValue}
              formik={formik}
              addTemplate={addMoreVariant}
              removeVariant={removeVariant}
            />
          )}
          <Row column={2}>
            <Input
              id="media"
              name="media"
              type="file"
              label="Category Image"
              placeholder="Select a image for category"
              formik={formik}
              onChange={(e) => {
                const file = e.currentTarget.files?.[0];
                setFieldValue('media', file || null);
              }}
              isRequired
              errorMessage={getFormikErrorMessage('media', errors, touched)}
            />
            {showSelectedCategory && (
              <Switch
                label="Specification Templates"
                defaultChecked={toggle.isSpecification}
                onChange={() => onToggle('isSpecification')}
                isChecked={toggle.isSpecification}
              />
            )}
          </Row>

          {/* Specifications */}
          {toggle.isSpecification && (
            <TemplateSection
              title="Specifications"
              values={values.specificationTemplates || []}
              baseName="specificationTemplates"
              setFieldValue={setFieldValue}
              formik={formik}
              addTemplate={addMoreVariant}
              removeVariant={removeVariant}
            />
          )}
          <Input
            type="textarea"
            name="description"
            id="description"
            placeholder="Enter category description"
            label="Description"
            onChange={handleChange}
            value={values.description}
            formik={formik}
            errorMessage={getFormikErrorMessage('description', errors, touched)}
            isRequired
          />
          <Button
            type="submit"
            loading={!formData ? isLoading : updateCategoryLoading}
            variant="primary"
            text={!formData ? 'Submit' : 'Update'}
            className="mt-2"
            icon={<ArrowRight className="w-5 h-5" />}
            rounded="full"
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

export default CreateCategory;
