import React, { memo } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, spacing } from '@/theme';

export interface DividerProps {
  inset?: boolean;
  style?: ViewStyle;
}

export const Divider = memo<DividerProps>(({ inset = false, style }) => (
  <View style={[styles.divider, inset && styles.inset, style]} />
));

Divider.displayName = 'Divider';

const styles = StyleSheet.create({
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
  },
  inset: {
    marginLeft: spacing.md + 40 + spacing.md,
  },
});
