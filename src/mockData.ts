import { UserInfo, UserInGroup, AppInfo, GroupInfo, GroupApp } from './types';

export const mockUsers: UserInfo[] = [
  {
    UUID_USER: 'u1',
    username: 'admin',
    password: 'password123',
    discripton: 'System Administrator',
    dept_id: 'd1',
    UPDATE_USER: 'system',
    UPDATE_TIME: '2026-03-31 10:00:00',
  },
  {
    UUID_USER: 'u2',
    username: 'jdoe',
    password: 'password123',
    discripton: 'John Doe - Developer',
    dept_id: 'd2',
    UPDATE_USER: 'admin',
    UPDATE_TIME: '2026-03-31 11:00:00',
  },
  {
    UUID_USER: 'u3',
    username: 'asmith',
    password: 'password123',
    discripton: 'Alice Smith - HR',
    dept_id: 'd3',
    UPDATE_USER: 'admin',
    UPDATE_TIME: '2026-03-31 12:00:00',
  },
];

export const mockGroups: GroupInfo[] = [
  {
    UUID_GROUP: 'g1',
    group_name: 'Admins',
    discripton: 'Full access to all apps',
    UPDATE_USER: 'system',
    UPDATE_TIME: '2026-03-31 09:00:00',
  },
  {
    UUID_GROUP: 'g2',
    group_name: 'Developers',
    discripton: 'Access to development tools',
    UPDATE_USER: 'admin',
    UPDATE_TIME: '2026-03-31 09:30:00',
  },
  {
    UUID_GROUP: 'g3',
    group_name: 'HR Staff',
    discripton: 'Access to HR management apps',
    UPDATE_USER: 'admin',
    UPDATE_TIME: '2026-03-31 09:45:00',
  },
];

export const mockUserInGroup: UserInGroup[] = [
  { UUID: 'ug1', UUID_USER: 'u1', UUID_GROUP: 'g1', UPDATE_USER: 'system', UPDATE_TIME: '2026-03-31 10:05:00' },
  { UUID: 'ug2', UUID_USER: 'u2', UUID_GROUP: 'g2', UPDATE_USER: 'admin', UPDATE_TIME: '2026-03-31 11:05:00' },
  { UUID: 'ug3', UUID_USER: 'u3', UUID_GROUP: 'g3', UPDATE_USER: 'admin', UPDATE_TIME: '2026-03-31 12:05:00' },
  { UUID: 'ug4', UUID_USER: 'u2', UUID_GROUP: 'g1', UPDATE_USER: 'admin', UPDATE_TIME: '2026-03-31 11:10:00' }, // jdoe also in Admins
];

export const mockApps: AppInfo[] = [
  { UUID_APP: 'a1', App_name: 'User Management', app_route: '/users', app_class: 'System' },
  { UUID_APP: 'a2', App_name: 'Group Management', app_route: '/groups', app_class: 'System' },
  { UUID_APP: 'a3', App_name: 'Code Editor', app_route: '/editor', app_class: 'DevTools' },
  { UUID_APP: 'a4', App_name: 'Database Explorer', app_route: '/db', app_class: 'DevTools' },
  { UUID_APP: 'a5', App_name: 'Payroll', app_route: '/payroll', app_class: 'HR' },
  { UUID_APP: 'a6', App_name: 'Recruitment', app_route: '/recruitment', app_class: 'HR' },
  { UUID_APP: 'a7', App_name: 'Logs Viewer', app_route: '/logs', app_class: 'System' },
];

export const mockGroupApp: GroupApp[] = [
  { UUID_GROUP: 'g1', UUID_app: 'a1' },
  { UUID_GROUP: 'g1', UUID_app: 'a2' },
  { UUID_GROUP: 'g1', UUID_app: 'a7' },
  { UUID_GROUP: 'g2', UUID_app: 'a3' },
  { UUID_GROUP: 'g2', UUID_app: 'a4' },
  { UUID_GROUP: 'g3', UUID_app: 'a5' },
  { UUID_GROUP: 'g3', UUID_app: 'a6' },
];
