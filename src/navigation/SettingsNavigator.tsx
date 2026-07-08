import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SettingsScreen, SettingsDetailScreen } from '@/features/settings';
import { SETTINGS_ROUTE_TITLES } from '@/features/settings/data/settingsMenu';
import { colors } from '@/theme';
import type { SettingsStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

const DETAIL_SCREENS = Object.entries(SETTINGS_ROUTE_TITLES) as Array<
  [keyof typeof SETTINGS_ROUTE_TITLES, string]
>;

export const SettingsNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.screenBackground },
      headerTintColor: colors.tabActive,
      headerTitleStyle: { color: colors.text, fontWeight: '600' },
      headerShadowVisible: false,
      contentStyle: { backgroundColor: colors.screenBackground },
    }}>
    <Stack.Screen
      name="SettingsMain"
      component={SettingsScreen}
      options={{ headerShown: false }}
    />
    {DETAIL_SCREENS.map(([route, title]) => (
      <Stack.Screen
        key={route}
        name={route}
        component={SettingsDetailScreen}
        options={{ title }}
      />
    ))}
  </Stack.Navigator>
);
