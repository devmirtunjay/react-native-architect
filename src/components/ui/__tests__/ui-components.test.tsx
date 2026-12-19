import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { AppButton } from '../app-button';
import { AppInput } from '../app-input';
import { AppLoader } from '../app-loader';

describe('UI Components', () => {
  describe('AppButton', () => {
    it('renders title and fires onPress when enabled', async () => {
      const onPress = jest.fn();
      const { getByText } = await render(<AppButton title="Submit" onPress={onPress} />);
      await fireEvent.press(getByText('Submit'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('hides title and disables interaction when isLoading is true', async () => {
      const onPress = jest.fn();
      const { queryByText } = await render(
        <AppButton title="Submit" isLoading onPress={onPress} />
      );
      expect(queryByText('Submit')).toBeNull();
    });
  });

  describe('AppInput', () => {
    it('renders label, error, and toggles password visibility', async () => {
      const { getByPlaceholderText, getByText, getByTestId } = await render(
        <AppInput
          label="Confirm Password"
          placeholder="Re-enter your password"
          isPassword
          error="Passwords do not match"
        />
      );

      const input = getByPlaceholderText('Re-enter your password');
      expect(getByText('Confirm Password')).toBeTruthy();
      expect(getByText('Passwords do not match')).toBeTruthy();
      expect(input.props.secureTextEntry).toBe(true);

      await fireEvent.press(getByTestId('icon-eye-outline'));
      expect(getByPlaceholderText('Re-enter your password').props.secureTextEntry).toBe(false);
    });
  });

  describe('AppLoader', () => {
    it('renders optional loading message', async () => {
      const { getByText } = await render(<AppLoader fullScreen message="Loading profile..." />);
      expect(getByText('Loading profile...')).toBeTruthy();
    });
  });
});
