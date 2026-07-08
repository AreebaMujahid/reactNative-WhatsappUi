import React, { useCallback } from 'react';
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components';
import { ProfileCard, SettingsFooter, SettingsSection } from '../components';
import { SETTINGS_SCREEN_TITLE } from '../data/settingsMenu';
import {
  useSettingsNavigation,
  useSettingsScreenData,
} from '../hooks/useSettingsNavigation';
import type { SettingsMenuSection } from '../types/settings.types';
import { colors, spacing } from '@/theme';
import type { SettingsMainScreenProps } from '@/navigation/types';

const keyExtractor = (item: SettingsMenuSection) => item.id;

export const SettingsScreen: React.FC<SettingsMainScreenProps> = () => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const screenData = useSettingsScreenData();
  const { navigateToRoute, navigateToProfile } = useSettingsNavigation();

  const renderItem: ListRenderItem<SettingsMenuSection> = useCallback(
    ({ item }) => <SettingsSection section={item} onItemPress={navigateToRoute} />,
    [navigateToRoute],
  );

  const ListHeaderComponent = useCallback(
    () => <ProfileCard profile={screenData.profile} onPress={navigateToProfile} />,
    [screenData.profile, navigateToProfile],
  );

  const ListFooterComponent = useCallback(
    () => <SettingsFooter text={screenData.footerText} />,
    [screenData.footerText],
  );

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom, maxWidth: width }]}>
      <ScreenHeader title={SETTINGS_SCREEN_TITLE} />
      <FlatList
        data={screenData.sections}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={ListHeaderComponent}
        ListFooterComponent={ListFooterComponent}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.screenBackground,
  },
  listContent: {
    paddingTop: spacing.sm,
  },
});
