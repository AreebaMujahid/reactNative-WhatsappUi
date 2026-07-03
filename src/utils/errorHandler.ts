import Toast from 'react-native-toast-message';
import type { ApiError } from '@/types';

export const getErrorMessage = (error: unknown): string => {
  if (typeof error === 'string') {
    return error;
  }

  if (error && typeof error === 'object') {
    const apiError = error as ApiError & { response?: { data?: ApiError } };
    if (apiError.response?.data?.message) {
      return apiError.response.data.message;
    }
    if (apiError.message) {
      return apiError.message;
    }
  }

  return 'An unexpected error occurred. Please try again.';
};

export const showErrorToast = (error: unknown, title = 'Error') => {
  Toast.show({
    type: 'error',
    text1: title,
    text2: getErrorMessage(error),
  });
};

export const showSuccessToast = (message: string, title = 'Success') => {
  Toast.show({
    type: 'success',
    text1: title,
    text2: message,
  });
};

export const showInfoToast = (message: string, title = 'Info') => {
  Toast.show({
    type: 'info',
    text1: title,
    text2: message,
  });
};
