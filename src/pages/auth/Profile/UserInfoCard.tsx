import Input from '../../../components/Input';
import { ShimmerEffect2 } from '../../../components/Loader/LoadingSpinner';
import { Modal } from '../../../components/Modal';
import { useUserProfile } from '../../../hooks/api/useUser';
import { useModal } from '../../../hooks/useModal';

import { FormikValues, useFormik } from 'formik';
import * as Yup from 'yup';
import { ArrowRight, Mail, Phone, User, UserCircle } from 'lucide-react';
import Row from '../../../components/Wrapper/Row';
import Button from '../../../components/Button/Button';

import {
  firstNameSchema,
  lastNameSchema,
  usernameSchema,
  phoneSchema,
  emailSchema,
} from '../../../validation/commonSchemas';
import { useUpdateProfileMutation } from '../../../store/vendor/profile';
import { handleApiRequest } from '../../../utils/apiHandlers';

function InfoItem({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
        {label}
      </p>
      <p className="text-sm font-medium text-gray-800 dark:text-white/90">
        {value || label}
      </p>
    </div>
  );
}

const validationSchema = Yup.object({
  firstname: firstNameSchema,
  lastname: lastNameSchema,
  phone_number: phoneSchema,
  email: emailSchema,
});

export default function UserInfoCard() {
  const { isOpen, openModal, closeModal } = useModal();
  const { userData, isLoading } = useUserProfile();

  const [updateProfile, { isLoading: profileLoading }] =
    useUpdateProfileMutation();

  const infoFields = [
    { label: 'First Name', value: userData?.firstname },
    { label: 'Last Name', value: userData?.lastname },
    { label: 'Email address', value: userData?.email },
    { label: 'Phone', value: userData?.phone_number },
    { label: 'Bio', value: userData?.user_type },
    { label: 'Business Name', value: userData?.business_name },
  ];

  const formik = useFormik<FormikValues>({
    enableReinitialize: true,
    initialValues: {
      firstname: userData?.firstname || '',
      lastname: userData?.lastname || '',
      phone_number: userData?.phone_number || null,
      email: userData?.email || '',
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      const requestFn = () => updateProfile(values).unwrap();
      const options = {
        successMessage: 'Profile updated successfully',
        errorMesage: 'Failed to update profile',
        onSuccess: () => {
          resetForm();
        },
      };

      handleApiRequest(requestFn, options);
    },
  });

  const {
    handleSubmit,
    values,
    errors,
    touched,
    setFieldValue,
    dirty,
    handleChange,
  } = formik;

  return (
    <>
      {isLoading ? (
        <ShimmerEffect2 height="h-64" />
      ) : (
        <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-2 lg:mb-6">
                Personal Information
              </h4>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-7 2xl:gap-x-32">
                {infoFields.map((field) => (
                  <InfoItem
                    key={field.label}
                    label={field.label}
                    value={field.value}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={openModal}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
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

          <Modal
            isOpen={isOpen}
            onClose={closeModal}
            className="max-w-[800px] m-4"
            title="Edit Personal Information"
            info="Update your details to keep your profile up-to-date."
          >
            <form onSubmit={handleSubmit}>
              <Row column={2}>
                <Input
                  id="firstname"
                  name="firstname"
                  type="text"
                  label="First Name"
                  onChange={handleChange}
                  placeholder="Enter your first name"
                  value={values.firstname}
                  formik={formik}
                  icon={<User className="h-5 w-5 text-gray-400" />}
                />
                <Input
                  id="lastname"
                  name="lastname"
                  type="text"
                  label="Last Name"
                  onChange={handleChange}
                  placeholder="Enter your last name"
                  value={values.lastname}
                  formik={formik}
                  icon={<User className="h-5 w-5 text-gray-400" />}
                />
              </Row>
              <Row column={2}>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  label="Email Address"
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  value={values.email}
                  formik={formik}
                  icon={<Mail className="h-5 w-5 text-gray-400" />}
                />
                <Input
                  id="phone_number"
                  name="phone_number"
                  type="number"
                  label="Phone Number"
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  value={values.phone_number}
                  formik={formik}
                  icon={<Phone className="h-5 w-5 text-gray-400" />}
                />
              </Row>

              <Button
                text="Submit"
                type="submit"
                variant="primary"
                rounded="full"
                loading={profileLoading}
                icon={<ArrowRight className="w-4 h-4" />}
              />
            </form>
          </Modal>
        </div>
      )}
    </>
  );
}
