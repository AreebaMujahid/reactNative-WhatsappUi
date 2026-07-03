import React from 'react';
import { ActivityIndicator, Modal, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '@/theme';

export interface LoaderProps {
  visible?: boolean;
  overlay?: boolean;
  size?: 'small' | 'large';
  color?: string;
  style?: ViewStyle;
}

export const Loader: React.FC<LoaderProps> = ({
  visible = true,
  overlay = false,
  size = 'large',
  color = colors.primary,
  style,
}) => {
  if (!visible) {
    return null;
  }

  const content = (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );

  if (overlay) {
    return (
      <Modal transparent animationType="fade" visible={visible}>
        <View style={styles.overlay}>{content}</View>
      </Modal>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
