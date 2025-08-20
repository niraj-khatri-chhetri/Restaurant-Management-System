import React, { useEffect } from 'react';
import { useFormik, FormikHelpers } from 'formik';
import * as Yup from 'yup';

import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button/Button';
import { ArrowRight, Trash2 } from 'lucide-react';
import { handleApiRequest } from '../../../utils/apiHandlers';
import Row from '../../../components/Wrapper/Row';
import Switch from '../../../components/Input/Switch';
import { getFormikErrorMessage } from '../../../utils/helpers';
import { useCreateCategoryMutation } from '../../../store/vendor/category';
import CategoryModal from './CategoryModal';
import { useCategoryContext } from './CategoryContext';
import { useToggle } from '../../../hooks/common/useToggle';
import {
  booleanSchema,
  descriptionSchema,
  dynamicNameSchema,
  mediaSchema,
  optionStringSchema,
} from '../../../validation/commonSchemas';
import TemplateSection from './TemplateSection';
import clsx from 'clsx';
import {
  useCategorySubmit,
  useCategoryValidationSchema,
} from './categoryHooks';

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
}

interface CreateCategoryProps {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  categoryLoading?: boolean;
}

const CreateCategory: React.FC<CreateCategoryProps> = ({
  isOpen,
  openModal,
  closeModal,
  categoryLoading = false,
}) => {
  // const [createCategory, { isLoading }] = useCreateCategoryMutation();

  const { onSubmit, isLoading } = useCategorySubmit();

  const { selectedCategory, resetCategory } = useCategoryContext();

  const showSelectedCategory =
    !!selectedCategory && (selectedCategory.children?.length ?? 0) === 0;

  const { toggle, onToggle, setOff } = useToggle<ToggleState>({
    isVariant: false,
    isSpecification: false,
  });

  // const validationSchema = Yup.object({
  //   name: dynamicNameSchema('Category name'),
  //   description: descriptionSchema,
  //   media: mediaSchema,
  //   ...(toggle.isVariant && {
  //     variantTemplates: Yup.array().of(
  //       Yup.object({
  //         name: dynamicNameSchema('Variant Name'),

  //         type: Yup.string()
  //           .oneOf(['select', 'radio', 'checkbox'], 'Invalid variant type')
  //           .required('Variant type is required'),

  //         // options: Yup.array()
  //         //   .of(Yup.string().trim().required('Option cannot be empty'))
  //         //   .min(1, 'At least one option is required'),

  //         options: optionStringSchema,

  //         isRequired: booleanSchema,

  //         displayOrder: Yup.number()
  //           .typeError('Display order must be a number')
  //           .integer('Display order must be an integer')
  //           .min(1, 'Display order must be at least 1')
  //           .required('Display order is required'),
  //       })
  //     ),
  //   }),
  // });

  const validationSchema = useCategoryValidationSchema(toggle);

  const createEmptyTemplate = (): variant => ({
    name: '',
    options: [],
    displayOrder: 1,
    isRequired: true,
    type: 'select',
  });

  const initialValues: CategoryFormValues = {
    name: '',
    description: '',
    media: null,
    ...(toggle.isVariant && { variantTemplates: [createEmptyTemplate()] }),
    ...(toggle.isSpecification && {
      specificationTemplates: [createEmptyTemplate()],
    }),
    ...(showSelectedCategory && { parent: selectedCategory?._id }),
  };

  // const onSubmit = async (
  //   values: CategoryFormValues,
  //   { resetForm }: FormikHelpers<CategoryFormValues>
  // ) => {
  //   const requestFn = () => createCategory(values).unwrap();

  //   await handleApiRequest(requestFn, {
  //     successMessage: 'Category created successfully!',
  //     errorMessage: 'Failed to create category. Please try again.',
  //     onSuccess: () => resetForm(),
  //   });
  // };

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

  // when category is selected
  useEffect(() => {
    if (showSelectedCategory) {
      onToggle('isVariant');
    }
  }, [selectedCategory]);

  return (
    <>
      <PageBreadcrumb pageTitle="Category" />
      <FormCardWrapper title="Add New Category" className="max-w-full">
        <form onSubmit={handleSubmit}>
          {/* <Row column={2} className="flex justify-between">
            <Button
              text={
                showSelectedCategory
                  ? selectedCategory?.name
                  : 'Select Category'
              }
              className="mb-4"
              variant="secondary"
              onClick={openModal}
            />

            <span
              onClick={() => {
                resetCategory?.();
                setOff('isVariant');
              }}
            >
              <Trash2 className="h-10 w-10 text-red-500 border border-red-500 p-2 rounded-md cursor-pointer" />
            </span>
          </Row> */}
          <Row column={2} className="mb-4">
            <div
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
            </div>
          </Row>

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
          {/* {toggle.isVariant && (
            <SectionWrapper
              className="p-4 shadow-sm border rounded-xl mb-6"
              title="Variants"
            >
              {(values?.variantTemplates || []).map((variant, index) => (
                <Row
                  className="mb-4 border-primary border rounded-md bg-primary-50 p-6"
                  column={2}
                  key={index}
                >
                  <Input
                    id={`variantTemplates[${index}].name`}
                    name={`variantTemplates[${index}].name`}
                    type="text"
                    placeholder="Enter variant name"
                    label="Variant Name"
                    onChange={handleChange}
                    value={variant.name}
                    formik={formik}
                    isRequired
                    errorMessage={getFormikErrorMessage(
                      `variantTemplates[${index}].name`,
                      errors,
                      touched
                    )}
                  />

                  <MultiSelect
                    label="Variant Options"
                    options={[]} // your dynamic options here
                    defaultSelected={variant.options.map((opt) => ({
                      value: opt,
                      text: opt,
                    }))}
                    onChange={(selectedOptions) => {
                      const mappedArray = selectedOptions.map(
                        (option) => option.value
                      );
                      setFieldValue(
                        `variantTemplates[${index}].options`,
                        mappedArray
                      );
                    }}
                    allowCustom={true}
                    errorMessage={getFormikErrorMessage(
                      `variantTemplates[${index}].options`,
                      errors,
                      touched
                    )}
                  />

                  <Switch
                    label="Is Required"
                    defaultChecked={variant.isRequired}
                    onChange={() => {
                      setFieldValue(
                        `variantTemplates[${index}].isRequired`,
                        !variant.isRequired
                      );
                    }}
                    isChecked={variant.isRequired}
                  />
                </Row>
              ))}

              <div className="ml-auto">
                <Button
                  type="button"
                  text="Add more"
                  variant="primary"
                  className="mt-2"
                  size="sm"
                  icon={<Plus className="w-5 h-5" />}
                  rounded="full"
                  onClick={() => addMoreVariant('variantTemplates')}
                />
              </div>
            </SectionWrapper>
          )} */}
          {toggle.isVariant && (
            <TemplateSection
              title="Variants"
              values={values.variantTemplates || []}
              baseName="variantTemplates"
              setFieldValue={setFieldValue}
              formik={formik}
              addTemplate={addMoreVariant}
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
          {/* {toggle.isSpecification && (
            <SectionWrapper
              className="p-4 bg-gray-50 border rounded-xl mb-6"
              title="specification"
            >
              {(values?.specificationTemplates || []).map(
                (specification, index) => (
                  <Row
                    className="mb-4 border-primary border rounded-md bg-primary-50 p-6"
                    column={2}
                    key={index}
                  >
                    <Input
                      id={`specificationTemplates[${index}].name`}
                      name={`specificationTemplates[${index}].name`}
                      type="text"
                      placeholder="Enter specification name"
                      label="Specification Name"
                      onChange={handleChange}
                      value={specification.name}
                      formik={formik}
                      isRequired
                      errorMessage={getFormikErrorMessage(
                        `specificationTemplates[${index}].name`,
                        errors,
                        touched
                      )}
                    />

                    <MultiSelect
                      label="Specification Options"
                      options={[]} 
                      defaultSelected={specification.options.map((opt) => ({
                        value: opt,
                        text: opt,
                      }))}
                      onChange={(selectedOptions) => {
                        const mappedArray = selectedOptions.map(
                          (option) => option.value
                        );
                        setFieldValue(
                          `specificationTemplate[${index}].options`,
                          mappedArray
                        );
                      }}
                      allowCustom={true}
                      errorMessage={getFormikErrorMessage(
                        `specificationTemplate[${index}].options`,
                        errors,
                        touched
                      )}
                    />

                    <Switch
                      label="Is Required"
                      defaultChecked={specification.isRequired}
                      onChange={() => {
                        setFieldValue(
                          `specificationTemplates[${index}].isRequired`,
                          !specification.isRequired
                        );
                      }}
                      isChecked={specification.isRequired}
                    />
                  </Row>
                )
              )}

              <div className="ml-auto">
                <Button
                  type="button"
                  text="Add more"
                  variant="primary"
                  className="mt-2"
                  size="sm"
                  icon={<Plus className="w-5 h-5" />}
                  rounded="full"
                  onClick={() => addMoreVariant('specificationTemplates')}
                />
              </div>
            </SectionWrapper>
          )} */}
          {/* Specifications */}
          {toggle.isSpecification && (
            <TemplateSection
              title="Specifications"
              values={values.specificationTemplates || []}
              baseName="specificationTemplates"
              setFieldValue={setFieldValue}
              formik={formik}
              addTemplate={addMoreVariant}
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
            loading={isLoading}
            variant="primary"
            text="Submit"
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
