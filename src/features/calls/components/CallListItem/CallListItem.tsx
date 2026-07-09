import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Avatar } from '@/components';
import {
  CALLS_ACCESSIBILITY,
  CALLS_LAYOUT,
  CALL_TYPE_STYLES,
} from '../../constants/calls.constants';
import type { CallRecord } from '../../types/calls.types';
import { formatCallDate } from '../../utils/formatCallDate';
import { CallTypeLabel } from '../CallTypeLabel';
import { colors, spacing, typography } from '@/theme';

export interface CallListItemProps {
  call: CallRecord;
  isEditing: boolean;
  onDelete: (callId: string) => void;
  onPress?: (call: CallRecord) => void;
}

export const CallListItem = memo<CallListItemProps>(
  ({ call, isEditing, onDelete, onPress }) => {
    const typeStyle = CALL_TYPE_STYLES[call.type];

    const handlePress = useCallback(() => {
      onPress?.(call);
    }, [call, onPress]);

    const handleDelete = useCallback(() => {
      onDelete(call.id);
    }, [call.id, onDelete]);

    return (
      <View style={styles.wrapper}>
        <View style={styles.row}>
          {isEditing ? (
            <Pressable
              onPress={handleDelete}
              style={styles.deleteButton}
              accessibilityRole="button"
              accessibilityLabel={`Delete call from ${call.contactName}`}
              testID={`${CALLS_ACCESSIBILITY.DELETE_BUTTON}-${call.id}`}>
              <Icon
                name="minus-circle"
                size={CALLS_LAYOUT.DELETE_BUTTON_SIZE}
                color={colors.error}
              />
            </Pressable>
          ) : (
            <View style={styles.deletePlaceholder} />
          )}

          <Pressable
            onPress={handlePress}
            disabled={isEditing}
            style={styles.content}
            accessibilityRole="button"
            accessibilityLabel={`${call.contactName}, ${typeStyle.label} call`}
            testID={`${CALLS_ACCESSIBILITY.LIST_ITEM}-${call.id}`}>
            <Avatar
              name={call.contactName}
              imageUri={call.avatarUri}
              size={CALLS_LAYOUT.AVATAR_SIZE}
            />

            <View style={styles.details}>
              <Text
                style={[styles.name, { color: colors[typeStyle.nameColor] }]}
                numberOfLines={1}>
                {call.contactName}
              </Text>
              <CallTypeLabel type={call.type} />
            </View>

            <Text style={styles.date}>{formatCallDate(call.timestamp)}</Text>
          </Pressable>
        </View>

        <View style={styles.divider} />
      </View>
    );
  },
);

CallListItem.displayName = 'CallListItem';

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: CALLS_LAYOUT.ROW_MIN_HEIGHT,
  },
  deleteButton: {
    width: CALLS_LAYOUT.DELETE_BUTTON_SIZE + spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: spacing.sm,
  },
  deletePlaceholder: {
    width: spacing.sm,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingRight: spacing.md,
  },
  details: {
    flex: 1,
    marginLeft: spacing.md,
    marginRight: spacing.sm,
  },
  name: {
    ...typography.body,
    fontWeight: '500',
  },
  date: {
    ...typography.caption,
    color: colors.textMuted,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
    marginLeft: CALLS_LAYOUT.LIST_INSET_LEFT,
  },
});
