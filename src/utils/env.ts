import Config from 'react-native-config';

export const ENV = {
  API_BASE_URL: Config.API_BASE_URL ?? 'https://api.example.com',
  API_TIMEOUT: Number(Config.API_TIMEOUT ?? 30000),
  ENV: Config.ENV ?? 'development',
  IS_DEV: (Config.ENV ?? 'development') === 'development',
} as const;
