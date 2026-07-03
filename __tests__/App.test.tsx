/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Button } from '../src/components/Button';

test('Button renders correctly', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<Button title="Sign In" onPress={() => {}} />);
  });
  expect(tree!.toJSON()).toBeTruthy();
});
