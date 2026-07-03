import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';
import { Platform, PermissionsAndroid } from 'react-native';

const CHANNEL_ID = 'default';

export const notificationService = {
  requestPermission: async (): Promise<boolean> => {
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      return (
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL
      );
    }

    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return true;
  },

  getFcmToken: async (): Promise<string | null> => {
    try {
      return await messaging().getToken();
    } catch {
      return null;
    }
  },

  createDefaultChannel: async () => {
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: CHANNEL_ID,
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
      });
    }
  },

  displayLocalNotification: async (title: string, body: string) => {
    await notifee.displayNotification({
      title,
      body,
      android: {
        channelId: CHANNEL_ID,
        pressAction: { id: 'default' },
      },
    });
  },

  setupForegroundHandler: () => {
    return messaging().onMessage(async remoteMessage => {
      const { notification } = remoteMessage;
      if (notification?.title && notification?.body) {
        await notificationService.displayLocalNotification(
          notification.title,
          notification.body,
        );
      }
    });
  },
};
