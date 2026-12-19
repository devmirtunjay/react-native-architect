import React from 'react';
import { render } from '@testing-library/react-native';
import { ProfileCard } from '../components/profile-card';

describe('ProfileCard', () => {
  it('renders profile info, bio, and stats', async () => {
    const { getByText } = await render(
      <ProfileCard
        profile={{
          id: 'u1',
          name: 'Alex Developer',
          email: 'alex@example.com',
          role: 'Senior Mobile Engineer',
          bio: 'Building RN apps',
          createdAt: '2025-01-15T00:00:00.000Z',
        }}
        stats={{
          projectsCount: 12,
          tasksCompleted: 84,
          followingCount: 156,
        }}
      />
    );

    expect(getByText('Alex Developer')).toBeTruthy();
    expect(getByText('Senior Mobile Engineer')).toBeTruthy();
    expect(getByText('alex@example.com')).toBeTruthy();
    expect(getByText('Building RN apps')).toBeTruthy();
    expect(getByText('12')).toBeTruthy();
    expect(getByText('84')).toBeTruthy();
    expect(getByText('156')).toBeTruthy();
  });
});
