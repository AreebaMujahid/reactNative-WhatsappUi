/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { ProfileCard } from './ProfileCard';

const mockProfile = {
  name: 'Sabohiddin',
  subtitle: 'Digital goodies designer - Pixsellz',
};

describe('ProfileCard', () => {
  it('renders profile name and subtitle', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ProfileCard profile={mockProfile} onPress={jest.fn()} />,
      );
    });
    expect(tree!.root.findByProps({ children: mockProfile.name })).toBeTruthy();
    expect(tree!.root.findByProps({ children: mockProfile.subtitle })).toBeTruthy();
  });

  it('calls onPress when tapped', async () => {
    const onPress = jest.fn();
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ProfileCard profile={mockProfile} onPress={onPress} />,
      );
    });
    const pressable = tree!.root.findByProps({ testID: 'settings-profile-card' });
    await ReactTestRenderer.act(() => {
      pressable.props.onPress();
    });
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
