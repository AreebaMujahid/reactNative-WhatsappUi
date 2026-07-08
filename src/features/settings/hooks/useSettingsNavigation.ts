import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '@/hooks/useAuth';
import {
  SETTINGS_FOOTER_TEXT,
  SETTINGS_MENU_SECTIONS,
  SETTINGS_PROFILE_FALLBACK,
} from '../data/settingsMenu';
import type { SettingsRoute, SettingsScreenData } from '../types/settings.types';
import type { SettingsStackParamList } from '@/types/navigation';

type SettingsNavigationProp = NativeStackNavigationProp<SettingsStackParamList>;

export const useSettingsScreenData = (): SettingsScreenData => {
  const { user } = useAuth();

  return useMemo(
    () => ({
      profile: {
        name: user?.name ?? SETTINGS_PROFILE_FALLBACK.name,
        subtitle: user?.email ?? SETTINGS_PROFILE_FALLBACK.subtitle,
        avatarUri: user?.avatar,
      },
      sections: SETTINGS_MENU_SECTIONS,
      footerText: SETTINGS_FOOTER_TEXT,
    }),
    [user],
  );
};

export const useSettingsNavigation = () => {
  const navigation = useNavigation<SettingsNavigationProp>();

  const navigateToRoute = useCallback(
    (route: SettingsRoute) => {
      navigation.navigate(route);
    },
    [navigation],
  );

  const navigateToProfile = useCallback(() => {
    navigation.navigate('Account');
  }, [navigation]);

  return { navigateToRoute, navigateToProfile };
};
