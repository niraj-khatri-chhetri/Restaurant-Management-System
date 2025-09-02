import Input from '@components/Input';
import Row from '@components/Wrapper/Row';
import SectionWrapper from '@components/Wrapper/SectionWrapper';
import { getFormikErrorMessage } from '@utils/helpers';
import { useFormik } from 'formik';
import React from 'react';
import { ProductFormValues } from 'types/product';

interface ProductInfoSectionProps {
  formik: ReturnType<typeof useFormik<ProductFormValues>>;
}

const ProductInfoSection: React.FC<ProductInfoSectionProps> = ({ formik }) => {
  const { values, handleChange, touched, errors } = formik;

  return (
    <SectionWrapper
      className="lg:p-6 p-4 border rounded-2xl bg-white dark:bg-gray-800"
      title="Product Info"
    >
      <Row column={2}>
        <Input
          type="text"
          name="title"
          id="title"
          placeholder="Enter product title"
          label="Title"
          onChange={handleChange}
          value={values.title}
          formik={formik}
          isRequired
          errorMessage={getFormikErrorMessage(
            'title',
            formik.errors,
            formik.touched
          )}
        />

        <Input
          type="number"
          name="discount"
          id="discount"
          placeholder="Enter discount percentage (%)"
          label="Discount"
          onChange={handleChange}
          value={values.discount}
          formik={formik}
          isRequired
          errorMessage={getFormikErrorMessage(
            'discount',
            formik.errors,
            formik.touched
          )}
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
        errorMessage={getFormikErrorMessage(
          'description',
          formik.errors,
          formik.touched
        )}
      />
    </SectionWrapper>
  );
};

export default ProductInfoSection;
