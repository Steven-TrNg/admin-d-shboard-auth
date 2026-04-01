
import { user_info, user_in_group, Group_info, app_info, Group_app, user_activity_logs } from './mock-data';
import { AppInfo, UserActivityLog } from '../types';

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
      
      auth.logActivity('Login', 'User logged in successfully');
      
      return user;
    }
    return null;
  },
  logout: () => {
    auth.logActivity('Logout', 'User logged out');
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
    return app_info.filter(app => uniqueAppIds.includes(app.UUID_APP) && app.is_active !== false);
  },
  isRouteAllowed: (path: string): boolean => {
    // System/Management routes are always allowed for admins
    const adminRoutes = ['/pages', '/logs', '/groups', '/users', '/settings', '/admin-tools'];
    if (adminRoutes.some(r => path === r || path.startsWith(r + '/'))) {
      return auth.isInGroup('Admins');
    }

    // Public/Basic routes
    const publicRoutes = ['/login', '/not-found'];
    if (publicRoutes.some(r => path === r)) return true;

    // Get all apps that match this route
    const matchingApps = app_info.filter(a => a.app_route === path || path.startsWith(a.app_route + '/'));
    
    if (matchingApps.length > 0) {
      // If ANY matching app is active, check if the user has access to it
      const user = auth.getUser();
      if (!user) return false;

      // Admins can access all declared apps if they are active
      if (auth.isInGroup('Admins')) {
        return matchingApps.some(a => a.is_active !== false);
      }

      // For non-admins, check if they have access through any group
      const userGroupIds = user_in_group
        .filter(ug => ug.UUID_USER === user.id)
        .map(ug => ug.UUID_GROUP);

      const accessibleAppIds = Group_app
        .filter(ga => userGroupIds.includes(ga.UUID_GROUP))
        .map(ga => ga.UUID_app);

      return matchingApps.some(a => a.is_active !== false && accessibleAppIds.includes(a.UUID_APP));
    }

    // If it's not declared and not a system route, only admins can access it
    return auth.isInGroup('Admins');
  },
  logActivity: (action: string, details: string) => {
    const user = auth.getUser();
    if (!user) return;

    const newLog: UserActivityLog = {
      UUID_LOG: `l${Date.now()}`,
      UUID_USER: user.id,
      username: user.username,
      action,
      details,
      timestamp: new Date().toISOString().replace('T', ' ').split('.')[0],
      ip_address: '127.0.0.1' // Mock IP
    };

    user_activity_logs.unshift(newLog);
    console.log('Activity Logged:', newLog);
  }
};
