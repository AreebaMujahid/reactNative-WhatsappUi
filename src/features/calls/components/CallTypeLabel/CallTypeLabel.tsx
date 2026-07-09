import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { CALL_TYPE_STYLES } from '../../constants/calls.constants';
import type { CallType } from '../../types/calls.types';
import { colors, spacing, typography } from '@/theme';

export interface CallTypeLabelProps {
  type: CallType;
}

export const CallTypeLabel = memo<CallTypeLabelProps>(({ type }) => {
  const typeStyle = CALL_TYPE_STYLES[type];

  return (
    <View style={styles.container}>
      <Icon
        name="call"
        size={14}
        color={colors[typeStyle.statusColor]}
        style={styles.icon}
      />
      <Text style={[styles.label, { color: colors[typeStyle.statusColor] }]}>
        {typeStyle.label}
      </Text>
    </View>
  );
});

CallTypeLabel.displayName = 'CallTypeLabel';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs / 2,
  },
  icon: {
    marginRight: spacing.xs,
  },
  label: {
    ...typography.caption,
  },
});
