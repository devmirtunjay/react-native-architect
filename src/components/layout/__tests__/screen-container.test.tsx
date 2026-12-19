import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import { ScreenContainer } from '../screen-container';

describe('ScreenContainer', () => {
  it('renders header, scrollable body, and maxContentWidth wrapper', async () => {
    const { getByText, toJSON } = await render(
      <ScreenContainer
        scrollable
        maxContentWidth={480}
        header={<Text>Create Account</Text>}
      >
        <Text>Form Body</Text>
      </ScreenContainer>
    );

    expect(getByText('Create Account')).toBeTruthy();
    expect(getByText('Form Body')).toBeTruthy();

    const serialized = JSON.stringify(toJSON());
    expect(serialized).toContain('"maxWidth":480');
    expect(serialized).toContain('"keyboardShouldPersistTaps":"handled"');
  });

  it('renders non-scrollable container when scrollable is false', async () => {
    const { getByText, toJSON } = await render(
      <ScreenContainer scrollable={false}>
        <Text>Static Body</Text>
      </ScreenContainer>
    );

    expect(getByText('Static Body')).toBeTruthy();
    const serialized = JSON.stringify(toJSON());
    expect(serialized).not.toContain('"keyboardShouldPersistTaps"');
  });
});
