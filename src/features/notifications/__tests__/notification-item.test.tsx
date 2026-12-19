import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { NotificationItem } from '../components/notification-item';
import { AppNotification } from '../types';

describe('NotificationItem', () => {
  const baseNotif: AppNotification = {
    id: 'n1',
    title: 'Welcome',
    message: 'Your app is ready',
    category: 'success',
    isRead: false,
    createdAt: new Date().toISOString(),
  };

  it('renders notification content and handles press', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(
      <NotificationItem notification={baseNotif} onPress={onPress} />
    );

    expect(getByText('Welcome')).toBeTruthy();
    expect(getByText('Your app is ready')).toBeTruthy();
    await fireEvent.press(getByText('Welcome'));
    expect(onPress).toHaveBeenCalledWith(baseNotif);
  });
});
