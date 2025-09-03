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

import { getLocalStorageItem } from '../../../utils/storage';
import { validateAndProceed } from '../../../utils/helpers';

export const documentFields = [
  {
    id: 'pan_certificate',
    label: 'PAN Certificate',
    inputField: true,
    inputName: 'pan_number',
  },
  {
    id: 'business_registration',
    label: 'Business Registration',
    inputField: true,
    inputName: 'business_license',
  },
  {
    id: 'vat_certificate',
    label: 'VAT Certificate',
    inputField: true,
    inputName: 'tax_id',
  },
  {
    id: 'owner_nid_front',
    label: "Owner's NID Front",
    inputField: true,
    inputName: 'owner_nid',
  },
  { id: 'owner_nid_back', label: "Owner's NID Back" },
  { id: 'bank_cheque_copy', label: 'Bank Cheque Copy' },
  { id: 'ward_authorized_letter', label: 'Ward Authorized Letter' },
];

const UpdateDocuments = () => {
  const {
    goBack,
    goNext,
    currentStep,
    updateStatus,
    updateFormData,
    STORAGE_KEY,
    status,
  } = useStepperContext();

  const [updateDocuments, { isLoading }] = useUpdateDocumentsMutation();

  const user = getLocalStorageItem('userInfo')?.user;

  //localstorage code
  const vendorInfoString = localStorage.getItem(STORAGE_KEY);
  const vendorDocs = vendorInfoString
    ? JSON.parse(vendorInfoString)?.vendorDocuments
    : {};

  const validationSchema = Yup.object().shape({
    pan_certificate: Yup.mixed().required('Required'),
    business_registration: Yup.mixed().required('Required'),
    vat_certificate: Yup.mixed().required('Required'),
    owner_nid_front: Yup.mixed().required('Required'),
    owner_nid_back: Yup.mixed().required('Required'),
    bank_cheque_copy: Yup.mixed().required('Required'),
    ward_authorized_letter: Yup.mixed().required('Required'),
  });

  const formik = useFormik<FormikValues>({
    initialValues: {
      user_id: user?._id,
      business_license: 'LIC-123456',
      business_name: 'LIC-123456',
      tax_id: 'TAX-987654',
      business_registration: vendorDocs?.business_registration || '',
      vat_certificate: vendorDocs?.vat_certificate || '',
      owner_nid_front: vendorDocs?.owner_nid_front || '',
      owner_nid_back: vendorDocs?.owner_nid_back || '',
      bank_cheque_copy: vendorDocs?.bank_cheque_copy || '',
      ward_authorized_letter: vendorDocs?.ward_authorized_letter || '',
      pan_certificate: vendorDocs?.pan_certificate || '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const result = await updateDocuments(values).unwrap();
        Toast.success({ message: 'Documents updated successfully!' });
        goNext();

        updateStatus(currentStep, true);
        updateStatus(currentStep + 1, true);

        const objectToStore = {
          vendorDocuments: result?.data?.vendor,
        };
        updateFormData(objectToStore, true);
      } catch (error) {
        console.error('Error updating documents:', error);
        Toast.error({
          message: 'Failed to update documents. Please try again.',
        });
      }
    },
  });

  const {
    handleSubmit,
    setFieldValue,
    errors,
    values,
    touched,
    dirty,
    handleChange,
  } = formik;

  return (
    <FormCardWrapper title="Upload Documents">
      <form onSubmit={handleSubmit}>
        <Row column={2}>
          {documentFields.map((field) => {
            const existingImage = vendorDocs?.[field?.id];
            const existingImageUrl = existingImage
              ? `${import.meta.env.VITE_APP_DOMAIN}/${existingImage.replace(
                  /\\/g,
                  '/'
                )}`
              : null;

            return (
              <>
                {field?.inputField && (
                  <Input
                    id={field.id}
                    name={field?.inputName}
                    type="text"
                    label={field.label}
                    placeholder="Select a file"
                    formik={formik}
                    size="lg"
                    onChange={handleChange}
                  />
                )}
                <div key={field.id} className="flex flex-col gap-2">
                  <Input
                    id={field.id}
                    name={field.id}
                    type="file"
                    label={field.label}
                    placeholder="Select a file"
                    formik={formik}
                    previewMode={true}
                    onChange={(e) => {
                      const file = e.currentTarget.files?.[0];
                      setFieldValue(field.id, file);
                    }}
                    errorMessage={
                      touched[field.id] && errors[field.id]
                        ? (errors[field.id] as string)
                        : ''
                    }
                    existingImageUrl={
                      (typeof values[field.id] === 'string' &&
                        existingImageUrl) ||
                      undefined
                    }
                  />

                  {/* Show image preview from server if available */}
                  {/* {existingImageUrl && typeof values[field.id] === 'string' && (
                  <img
                    src={existingImageUrl}
                    alt={`${field.label} preview`}
                    className="w-20 h-20 object-cover border rounded-md"
                  />
                )} */}
                </div>
              </>
            );
          })}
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
            {!dirty ? (
              <Button
                text="Next"
                type="button"
                variant="primary"
                size="md"
                rounded="full"
                className="mt-4"
                onClick={() =>
                  validateAndProceed({
                    formik,
                    goNext,
                    updateStatus,
                    currentStep,
                  })
                }
                disabled={status[2]}
                icon={<ArrowRight className="w-4 h-4" />}
              />
            ) : (
              <Button
                text="Submit"
                type="submit"
                variant="primary"
                size="md"
                rounded="full"
                loading={isLoading}
                className="mt-4"
                disabled={!dirty || isLoading || status[2]}
                icon={<ArrowRight className="w-4 h-4" />}
              />
            )}
          </Row>
        </div>
      </form>
    </FormCardWrapper>
  );
};

export default UpdateDocuments;
