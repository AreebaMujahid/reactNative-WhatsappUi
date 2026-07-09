import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SettingsNavigator } from './SettingsNavigator';
import { PlaceholderTabScreen } from './PlaceholderTabScreen';
import { CallsScreen } from '@/features/calls';
import { colors } from '@/theme';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, string> = {
  Status: 'circle-outline',
  Calls: 'phone-outline',
  Camera: 'camera-outline',
  Chats: 'message-text-outline',
  Settings: 'cog-outline',
};

const renderTabIcon = (
  routeName: keyof MainTabParamList,
  color: string,
  size: number,
) => <Icon name={TAB_ICONS[routeName]} size={size} color={color} />;

export const MainNavigator = () => (
  <Tab.Navigator
    initialRouteName="Settings"
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.tabActive,
      tabBarInactiveTintColor: colors.tabInactive,
      tabBarStyle: { backgroundColor: colors.surface },
      tabBarIcon: ({ color, size }) => renderTabIcon(route.name, color, size),
    })}>
    <Tab.Screen name="Status" component={PlaceholderTabScreen} />
    <Tab.Screen name="Calls" component={CallsScreen} />
    <Tab.Screen name="Camera" component={PlaceholderTabScreen} />
    <Tab.Screen name="Chats" component={PlaceholderTabScreen} />
    <Tab.Screen
      name="Settings"
      component={SettingsNavigator}
      options={{ headerShown: false }}
    />
  </Tab.Navigator>
);
