import type { SettingsMenuSection } from '../types/settings.types';

export const SETTINGS_MENU_SECTIONS: SettingsMenuSection[] = [
  {
    id: 'quick-actions',
    items: [
      {
        id: 'starred-messages',
        label: 'Starred Messages',
        icon: 'star',
        iconBackgroundColor: 'iconStar',
        route: 'StarredMessages',
      },
      {
        id: 'whatsapp-web',
        label: 'WhatsApp Web/Desktop',
        icon: 'webDesktop',
        iconBackgroundColor: 'iconWeb',
        route: 'WhatsAppWeb',
      },
    ],
  },
  {
    id: 'preferences',
    items: [
      {
        id: 'account',
        label: 'Account',
        icon: 'account',
        iconBackgroundColor: 'iconAccount',
        route: 'Account',
      },
      {
        id: 'chats',
        label: 'Chats',
        icon: 'chat',
        iconBackgroundColor: 'iconChat',
        route: 'Chats',
      },
      {
        id: 'notifications',
        label: 'Notifications',
        icon: 'notification',
        iconBackgroundColor: 'iconNotification',
        route: 'Notifications',
      },
      {
        id: 'data-storage',
        label: 'Data and Storage Usage',
        icon: 'dataStorage',
        iconBackgroundColor: 'iconData',
        route: 'DataStorage',
      },
    ],
  },
  {
    id: 'support',
    items: [
      {
        id: 'help',
        label: 'Help',
        icon: 'help',
        iconBackgroundColor: 'iconHelp',
        route: 'Help',
      },
      {
        id: 'tell-a-friend',
        label: 'Tell a Friend',
        icon: 'heart',
        iconBackgroundColor: 'iconHeart',
        route: 'TellAFriend',
      },
    ],
  },
];

export const SETTINGS_FOOTER_TEXT = 'from Facebook';

export const SETTINGS_SCREEN_TITLE = 'Settings';

export const SETTINGS_ROUTE_TITLES = {
  StarredMessages: 'Starred Messages',
  WhatsAppWeb: 'WhatsApp Web/Desktop',
  Account: 'Account',
  Chats: 'Chats',
  Notifications: 'Notifications',
  DataStorage: 'Data and Storage Usage',
  Help: 'Help',
  TellAFriend: 'Tell a Friend',
} as const;

export const SETTINGS_PROFILE_FALLBACK = {
  name: 'Sabohiddin',
  subtitle: 'Digital goodies designer - Pixsellz',
} as const;
