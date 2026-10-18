export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  phone?: string;
  role: string;
  createdAt: string;
}

export interface UpdateProfilePayload {
  name?: string;
  bio?: string;
  phone?: string;
}

export interface ProfileStats {
  projectsCount: number;
  tasksCompleted: number;
  followingCount: number;
}
