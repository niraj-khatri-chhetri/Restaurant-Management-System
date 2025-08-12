import React from 'react';
import * as Yup from 'yup';

import ProfileCardWrapper from '../../../components/Wrapper/ProfileCardWrapper';
import { useUser, useUserProfile } from '../../../hooks/api/useUser';
import { documentFields } from '../vendor/UpdateDocuments';
import { createFormData, getDocumentImageUrl } from '../../../utils/helpers';
import Image from '../../../components/Media/Image';
import { ShimmerEffect2 } from '../../../components/Loader/LoadingSpinner';
import { Modal } from '../../../components/Modal';
import { useModal } from '../../../hooks/useModal';
import { handleApiRequest } from '../../../utils/apiHandlers';
import { FormikValues, useFormik } from 'formik';
import Button from '../../../components/Button/Button';
import { ArrowRight } from 'lucide-react';
import Row from '../../../components/Wrapper/Row';
import Input from '../../../components/Input';
import { useUpdateProfileMutation } from '../../../store/vendor/profile';

const Documents = () => {
  const { userData, isLoading } = useUserProfile();
  const vendorDocs = userData?.vendor || {};

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {documentFields.map((doc) => {
        const existingImage = vendorDocs?.[doc?.id];
        const imageUrl = getDocumentImageUrl(existingImage);
        return (
          <div
            key={doc.id}
            className="flex flex-col items-start p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 shadow-sm"
          >
            <h5 className="mb-2 font-medium text-gray-800 dark:text-white/90">
              {doc.label}
            </h5>

            <Image
              imageUrl={imageUrl || ''}
              alt={doc.label}
              classes="h-52 w-full"
              hoverEffect
            />
          </div>
        );
      })}
    </div>
  );
};
// rs uploads/vendor_docs/bank_cheque_copy-1754988575459-477305876.jpg
// wk uploads/vendor_docs/bank_cheque_copy-1754996337900-776203092.jpg


const UserDocuments = () => {
  const { userData, isLoading } = useUserProfile();
  const user = useUser();
  console.log('🚀 ~ UserDocuments ~ user:', user);
  const vendorDocs = userData?.vendor || {};
  console.log('🚀 ~ UserDocuments ~ vendorDocs:', vendorDocs);

  const { isOpen, openModal, closeModal } = useModal();

  const [updateProfile, { isLoading: profileLoading }] =
    useUpdateProfileMutation();

  const initialValues = {
    user_id: user?._id,
    business_registration: vendorDocs?.business_registration || '',
    vat_certificate: vendorDocs?.vat_certificate || '',
    owner_nid_front: vendorDocs?.owner_nid_front || '',
    owner_nid_back: vendorDocs?.owner_nid_back || '',
    bank_cheque_copy: vendorDocs?.bank_cheque_copy || '',
    ward_authorized_letter: vendorDocs?.ward_authorized_letter || '',
    pan_certificate: vendorDocs?.pan_certificate || '',
  };

  const validationSchema = Yup.object().shape({
    // pan_certificate: Yup.mixed().required('Required'),
    // business_registration: Yup.mixed().required('Required'),
    // vat_certificate: Yup.mixed().required('Required'),
    // owner_nid_front: Yup.mixed().required('Required'),
    // owner_nid_back: Yup.mixed().required('Required'),
    // bank_cheque_copy: Yup.mixed().required('Required'),
    // ward_authorized_letter: Yup.mixed().required('Required'),
  });

  const formik = useFormik<FormikValues>({
    enableReinitialize: true,
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      const images = createFormData(values);
      const requestFn = () => updateProfile(images).unwrap();
      const options = {
        successMessage: 'Vendor Location updated successfully',
        errorMessage: 'Failed to update vendor location. Please try again.',
        onSuccess: () => {
          closeModal();
        },
      };
      handleApiRequest(requestFn, options);
    },
  });

  const { values, touched, errors, setFieldValue, handleChange, handleSubmit } =
    formik;

  if (isLoading) {
    return <ShimmerEffect2 />;
  }

  return (
    <ProfileCardWrapper>
      <div className="flex flex-col gap-6 lg:items-start lg:justify-between">
        <div className="flex justify-between w-full ">
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-2 lg:mb-6">
            Update documents
          </h4>

          <button
            className="flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
            onClick={openModal}
          >
            <svg
              className="fill-current"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
              />
            </svg>
            Edit
          </button>
        </div>

        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {documentFields.map((doc) => {
            const existingImage = vendorDocs?.[doc?.id];
            const imageUrl = getDocumentImageUrl(existingImage);
            return (
              <div
                key={doc.id}
                className="flex flex-col items-start p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 shadow-sm"
              >
                <h5 className="mb-2 font-medium text-gray-800 dark:text-white/90">
                  {doc.label}
                </h5>

                <Image
                  imageUrl={imageUrl || ''}
                  alt={doc.label}
                  classes="h-52 w-full"
                  hoverEffect
                />
              </div>
            );
          })}
        </div> */}

        <Documents />
      </div>

      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        className="max-w-[900px] m-4"
        title="Update Documents"
        info="Keep your business documents up-to-date"
      >
        <div className="max-h-[510px] overflow-y-auto pr-2 space-y-4 border-b">
          <form onSubmit={handleSubmit}>
            <Row column={2}>
              {documentFields.map((field) => {
                const existingImage = vendorDocs?.[field?.id];
                const existingImageUrl = getDocumentImageUrl(existingImage);
                console.log(
                  '🚀 ~ UserDocuments ~ existingImageUrl:',
                  existingImageUrl
                );

                return (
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
                        console.log('🚀 ~ file:', file);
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
                );
              })}
            </Row>
          </form>
        </div>
        <Button
          text="Submit"
          type="submit"
          variant="primary"
          size="md"
          rounded="full"
          onClick={handleSubmit}
          loading={isLoading}
          className="mt-4"
          icon={<ArrowRight className="w-4 h-4" />}
        />
      </Modal>
    </ProfileCardWrapper>
  );
};

export default UserDocuments;
