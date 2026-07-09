import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  CALLS_ACCESSIBILITY,
  CALLS_LAYOUT,
  CALLS_SCREEN_TITLE,
} from '../../constants/calls.constants';
import type { CallFilter } from '../../types/calls.types';
import { CallsSegmentedControl } from '../CallsSegmentedControl';
import { colors, spacing, typography } from '@/theme';

export interface CallsHeaderProps {
  filter: CallFilter;
  isEditing: boolean;
  canClear: boolean;
  onToggleEdit: () => void;
  onFilterChange: (filter: CallFilter) => void;
  onClear: () => void;
}

export const CallsHeader = memo<CallsHeaderProps>(
  ({ filter, isEditing, canClear, onToggleEdit, onFilterChange, onClear }) => {
    const insets = useSafeAreaInsets();

    const handleToggleEdit = useCallback(() => {
      onToggleEdit();
    }, [onToggleEdit]);

    const handleClear = useCallback(() => {
      onClear();
    }, [onClear]);

    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.toolbar}>
          <Pressable
            onPress={handleToggleEdit}
            style={styles.actionButton}
            accessibilityRole="button"
            accessibilityLabel={isEditing ? 'Done editing calls' : 'Edit calls'}
            testID={
              isEditing
                ? CALLS_ACCESSIBILITY.HEADER_DONE
                : CALLS_ACCESSIBILITY.HEADER_EDIT
            }>
            <Text style={styles.actionText}>{isEditing ? 'Done' : 'Edit'}</Text>
          </Pressable>

          <View style={styles.segmentedWrapper}>
            <CallsSegmentedControl value={filter} onChange={onFilterChange} />
          </View>

          <Pressable
            onPress={handleClear}
            disabled={!canClear}
            style={styles.actionButton}
            accessibilityRole="button"
            accessibilityLabel="Clear all calls"
            accessibilityState={{ disabled: !canClear }}
            testID={CALLS_ACCESSIBILITY.HEADER_CLEAR}>
            <Text style={[styles.actionText, !canClear && styles.actionTextDisabled]}>
              Clear
            </Text>
          </Pressable>
        </View>

        <Text style={styles.title} accessibilityRole="header">
          {CALLS_SCREEN_TITLE}
        </Text>
      </View>
    );
  },
);

CallsHeader.displayName = 'CallsHeader';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.screenBackground,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  actionButton: {
    minWidth: CALLS_LAYOUT.HEADER_ACTION_MIN_WIDTH,
    paddingVertical: spacing.xs,
  },
  actionText: {
    ...typography.body,
    color: colors.tabActive,
    fontWeight: '500',
  },
  actionTextDisabled: {
    opacity: 0.4,
  },
  segmentedWrapper: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  title: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '700',
    textAlign: 'center',
  },
});
