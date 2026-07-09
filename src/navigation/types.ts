import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type {
  AuthStackParamList,
  MainTabParamList,
  MainTabScreenProps,
  RootStackParamList,
  SettingsStackParamList,
} from '@/types/navigation';

export type {
  AuthStackParamList,
  MainTabParamList,
  RootStackParamList,
  SettingsStackParamList,
} from '@/types/navigation';

export type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;
export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;
export type HomeScreenProps = Record<string, never>;
export type ProfileScreenProps = Record<string, never>;
export type SettingsMainScreenProps = CompositeScreenProps<
  NativeStackScreenProps<SettingsStackParamList, 'SettingsMain'>,
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Settings'>,
    NativeStackScreenProps<RootStackParamList>
  >
>;
export type SettingsScreenProps = SettingsMainScreenProps;
export type SettingsDetailScreenProps = NativeStackScreenProps<
  SettingsStackParamList,
  Exclude<keyof SettingsStackParamList, 'SettingsMain'>
>;
export type CallsScreenProps = MainTabScreenProps<'Calls'>;
