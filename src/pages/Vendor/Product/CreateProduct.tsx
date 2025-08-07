import React from 'react';
import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';
import Row from '../../../components/Wrapper/Row';
import Button from '../../../components/Button/Button';
import { FormikFormProps, useFormik } from 'formik';
import Input from '../../../components/Input';
import { ArrowRight } from 'lucide-react';

const CreateProduct = () => {
  const formik = useFormik<FormikFormProps>({
    enableReinitialize: true,
    initialValues: {},
    validationSchema: {},
    onSubmit: () => {},
  });

  const { handleSubmit, handleChange, values, errors, touched, setFieldValue } =
    formik;

  return (
    <>
      <PageBreadcrumb pageTitle="Create Product" />
      <FormCardWrapper title="Add New Product">
        <form onSubmit={handleSubmit}>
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
              name="discout"
              id="discout"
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
            className="mt-2"
            icon={<ArrowRight className="w-5 h-5" />}
          />
        </form>
      </FormCardWrapper>
    </>
  );
};

export default CreateProduct;
