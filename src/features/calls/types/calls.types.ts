import type { ColorKey } from '@/theme';

export type CallType = 'incoming' | 'outgoing' | 'missed';

export type CallFilter = 'all' | 'missed';

export interface CallRecord {
  id: string;
  contactName: string;
  avatarUri?: string;
  type: CallType;
  timestamp: string;
}

export interface CallTypeStyle {
  nameColor: ColorKey;
  statusColor: ColorKey;
  label: string;
}

export interface CallsScreenState {
  calls: CallRecord[];
  filter: CallFilter;
  isEditing: boolean;
  filteredCalls: CallRecord[];
  hasCalls: boolean;
}
