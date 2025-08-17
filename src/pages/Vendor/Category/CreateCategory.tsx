import React, { useCallback, useState } from 'react';
import { useFormik, FormikHelpers } from 'formik';
import * as Yup from 'yup';

import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button/Button';
import { ArrowRight, Plus } from 'lucide-react';
import { handleApiRequest } from '../../../utils/apiHandlers';
import Row from '../../../components/Wrapper/Row';
import Switch from '../../../components/Input/Switch';
import SectionWrapper from '../../../components/Wrapper/SectionWrapper';
import { getFormikErrorMessage } from '../../../utils/helpers';
import MultiSelect from '../../../components/Input/MultiSelect';
import { useCreateCategoryMutation } from '../../../store/vendor/category';

interface variant {
  name: string;
  type?: string;
  options: string[];
  isRequired: boolean;
  displayOrder: number;
}

interface CategoryFormValues {
  name: string;
  description: string;
  media: File | null;
  hasVariant?: boolean;
  variantTemplates?: variant[];
  specificationTemplates?: variant[];
}

const CreateCategory = () => {
  const [createCategory, { isLoading }] = useCreateCategoryMutation();

  const [toggle, setToggle] = useState({
    isVariant: false,
    isSpecification: false,
  });

  const onToggle = (type = 'variant') => {
    if (!type) {
      console.error('Type is required for toggle');
    }
    if (type === 'variant') {
      setToggle((prev) => ({
        ...prev,
        isVariant: !prev.isVariant,
      }));
    }

    if (type === 'specification') {
      setToggle((prev) => ({
        ...prev,
        isSpecification: !prev.isSpecification,
      }));
    }
  };

  const validationSchema = Yup.object({
    name: Yup.string().required('Category name is required'),
    description: Yup.string()
      .min(10, 'Description must be at least 10 characters')
      .required('Description is required'),
    media: Yup.mixed<File>()
      .required('Image is required')
      .test('fileType', 'Unsupported File Format', (value) =>
        value
          ? ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(
              value.type
            )
          : false
      )
      .test('fileSize', 'File too large (max 5MB)', (value) =>
        value ? value.size <= 5 * 1024 * 1024 : false
      ),

    ...(toggle.isVariant && {
      variantTemplates: Yup.array().of(
        Yup.object({
          name: Yup.string().trim().required('Variant name is required'),

          type: Yup.string()
            .oneOf(['select', 'radio', 'checkbox'], 'Invalid variant type')
            .required('Variant type is required'),

          options: Yup.array()
            .of(Yup.string().trim().required('Option cannot be empty'))
            .min(1, 'At least one option is required'),

          isRequired: Yup.boolean().required(),

          displayOrder: Yup.number()
            .typeError('Display order must be a number')
            .integer('Display order must be an integer')
            .min(1, 'Display order must be at least 1')
            .required('Display order is required'),
        })
      ),
    }),
    // .when('hasVariant', {
    //   is: true,
    //   then: (schema) => schema.min(1, 'At least one variant is required'),
    //   otherwise: (schema) => schema.optional().nullable(),
    // }),
  });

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
  };

  const onSubmit = async (
    values: CategoryFormValues,
    { resetForm }: FormikHelpers<CategoryFormValues>
  ) => {
    const requestFn = () => createCategory(values).unwrap();

    await handleApiRequest(requestFn, {
      successMessage: 'Category created successfully!',
      errorMessage: 'Failed to create category. Please try again.',
      onSuccess: () => resetForm(),
    });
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
  console.log('🚀 ~ CreateCategory ~ values:', values);

  // const addMoreVariant = (key = 'variantTemplates') => {
  //   const newVariant = {
  //     name: '',
  //     options: [],
  //     displayOrder: (values.variantTemplates || []).length + 1,
  //     isRequired: true,
  //     type: 'select',
  //   };

  //   setFieldValue('variantTemplates', [
  //     ...(values.variantTemplates || []),
  //     newVariant,
  //   ]);
  // };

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

  return (
    <>
      <PageBreadcrumb pageTitle="Category" />
      <FormCardWrapper title="Add New Category" className="max-w-full">
        <form onSubmit={handleSubmit}>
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

            <Switch
              label="Variant"
              defaultChecked={toggle.isVariant}
              onChange={() => onToggle('variant')}
              isChecked={toggle.isVariant}
            />
          </Row>

          {/* Variant section */}

          {toggle.isVariant && (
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
                  {/* Variant Name */}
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

                  {/* Variant Options */}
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

                  {/* Is Required Toggle */}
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
            <Switch
              label="Specification Templates"
              defaultChecked={toggle.isSpecification}
              onChange={() => onToggle('specification')}
              isChecked={toggle.isSpecification}
            />
          </Row>

          {toggle.isSpecification && (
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
                    {/* specification Name */}
                    <Input
                      id={`specificationTemplate[${index}].name`}
                      name={`specificationTemplate[${index}].name`}
                      type="text"
                      placeholder="Enter specification name"
                      label="Specification Name"
                      onChange={handleChange}
                      value={specification.name}
                      formik={formik}
                      isRequired
                      errorMessage={getFormikErrorMessage(
                        `specificationTemplate[${index}].name`,
                        errors,
                        touched
                      )}
                    />

                    {/* specification Options */}
                    <MultiSelect
                      label="Specification Options"
                      options={[]} // your dynamic options here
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

                    {/* Is Required Toggle */}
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
    </>
  );
};

export default CreateCategory;
