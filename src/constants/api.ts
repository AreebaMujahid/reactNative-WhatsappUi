import Config from 'react-native-config';

export const API_CONFIG = {
  BASE_URL: Config.API_BASE_URL ?? 'https://api.example.com',
  TIMEOUT: Number(Config.API_TIMEOUT ?? 30000),
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile',
  },
} as const;
