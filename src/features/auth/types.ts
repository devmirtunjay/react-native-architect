export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface AuthSession {
  token: string;
  refreshToken?: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
    role?: string;
  };
}
