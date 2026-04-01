
import { mockUsers, mockUserInGroup, mockGroups } from '../mockData';

export interface User {
  id: string;
  username: string;
  name: string;
  groups: string[];
  avatar?: string;
}

export const auth = {
  isAuthenticated: () => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('auth_token') === 'mock_token';
  },
  login: async (username: string, password: string): Promise<User | null> => {
    const foundUser = mockUsers.find(u => u.username === username && u.password === password);
    
    if (foundUser) {
      const userGroups = mockUserInGroup
        .filter(ug => ug.UUID_USER === foundUser.UUID_USER)
        .map(ug => {
          const group = mockGroups.find(g => g.UUID_GROUP === ug.UUID_GROUP);
          return group?.group_name || '';
        });

      const user: User = {
        id: foundUser.UUID_USER,
        username: foundUser.username,
        name: foundUser.username, // Using username as name for simplicity
        groups: userGroups,
        avatar: 'https://github.com/shadcn.png',
      };

      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user', JSON.stringify(user));
      return user;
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
  isInGroup: (groupName: string): boolean => {
    const user = auth.getUser();
    return user?.groups?.includes(groupName) || false;
  }
};
