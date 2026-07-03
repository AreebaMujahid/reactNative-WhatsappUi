import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Config from 'react-native-config';
import { Loader } from '@/components';
import { colors, spacing, typography } from '@/theme';

export const SplashScreen: React.FC = () => {
  useEffect(() => {
    // Splash initialization logic (analytics, config validation, etc.)
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>WA</Text>
      </View>
      <Text style={styles.title}>WhatsApp UI</Text>
      <Text style={styles.version}>v{Config.APP_VERSION ?? '1.0.0'}</Text>
      <Loader style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: colors.textLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  logo: {
    ...typography.h1,
    color: colors.primary,
  },
  title: {
    ...typography.h2,
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  version: {
    ...typography.caption,
    color: colors.textLight,
    opacity: 0.8,
    marginBottom: spacing.xl,
  },
  loader: {
    backgroundColor: colors.transparent,
  },
});
