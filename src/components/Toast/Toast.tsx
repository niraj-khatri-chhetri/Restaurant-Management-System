import { toast, ToastOptions, ToastPosition, Theme } from 'react-toastify';

type ToastTypeParams = {
  message: string;
  position?: ToastPosition;
  theme?: Theme;
  autoClose?: number;
};

const defaultOptions = {
  position: 'bottom-right' as ToastPosition,
  theme: 'light' as Theme,
  autoClose: 3000,
};

const Toast = {
  success: ({
    message,
    position = defaultOptions.position,
    theme = defaultOptions.theme,
    autoClose = defaultOptions.autoClose,
  }: ToastTypeParams) =>
    toast.success(message, {
      position,
      autoClose,
      theme,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
    }),

  error: ({
    message,
    position = defaultOptions.position,
    theme = defaultOptions.theme,
    autoClose = defaultOptions.autoClose,
  }: ToastTypeParams) =>
    toast.error(message, {
      position,
      autoClose,
      theme,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
    }),
};

export default Toast;
