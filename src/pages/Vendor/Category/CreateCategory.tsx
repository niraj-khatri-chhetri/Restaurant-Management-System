import React from 'react';
import { useFormik, FormikHelpers } from 'formik';
import * as Yup from 'yup';

import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button/Button';
import { ArrowRight } from 'lucide-react';
import { useCreateCategoryMutation } from '../../../store/vendor/product';
import { handleApiRequest } from '../../../utils/apiHandlers';
import Row from '../../../components/Wrapper/Row';
import Switch from '../../../components/Input/Switch';

interface CategoryFormValues {
  name: string;
  description: string;
  media: File | null;
}

// Yup validation schema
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
});

const CreateCategory = () => {
  const [updateCategory, { isLoading }] = useCreateCategoryMutation();

  const initialValues: CategoryFormValues = {
    name: '',
    description: '',
    media: null,
  };

  const onSubmit = async (
    values: CategoryFormValues,
    { resetForm }: FormikHelpers<CategoryFormValues>
  ) => {
    await handleApiRequest(() => updateCategory(values).unwrap(), {
      successMessage: 'Category created successfully!',
      errorMessage: 'Failed to create category. Please try again.',
      onSuccess: () => resetForm(),
    });
  };

  const formik = useFormik<CategoryFormValues>({
    enableReinitialize: true,
    initialValues,
    validationSchema,
    onSubmit,
  });

  const { handleSubmit, handleChange, values, errors, touched, setFieldValue } =
    formik;

  const showErrorMessage = (name: keyof CategoryFormValues) => {
    return !!touched?.[name] && !!errors?.[name] ? errors[name] : undefined;
  };

  const handleSwitchChange = (checked: boolean) => {
    console.log('Switch is now:', checked ? 'ON' : 'OFF');
  };

  return (
    <>
      <PageBreadcrumb pageTitle="Category" />
      <FormCardWrapper title="Add New Category" className="max-w-xl">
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
              errorMessage={showErrorMessage('name')}
            />

            <Switch
              label="Has Variant"
              defaultChecked={true}
              onChange={handleSwitchChange}
            />
          </Row>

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
            errorMessage={showErrorMessage('media')}
          />
          <Input
            type="textarea"
            name="description"
            id="description"
            placeholder="Enter category description"
            label="Description"
            onChange={handleChange}
            value={values.description}
            formik={formik}
            errorMessage={showErrorMessage('description')}
            isRequired
          />

          <Button
            type="submit"
            loading={isLoading}
            variant="primary"
            text="Submit"
            className="w-full mt-2"
            icon={<ArrowRight className="w-5 h-5" />}
          />
        </form>
      </FormCardWrapper>
    </>
  );
};

export default CreateCategory;
