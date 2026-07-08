import React from 'react';
import { EmptyState } from '@/components';
import type { MainTabScreenProps } from '@/types/navigation';
import type { MainTabParamList } from './types';

type PlaceholderRoute = Exclude<keyof MainTabParamList, 'Settings'>;

type PlaceholderTabScreenProps = MainTabScreenProps<PlaceholderRoute>;

export const PlaceholderTabScreen: React.FC<PlaceholderTabScreenProps> = ({ route }) => (
  <EmptyState title={route.name} description="Screen coming soon" />
);
