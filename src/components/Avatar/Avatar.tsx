import React, { memo } from 'react';
import { Image, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, typography } from '@/theme';

const AVATAR_SIZES = {
  sm: 40,
  md: 56,
  lg: 72,
} as const;

export type AvatarSize = keyof typeof AVATAR_SIZES;

export interface AvatarProps {
  name: string;
  imageUri?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

export const Avatar = memo<AvatarProps>(({ name, imageUri, size = 'md', style }) => {
  const dimension = AVATAR_SIZES[size];
  const initial = name.charAt(0).toUpperCase();

  return (
    <View
      style={[
        styles.container,
        { width: dimension, height: dimension, borderRadius: dimension / 2 },
        style,
      ]}
      accessibilityRole="image"
      accessibilityLabel={`${name} avatar`}>
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={{ width: dimension, height: dimension, borderRadius: dimension / 2 }}
          resizeMode="cover"
        />
      ) : (
        <Text style={[styles.initial, { fontSize: dimension * 0.4 }]}>{initial}</Text>
      )}
    </View>
  );
});

Avatar.displayName = 'Avatar';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  initial: {
    ...typography.h3,
    color: colors.textLight,
    fontWeight: '600',
  },
});
