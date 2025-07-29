import React from 'react';
import { useFormik, FormikValues } from 'formik';
import * as Yup from 'yup';

import Row from '../../../components/Wrapper/Row';
import Button from '../../../components/Button/Button';
import { useStepperContext } from '../../../context/StepperContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import FormCardWrapper from '../../../components/Wrapper/FormCardWrapper';
import Input from '../../../components/Input';
import { useUpdateDocumentsMutation } from '../../../store/vendor/auth';
import Toast from '../../../components/Toast/Toast';

const UpdateDocuments = () => {
  const { goBack, goNext } = useStepperContext();

  const [updateDocuments, { isLoading }] = useUpdateDocumentsMutation();

  const validationSchema = Yup.object().shape({
    pan_certificate: Yup.mixed().required('Required'),
    business_registration: Yup.mixed().required('Required'),

    // vat_certificate: Yup.mixed().required('Required'),

    // owner_nid_front: Yup.mixed().required('Required'),
    // owner_nid_back: Yup.mixed().required('Required'),
    // bank_cheque_copy: Yup.mixed().required('Required'),
    // ward_authorized_letter: Yup.mixed().required('Required'),
  });

  const formik = useFormik<FormikValues>({
    initialValues: {
      user_id: '6874b0726841953b532fa5a5',
      // business_name: 'Code Inspire Pvt Ltd',
      vendor: {
        business_license: 'LIC-123456',
        tax_id: 'TAX-123456',
        business_registration: '',
        pan_certificate: '',
        // vat_certificate: '',
        // owner_nid_front: '',
        // owner_nid_back: '',
        // bank_cheque_copy: '',
        // ward_authorized_letter: '',
      },
    },
    validationSchema,
    onSubmit: async (values) => {
      console.log('🚀 ~ UpdateDocuments ~ values:', values);
      try {
        const result = await updateDocuments(values).unwrap();
        console.log('🚀 ~ UpdateDocuments ~ result:', result);
        Toast.success({ message: 'Documents updated successfully!' });
        // Proceed to the next step after successful update
        goNext();
      } catch (error) {
        Toast.error({ message: 'Failed to update documents.' });
        console.error('Error updating documents:', error);
      }
    },
  });

  const { handleSubmit, setFieldValue, errors, values, touched } = formik;
  console.log('🚀 ~ UpdateDocuments ~ values:', values);

  const documentFields = [
    { id: 'vendor.business_registration', label: 'Business Registration' },
    { id: 'vendor.vat_certificate', label: 'VAT Certificate' },
    { id: 'vendor.owner_nid_front', label: "Owner's NID Front" },
    { id: 'vendor.owner_nid_back', label: "Owner's NID Back" },
    { id: 'vendor.bank_cheque_copy', label: 'Bank Cheque Copy' },
    { id: 'vendor.ward_authorized_letter', label: 'Ward Authorized Letter' },
    { id: 'vendor.pan_certificate', label: 'PAN Certificate' },
  ];

  return (
    <FormCardWrapper title="Upload Documents">
      <form onSubmit={handleSubmit}>
        <Row column={2}>
          {documentFields.map((field) => (
            <Input
              key={field.id}
              id={field.id}
              name={field.id}
              type="file"
              label={field.label}
              placeholder="Select a file"
              formik={formik}
              onChange={(e) => {
                const file = e.currentTarget.files?.[0];
                setFieldValue(field.id, file);
              }}
              errorMessage={
                touched[field.id] && errors[field.id]
                  ? (errors[field.id] as string)
                  : ''
              }
            />
          ))}
        </Row>

        <div className="flex justify-end ml-auto items-center">
          <Row column={2}>
            <Button
              text="Back"
              type="button"
              variant="secondary"
              size="md"
              rounded="full"
              onClick={goBack}
              className="mt-4"
              icon={<ArrowLeft className="w-4 h-4" />}
              iconPosition="left"
            />
            <Button
              text="Next"
              type="submit"
              variant="primary"
              loading={isLoading}
              size="md"
              rounded="full"
              className="mt-4"
              icon={<ArrowRight className="w-4 h-4" />}
            />
          </Row>
        </div>
      </form>
    </FormCardWrapper>
  );
};

export default UpdateDocuments;
