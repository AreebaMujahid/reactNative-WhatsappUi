import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { launchImageLibrary } from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { Platform } from 'react-native';
import { Button, Header, Modal } from '@/components';
import { useAuth } from '@/hooks/useAuth';
import { notificationService } from '@/services';
import { showErrorToast, showInfoToast, showSuccessToast } from '@/utils/errorHandler';
import { colors, spacing, typography } from '@/theme';
import type { SettingsScreenProps } from '@/navigation/types';

export const SettingsScreen: React.FC<SettingsScreenProps> = () => {
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleToggleNotifications = async (value: boolean) => {
    if (value) {
      const granted = await notificationService.requestPermission();
      if (granted) {
        await notificationService.createDefaultChannel();
        const token = await notificationService.getFcmToken();
        setNotificationsEnabled(true);
        showSuccessToast(token ? 'Notifications enabled' : 'Permission granted');
      } else {
        showErrorToast('Notification permission denied');
      }
    } else {
      setNotificationsEnabled(false);
    }
  };

  const handlePickImage = async () => {
    const permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.PHOTO_LIBRARY
        : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;

    const status = await check(permission);
    if (status !== RESULTS.GRANTED) {
      const result = await request(permission);
      if (result !== RESULTS.GRANTED) {
        showErrorToast('Photo library permission denied');
        return;
      }
    }

    const result = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
    if (result.assets?.[0]?.fileName) {
      showInfoToast(`Selected: ${result.assets[0].fileName}`);
    }
  };

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.allFiles],
      });
      showInfoToast(`Selected: ${result.name}`);
    } catch (error) {
      if (!DocumentPicker.isCancel(error)) {
        showErrorToast(error);
      }
    }
  };

  const handleLogout = async () => {
    setShowLogoutModal(false);
    await logout();
    showSuccessToast('Logged out successfully');
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <Header title="Settings" />
      <ScrollView contentContainerStyle={styles.content}>
        <SettingsSection title="Preferences">
          <SettingsRow
            label="Push Notifications"
            right={
              <Switch
                value={notificationsEnabled}
                onValueChange={handleToggleNotifications}
                trackColor={{ true: colors.primary }}
              />
            }
          />
        </SettingsSection>

        <SettingsSection title="Media">
          <Button
            title="Pick Image"
            onPress={handlePickImage}
            variant="outline"
            fullWidth
          />
          <Button
            title="Pick Document"
            onPress={handlePickDocument}
            variant="outline"
            fullWidth
            style={styles.buttonSpacing}
          />
        </SettingsSection>

        <SettingsSection title="Account">
          <Button
            title="Log Out"
            onPress={() => setShowLogoutModal(true)}
            variant="secondary"
            fullWidth
          />
        </SettingsSection>
      </ScrollView>

      <Modal
        visible={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Log Out">
        <Text style={styles.modalText}>Are you sure you want to log out?</Text>
        <View style={styles.modalActions}>
          <Button
            title="Cancel"
            onPress={() => setShowLogoutModal(false)}
            variant="outline"
            style={styles.modalButton}
          />
          <Button
            title="Log Out"
            onPress={handleLogout}
            variant="secondary"
            style={styles.modalButton}
          />
        </View>
      </Modal>
    </View>
  );
};

const SettingsSection: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const SettingsRow: React.FC<{ label: string; right: React.ReactNode }> = ({
  label,
  right,
}) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    {right}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  rowLabel: {
    ...typography.body,
    color: colors.text,
  },
  buttonSpacing: {
    marginTop: spacing.sm,
  },
  modalText: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  modalButton: {
    flex: 1,
  },
});
