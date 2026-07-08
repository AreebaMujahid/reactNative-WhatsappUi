import React from 'react';
import { SvgProps } from 'react-native-svg';
import {
  AccountIcon,
  ChatIcon,
  ChevronRightIcon,
  DataStorageIcon,
  HeartIcon,
  HelpIcon,
  NotificationIcon,
  StarIcon,
  WebDesktopIcon,
} from '@/assets/icons';
import type { ColorKey } from '@/theme';
import { colors } from '@/theme';

export type IconName =
  | 'account'
  | 'chat'
  | 'notification'
  | 'help'
  | 'star'
  | 'webDesktop'
  | 'dataStorage'
  | 'heart'
  | 'chevronRight';

const ICON_MAP: Record<IconName, React.FC<SvgProps>> = {
  account: AccountIcon,
  chat: ChatIcon,
  notification: NotificationIcon,
  help: HelpIcon,
  star: StarIcon,
  webDesktop: WebDesktopIcon,
  dataStorage: DataStorageIcon,
  heart: HeartIcon,
  chevronRight: ChevronRightIcon,
};

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  colorKey?: ColorKey;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, color, colorKey }) => {
  const IconComponent = ICON_MAP[name];
  const fillColor = color ?? (colorKey ? colors[colorKey] : colors.textLight);

  return <IconComponent width={size} height={size} fill={fillColor} />;
};
