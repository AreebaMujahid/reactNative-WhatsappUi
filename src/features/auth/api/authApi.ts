import axiosInstance from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/constants';
import type { ApiResponse, LoginCredentials, RegisterCredentials, User } from '@/types';

export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const { data } = await axiosInstance.post<
      ApiResponse<{ user: User; accessToken: string; refreshToken: string }>
    >(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return data;
  },

  register: async (credentials: RegisterCredentials) => {
    const { data } = await axiosInstance.post<
      ApiResponse<{ user: User; accessToken: string; refreshToken: string }>
    >(API_ENDPOINTS.AUTH.REGISTER, credentials);
    return data;
  },

  logout: async () => {
    const { data } = await axiosInstance.post<ApiResponse<null>>(
      API_ENDPOINTS.AUTH.LOGOUT,
    );
    return data;
  },

  getProfile: async () => {
    const { data } = await axiosInstance.get<ApiResponse<User>>(
      API_ENDPOINTS.AUTH.PROFILE,
    );
    return data;
  },
};
