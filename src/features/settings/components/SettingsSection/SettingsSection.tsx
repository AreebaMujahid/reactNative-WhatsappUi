import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Divider } from '@/components';
import { SettingsItem } from '../SettingsItem';
import type { SettingsMenuSection, SettingsRoute } from '../../types/settings.types';
import { colors, spacing } from '@/theme';

export interface SettingsSectionProps {
  section: SettingsMenuSection;
  onItemPress: (route: SettingsRoute) => void;
}

export const SettingsSection = memo<SettingsSectionProps>(({ section, onItemPress }) => (
  <View style={styles.container}>
    {section.items.map((item, index) => (
      <View key={item.id}>
        <SettingsItem
          id={item.id}
          label={item.label}
          icon={item.icon}
          iconBackgroundColor={item.iconBackgroundColor}
          route={item.route}
          isLast={index === section.items.length - 1}
          onPress={onItemPress}
        />
        {index < section.items.length - 1 && <Divider inset />}
      </View>
    ))}
  </View>
));

SettingsSection.displayName = 'SettingsSection';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    marginBottom: spacing.lg,
  },
});
