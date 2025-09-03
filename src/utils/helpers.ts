import { FormikProps } from 'formik';
import Toast from '../components/Toast/Toast';
import { FormikErrors, FormikTouched, getIn } from 'formik';

// export const createFormData = (data: Record<string, any>): FormData => {
//   const formData = new FormData();
//   Object.entries(data).forEach(([key, value]) => {
//     formData.append(key, value);
//   });
//   return formData;
// };

/**
 * Converts an object into FormData.
 * Handles nested objects/arrays via JSON.stringify
 */
export const createFormData = (data: Record<string, any>): FormData => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value === null || value === undefined) return;

    if (
      typeof value === 'object' &&
      !(value instanceof File) &&
      !(value instanceof Blob)
    ) {
      // stringify objects/arrays except File/Blob
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, value);
    }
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

//Formik error helper

export function getFormikErrorMessage<T>(
  name: string,
  errors: FormikErrors<T>,
  touched: FormikTouched<T>
): string | undefined {
  const error = getIn(errors, name);
  const isTouched = getIn(touched, name);

  if (!isTouched || !error) return undefined;

  if (typeof error === 'string') return error;

  if (Array.isArray(error) && typeof error[0] === 'string') {
    return error[0];
  }

  return undefined;
}

export function isEmptyObject(
  obj: Record<string, any> | null | undefined
): boolean {
  if (obj == null) return true;
  if (typeof obj !== 'object') return true;
  return Object.keys(obj).length === 0;
}
