import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components';
import type { IconName } from '@/components/Icon';
import type { ColorKey } from '@/theme';
import {
  SETTINGS_LAYOUT,
  SETTINGS_ACCESSIBILITY,
} from '../../constants/settings.constants';
import type { SettingsRoute } from '../../types/settings.types';
import { colors, radius, spacing, typography } from '@/theme';

export interface SettingsItemProps {
  id: string;
  label: string;
  icon: IconName;
  iconBackgroundColor: ColorKey;
  route: SettingsRoute;
  isLast?: boolean;
  onPress: (route: SettingsRoute) => void;
}

export const SettingsItem = memo<SettingsItemProps>(
  ({ id, label, icon, iconBackgroundColor, route, onPress }) => {
    const handlePress = useCallback(() => {
      onPress(route);
    }, [onPress, route]);

    return (
      <Pressable
        onPress={handlePress}
        style={styles.container}
        accessibilityRole="button"
        accessibilityLabel={label}
        testID={`${SETTINGS_ACCESSIBILITY.MENU_ITEM}-${id}`}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors[iconBackgroundColor] },
          ]}>
          <Icon name={icon} size={SETTINGS_LAYOUT.ICON_SIZE} color={colors.textLight} />
        </View>
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>
        <Icon
          name="chevronRight"
          size={SETTINGS_LAYOUT.CHEVRON_SIZE}
          colorKey="chevron"
        />
      </Pressable>
    );
  },
);

SettingsItem.displayName = 'SettingsItem';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    minHeight: SETTINGS_LAYOUT.ITEM_MIN_HEIGHT,
  },
  iconContainer: {
    width: SETTINGS_LAYOUT.ICON_CONTAINER_SIZE,
    height: SETTINGS_LAYOUT.ICON_CONTAINER_SIZE,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.body,
    color: colors.text,
    flex: 1,
    marginLeft: spacing.md,
    marginRight: spacing.sm,
  },
});
