
import { user_info, user_in_group, Group_info, app_info, Group_app } from './mock-data';
import { AppInfo } from '../types';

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
    const foundUser = user_info.find(u => u.username === username && u.password === password);
    
    if (foundUser) {
      const userGroups = user_in_group
        .filter(ug => ug.UUID_USER === foundUser.UUID_USER)
        .map(ug => {
          const group = Group_info.find(g => g.UUID_GROUP === ug.UUID_GROUP);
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
  },
  getUserApps: (): AppInfo[] => {
    const user = auth.getUser();
    if (!user) return [];

    // Get group IDs for the user
    const userGroupIds = user_in_group
      .filter(ug => ug.UUID_USER === user.id)
      .map(ug => ug.UUID_GROUP);

    // Get app IDs for these groups
    const appIds = Group_app
      .filter(ga => userGroupIds.includes(ga.UUID_GROUP))
      .map(ga => ga.UUID_app);

    // Get unique app info
    const uniqueAppIds = Array.from(new Set(appIds));
    return app_info.filter(app => uniqueAppIds.includes(app.UUID_APP));
  }
};
