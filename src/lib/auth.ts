
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'user1' | 'moder' | 'a06';
  avatar?: string;
}

export const mockUser: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@example.com',
  role: 'admin',
  avatar: 'https://github.com/shadcn.png',
};

export const mockRegularUser: User = {
  id: '2',
  name: 'Regular User',
  email: 'user@example.com',
  role: 'user',
  avatar: 'https://github.com/shadcn.png',
};

export const mockRestrictedUser: User = {
  id: '3',
  name: 'Restricted User',
  email: 'user1@example.com',
  role: 'user1',
  avatar: 'https://github.com/shadcn.png',
};

export const mockModerUser: User = {
  id: '4',
  name: 'Moderator User',
  email: 'moder@example.com',
  role: 'moder',
  avatar: 'https://github.com/shadcn.png',
};

export const mockA06User: User = {
  id: '5',
  name: 'Asset Manager (A06)',
  email: 'a06@example.com',
  role: 'a06',
  avatar: 'https://github.com/shadcn.png',
};

export const auth = {
  isAuthenticated: () => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('auth_token') === 'mock_token';
  },
  login: async (email: string, password: string): Promise<User | null> => {
    // Mock login logic
    if (email === 'admin@example.com' && password === 'password') {
      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user', JSON.stringify(mockUser));
      return mockUser;
    }
    if (email === 'user@example.com' && password === 'password') {
      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user', JSON.stringify(mockRegularUser));
      return mockRegularUser;
    }
    if (email === 'user1@example.com' && password === 'password') {
      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user', JSON.stringify(mockRestrictedUser));
      return mockRestrictedUser;
    }
    if (email === 'moder@example.com' && password === 'password') {
      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user', JSON.stringify(mockModerUser));
      return mockModerUser;
    }
    if (email === 'a06@example.com' && password === 'password') {
      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user', JSON.stringify(mockA06User));
      return mockA06User;
    }
    return null;
  },
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },
  getUser: (): User | null => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};
