declare module 'react-native-config' {
  export interface NativeConfig {
    API_BASE_URL?: string;
    API_TIMEOUT?: string;
    APP_VERSION?: string;
    ENV?: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
