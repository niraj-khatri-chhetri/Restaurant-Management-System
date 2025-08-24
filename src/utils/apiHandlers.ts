import Toast from '../components/Toast/Toast';

export interface ApiHandlerOptions<T> {
  successMessage?: string;
  errorMessage?: string;
  onSuccess?: (data: T) => void;
}

export interface ApiHandlerResponse<T> {
  data?: T;
  error?: unknown;
}

export const handleApiRequest = async <T>(
  request: () => Promise<T>,
  options: ApiHandlerOptions<T> = {}
): Promise<ApiHandlerResponse<T>> => {
  const { successMessage, errorMessage, onSuccess } = options;

  try {
    const data = await request();
    console.log('🚀 ~ handleApiRequest ~ data:', data);

    if (data?.error) {
      throw new Error(data?.error);
    }
    console.log('🚀 ~ handleApiRequest ~ data:', data);

    if (data?.data?.success && successMessage) {
      Toast.success({ message: successMessage });
    }

    onSuccess?.(data);

    return { data };
  } catch (error) {
    console.error('API Error:', error);

    Toast.error({
      message: errorMessage || 'Something went wrong. Please try again.',
    });

    return { error };
  }
};
