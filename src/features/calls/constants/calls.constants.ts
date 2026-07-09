import type { CallFilter, CallType, CallTypeStyle } from '../types/calls.types';

export const CALLS_SCREEN_TITLE = 'Calls';

export const CALLS_LAYOUT = {
  AVATAR_SIZE: 'sm' as const,
  ROW_MIN_HEIGHT: 56,
  DELETE_BUTTON_SIZE: 22,
  CALL_TYPE_ICON_SIZE: 14,
  HEADER_ACTION_MIN_WIDTH: 52,
  SEGMENTED_HEIGHT: 32,
  LIST_INSET_LEFT: 76,
} as const;

export const CALLS_ACCESSIBILITY = {
  SCREEN: 'calls-screen',
  HEADER_EDIT: 'calls-header-edit',
  HEADER_DONE: 'calls-header-done',
  HEADER_CLEAR: 'calls-header-clear',
  FILTER_ALL: 'calls-filter-all',
  FILTER_MISSED: 'calls-filter-missed',
  LIST_ITEM: 'calls-list-item',
  DELETE_BUTTON: 'calls-delete-button',
} as const;

export const CALL_FILTER_OPTIONS: ReadonlyArray<{
  value: CallFilter;
  label: string;
}> = [
  { value: 'all', label: 'All' },
  { value: 'missed', label: 'Missed' },
];

export const CALL_TYPE_STYLES: Record<CallType, CallTypeStyle> = {
  incoming: {
    nameColor: 'text',
    statusColor: 'textSecondary',
    label: 'incoming',
  },
  outgoing: {
    nameColor: 'text',
    statusColor: 'textSecondary',
    label: 'outgoing',
  },
  missed: {
    nameColor: 'error',
    statusColor: 'text',
    label: 'missed',
  },
};
