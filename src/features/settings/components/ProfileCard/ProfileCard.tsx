import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar, Icon } from '@/components';
import { colors, spacing, typography } from '@/theme';
import {
  SETTINGS_LAYOUT,
  SETTINGS_ACCESSIBILITY,
} from '../../constants/settings.constants';
import type { SettingsProfile } from '../../types/settings.types';

export interface ProfileCardProps {
  profile: SettingsProfile;
  onPress: () => void;
}

export const ProfileCard = memo<ProfileCardProps>(({ profile, onPress }) => {
  const handlePress = useCallback(() => {
    onPress();
  }, [onPress]);

  return (
    <Pressable
      onPress={handlePress}
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel={SETTINGS_ACCESSIBILITY.PROFILE_CARD}
      testID={SETTINGS_ACCESSIBILITY.PROFILE_CARD}>
      <Avatar name={profile.name} size={SETTINGS_LAYOUT.PROFILE_AVATAR_SIZE} />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {profile.name}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {profile.subtitle}
        </Text>
      </View>
      <Icon name="chevronRight" size={SETTINGS_LAYOUT.CHEVRON_SIZE} colorKey="chevron" />
    </Pressable>
  );
});

ProfileCard.displayName = 'ProfileCard';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: SETTINGS_LAYOUT.ITEM_MIN_HEIGHT + spacing.md,
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
    marginRight: spacing.sm,
  },
  name: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
