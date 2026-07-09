import React, { useCallback } from 'react';
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '@/components';
import { CallListItem, CallsHeader } from '../components';
import { CALLS_ACCESSIBILITY } from '../constants/calls.constants';
import { useCallsScreen } from '../hooks/useCallsScreen';
import type { CallRecord } from '../types/calls.types';
import { colors } from '@/theme';
import type { CallsScreenProps } from '@/navigation/types';

const keyExtractor = (item: CallRecord) => item.id;

const EMPTY_MESSAGES = {
  all: 'No calls yet',
  missed: 'No missed calls',
} as const;

export const CallsScreen: React.FC<CallsScreenProps> = () => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const {
    filteredCalls,
    filter,
    isEditing,
    hasCalls,
    toggleEdit,
    changeFilter,
    deleteCall,
    clearAllCalls,
  } = useCallsScreen();

  const renderItem: ListRenderItem<CallRecord> = useCallback(
    ({ item }) => (
      <CallListItem call={item} isEditing={isEditing} onDelete={deleteCall} />
    ),
    [deleteCall, isEditing],
  );

  const ListEmptyComponent = useCallback(
    () => <EmptyState title={EMPTY_MESSAGES[filter]} />,
    [filter],
  );

  return (
    <View
      style={[styles.container, { paddingBottom: insets.bottom, maxWidth: width }]}
      testID={CALLS_ACCESSIBILITY.SCREEN}>
      <CallsHeader
        filter={filter}
        isEditing={isEditing}
        canClear={hasCalls}
        onToggleEdit={toggleEdit}
        onFilterChange={changeFilter}
        onClear={clearAllCalls}
      />

      <FlatList
        data={filteredCalls}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={ListEmptyComponent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          filteredCalls.length === 0 ? styles.emptyContent : undefined
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.screenBackground,
  },
  emptyContent: {
    flexGrow: 1,
  },
});
