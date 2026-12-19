import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { LoginForm } from '../components/login-form';
import { RegisterForm } from '../components/register-form';
import { useAuthStore } from '@/store/auth-store';

describe('Auth Forms', () => {
  const mockReplace = jest.fn();

  beforeEach(async () => {
    await AsyncStorage.clear();
    useAuthStore.setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
    mockReplace.mockReset();
    (useRouter as jest.Mock).mockReturnValue({
      push: jest.fn(),
      replace: mockReplace,
      back: jest.fn(),
    });
  });

  describe('LoginForm', () => {
    it('shows validation errors on empty or invalid submission', async () => {
      const { getByText, getByPlaceholderText } = await render(<LoginForm />);

      await fireEvent.press(getByText('Sign In'));
      expect(getByText('Email is required')).toBeTruthy();
      expect(getByText('Password is required')).toBeTruthy();

      await fireEvent.changeText(getByPlaceholderText('you@example.com'), 'bad-email');
      await fireEvent.press(getByText('Sign In'));
      expect(getByText('Please enter a valid email address')).toBeTruthy();
    });

    it('logs in and redirects to drawer on valid credentials', async () => {
      const { getByText, getByPlaceholderText } = await render(<LoginForm />);

      await fireEvent.changeText(getByPlaceholderText('you@example.com'), 'test@architect.dev');
      await fireEvent.changeText(getByPlaceholderText('Enter your password'), 'password123');
      await fireEvent.press(getByText('Sign In'));

      await waitFor(() => {
        expect(useAuthStore.getState().isAuthenticated).toBe(true);
        expect(mockReplace).toHaveBeenCalledWith('/(drawer)');
      });
    });
  });

  describe('RegisterForm', () => {
    it('validates required fields, password length, and confirm password match', async () => {
      const { getByText, getByPlaceholderText } = await render(<RegisterForm />);

      await fireEvent.press(getByText('Create Account'));
      expect(getByText('Full name is required')).toBeTruthy();
      expect(getByText('Email is required')).toBeTruthy();
      expect(getByText('Password must be at least 6 characters long.')).toBeTruthy();

      await fireEvent.changeText(getByPlaceholderText('Jane Doe'), 'Jane Doe');
      await fireEvent.changeText(getByPlaceholderText('you@example.com'), 'jane@architect.dev');
      await fireEvent.changeText(getByPlaceholderText('Create a password'), 'secret123');
      await fireEvent.changeText(getByPlaceholderText('Re-enter your password'), 'mismatch');
      await fireEvent.press(getByText('Create Account'));

      expect(getByText('Passwords do not match')).toBeTruthy();
    });

    it('registers and navigates to drawer when all fields are valid', async () => {
      const { getByText, getByPlaceholderText } = await render(<RegisterForm />);

      await fireEvent.changeText(getByPlaceholderText('Jane Doe'), 'Jane Doe');
      await fireEvent.changeText(getByPlaceholderText('you@example.com'), 'jane@architect.dev');
      await fireEvent.changeText(getByPlaceholderText('Create a password'), 'secret123');
      await fireEvent.changeText(getByPlaceholderText('Re-enter your password'), 'secret123');
      await fireEvent.press(getByText('Create Account'));

      await waitFor(() => {
        expect(useAuthStore.getState().isAuthenticated).toBe(true);
        expect(useAuthStore.getState().user?.email).toBe('jane@architect.dev');
        expect(mockReplace).toHaveBeenCalledWith('/(drawer)');
      });
    });
  });
});
