import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  CALL_FILTER_OPTIONS,
  CALLS_ACCESSIBILITY,
  CALLS_LAYOUT,
} from '../../constants/calls.constants';
import type { CallFilter } from '../../types/calls.types';
import { colors, radius, spacing, typography } from '@/theme';

export interface CallsSegmentedControlProps {
  value: CallFilter;
  onChange: (filter: CallFilter) => void;
}

export const CallsSegmentedControl = memo<CallsSegmentedControlProps>(
  ({ value, onChange }) => {
    const handleAllPress = useCallback(() => {
      onChange('all');
    }, [onChange]);

    const handleMissedPress = useCallback(() => {
      onChange('missed');
    }, [onChange]);

    const handlers: Record<CallFilter, () => void> = {
      all: handleAllPress,
      missed: handleMissedPress,
    };

    const testIds: Record<CallFilter, string> = {
      all: CALLS_ACCESSIBILITY.FILTER_ALL,
      missed: CALLS_ACCESSIBILITY.FILTER_MISSED,
    };

    return (
      <View style={styles.container}>
        {CALL_FILTER_OPTIONS.map(option => {
          const isActive = value === option.value;

          return (
            <Pressable
              key={option.value}
              onPress={handlers[option.value]}
              style={[styles.segment, isActive && styles.segmentActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`${option.label} calls`}
              testID={testIds[option.value]}>
              <Text style={[styles.segmentText, isActive && styles.segmentTextActive]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  },
);

CallsSegmentedControl.displayName = 'CallsSegmentedControl';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.tabActive,
    borderRadius: radius.sm,
    overflow: 'hidden',
    height: CALLS_LAYOUT.SEGMENTED_HEIGHT,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },
  segmentActive: {
    backgroundColor: colors.tabActive,
  },
  segmentText: {
    ...typography.bodySmall,
    color: colors.tabActive,
    fontWeight: '500',
  },
  segmentTextActive: {
    color: colors.textLight,
    fontWeight: '600',
  },
});
