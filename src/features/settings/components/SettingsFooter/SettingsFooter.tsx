import React, { memo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { SETTINGS_ACCESSIBILITY } from '../../constants/settings.constants';
import { colors, spacing, typography } from '@/theme';

export interface SettingsFooterProps {
  text: string;
}

export const SettingsFooter = memo<SettingsFooterProps>(({ text }) => (
  <Text
    style={styles.text}
    accessibilityRole="text"
    testID={SETTINGS_ACCESSIBILITY.FOOTER}>
    {text}
  </Text>
));

SettingsFooter.displayName = 'SettingsFooter';

const styles = StyleSheet.create({
  text: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
});
