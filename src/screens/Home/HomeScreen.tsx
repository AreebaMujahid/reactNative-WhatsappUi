import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header, EmptyState } from '@/components';
import { colors, spacing, typography } from '@/theme';
import type { HomeScreenProps } from '@/navigation/types';

const DEMO_CHATS = [
  { id: '1', name: 'John Doe', message: 'Hey, how are you?', time: '10:30 AM' },
  { id: '2', name: 'Jane Smith', message: 'See you tomorrow!', time: '9:15 AM' },
  { id: '3', name: 'Team Group', message: 'Meeting at 3 PM', time: 'Yesterday' },
];

export const HomeScreen: React.FC<HomeScreenProps> = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <Header title="Chats" subtitle="Your conversations" />
      <FlatList
        data={DEMO_CHATS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            title="No chats yet"
            description="Start a conversation to see it here"
            actionLabel="New Chat"
            onAction={() => {}}
          />
        }
        renderItem={({ item }) => (
          <View style={styles.chatItem}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Text style={styles.chatName}>{item.name}</Text>
                <Text style={styles.chatTime}>{item.time}</Text>
              </View>
              <Text style={styles.chatMessage} numberOfLines={1}>
                {item.message}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    flexGrow: 1,
  },
  chatItem: {
    flexDirection: 'row',
    padding: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    ...typography.h3,
    color: colors.textLight,
  },
  chatContent: {
    flex: 1,
    justifyContent: 'center',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  chatName: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  chatTime: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chatMessage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
});
