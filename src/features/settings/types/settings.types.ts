import type { IconName } from '@/components/Icon';
import type { ColorKey } from '@/theme';

export type SettingsRoute =
  | 'StarredMessages'
  | 'WhatsAppWeb'
  | 'Account'
  | 'Chats'
  | 'Notifications'
  | 'DataStorage'
  | 'Help'
  | 'TellAFriend';

export interface SettingsMenuItem {
  id: string;
  label: string;
  icon: IconName;
  iconBackgroundColor: ColorKey;
  route: SettingsRoute;
}

export interface SettingsMenuSection {
  id: string;
  items: SettingsMenuItem[];
}

export interface SettingsProfile {
  name: string;
  subtitle: string;
  avatarUri?: string;
}

export interface SettingsScreenData {
  profile: SettingsProfile;
  sections: SettingsMenuSection[];
  footerText: string;
}
