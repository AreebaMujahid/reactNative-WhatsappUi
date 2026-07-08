import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { SETTINGS_ROUTE_TITLES } from '../data/settingsMenu';
import { colors, spacing, typography } from '@/theme';
import type { SettingsStackParamList } from '@/types/navigation';

export const SettingsDetailScreen: React.FC = () => {
  const route = useRoute<RouteProp<SettingsStackParamList>>();
  const title =
    route.name in SETTINGS_ROUTE_TITLES
      ? SETTINGS_ROUTE_TITLES[route.name as keyof typeof SETTINGS_ROUTE_TITLES]
      : route.name;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>This screen is ready for implementation.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.screenBackground,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
