import React from 'react';
import { useFormik } from 'formik';
import SectionWrapper from '@components/Wrapper/SectionWrapper';
import Row from '@components/Wrapper/Row';
import Input from '@components/Input';
import { ProductFormValues } from 'types/product';

interface ProductInfoSectionProps {
  formik: ReturnType<typeof useFormik<ProductFormValues>>;
}

const ProductInfoSection: React.FC<ProductInfoSectionProps> = ({ formik }) => {
  const { values, handleChange, setFieldValue } = formik;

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
        />

        {/* price */}
        <Input
          type="number"
          name={`variants[0].price`}
          id={`variants[0].price`}
          placeholder="Enter price (Npr.)"
          label="price"
          onChange={handleChange}
          value={values?.variants?.[0].variantAttributes?.price}
          formik={formik}
          isRequired
        />

        {/* stock */}
        <Input
          type="number"
          name={`variants[0].stock`}
          id={`variants[0].stock`}
          placeholder="Enter stock (quantity)"
          label="Stock"
          onChange={handleChange}
          value={values?.variants?.[0].variantAttributes?.stock}
          formik={formik}
          isRequired
        />

        <Input
          type="text"
          name={`variants[0].sku`}
          id={`variants[0].sku`}
          placeholder="Enter Stock Keeping Unit"
          label="SKU"
          onChange={handleChange}
          value={values?.variants?.[0].variantAttributes?.sku}
          formik={formik}
          isRequired
        />

        {/* images */}
        <Input
          id={`variants[0].images`}
          name={`variants[0].images`}
          type="file"
          label="Image"
          placeholder="Select a image for product"
          formik={formik}
          onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            setFieldValue(`variants[0].images`, file || null);
          }}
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
    </SectionWrapper>
  );
};

export default ProductInfoSection;
