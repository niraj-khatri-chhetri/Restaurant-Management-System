import { FormikProps } from 'formik';
import Toast from '../components/Toast/Toast';

export const createFormData = (data: Record<string, any>): FormData => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    formData.append(key, value);
  });
  return formData;
};

interface ValidateAndProceedOptions<T> {
  formik: FormikProps<T>;
  goNext: () => void;
  updateStatus: (step: number, value: boolean) => void;
  currentStep: number;
}

//Multistep form validation and proceeding
export const validateAndProceed = async <T>({
  formik,
  goNext,
  updateStatus,
  currentStep,
}: ValidateAndProceedOptions<T>) => {
  const formErrors = await formik.validateForm();
  const hasErrors = Object.keys(formErrors).length > 0;

  if (hasErrors) {
    Toast.error({
      message: 'Please complete the form before proceeding.',
      position: 'top-center',
    });
  } else {
    updateStatus(currentStep, true);
    goNext();
  }
};

export function getDocumentImageUrl(path?: string | null): string | null {
  if (!path) return null;

  return `${import.meta.env.VITE_APP_DOMAIN}/${path.replace(/\\/g, '/')}`;
}
