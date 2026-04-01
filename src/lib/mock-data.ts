
import { UserInfo, UserInGroup, AppInfo, GroupInfo, GroupApp, UserActivityLog } from '../types';

export interface DashboardStats {
  totalRevenue: number;
  revenueChange: number;
  subscriptions: number;
  subscriptionsChange: number;
  sales: number;
  salesChange: number;
  activeNow: number;
  activeNowChange: number;
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  lastActive: string;
}

export interface LicenseData {
  id: string;
  name: string;
  key: string;
  expiry: string;
  status: 'active' | 'expired' | 'revoked';
}

export interface AssetData {
  id: string;
  name: string;
  type: string;
  value: string;
  owner: string;
}

export const mockStats: DashboardStats = {
  totalRevenue: 45231.89,
  revenueChange: 20.1,
  subscriptions: 2350,
  subscriptionsChange: 180.1,
  sales: 12234,
  salesChange: 19,
  activeNow: 573,
  activeNowChange: 201,
};

export const mockUsers: UserData[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'active', lastActive: '2 mins ago' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'inactive', lastActive: '5 hours ago' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Viewer', status: 'active', lastActive: 'Just now' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'pending', lastActive: '1 day ago' },
  { id: '5', name: 'Ethan Hunt', email: 'ethan@example.com', role: 'Editor', status: 'active', lastActive: '10 mins ago' },
  { id: '6', name: 'Fiona Gallagher', email: 'fiona@example.com', role: 'Viewer', status: 'inactive', lastActive: '3 days ago' },
  { id: '7', name: 'George Costanza', email: 'george@example.com', role: 'Editor', status: 'active', lastActive: '1 hour ago' },
];

export const user_info: UserInfo[] = [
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
  {
    UUID_USER: 'u4',
    username: 'mrodriguez',
    password: 'password123',
    discripton: 'Maria Rodriguez - Finance',
    dept_id: 'd4',
    UPDATE_USER: 'admin',
    UPDATE_TIME: '2026-03-31 13:00:00',
  },
];

export const Group_info: GroupInfo[] = [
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
  {
    UUID_GROUP: 'g4',
    group_name: 'Finance',
    discripton: 'Access to financial reports',
    UPDATE_USER: 'admin',
    UPDATE_TIME: '2026-03-31 10:00:00',
  },
];

export const user_in_group: UserInGroup[] = [
  { UUID: 'ug1', UUID_USER: 'u1', UUID_GROUP: 'g1', UPDATE_USER: 'system', UPDATE_TIME: '2026-03-31 10:05:00' },
  { UUID: 'ug2', UUID_USER: 'u2', UUID_GROUP: 'g2', UPDATE_USER: 'admin', UPDATE_TIME: '2026-03-31 11:05:00' },
  { UUID: 'ug3', UUID_USER: 'u3', UUID_GROUP: 'g3', UPDATE_USER: 'admin', UPDATE_TIME: '2026-03-31 12:05:00' },
  { UUID: 'ug4', UUID_USER: 'u2', UUID_GROUP: 'g1', UPDATE_USER: 'admin', UPDATE_TIME: '2026-03-31 11:10:00' },
  { UUID: 'ug5', UUID_USER: 'u4', UUID_GROUP: 'g4', UPDATE_USER: 'admin', UPDATE_TIME: '2026-03-31 13:05:00' },
];

export const app_info: AppInfo[] = [
  { UUID_APP: 'a0', App_name: 'Dashboard', app_route: '/', app_class: 'System', is_active: true },
  { UUID_APP: 'a1', App_name: 'User Management', app_route: '/users', app_class: 'System', is_active: true },
  { UUID_APP: 'a2', App_name: 'Group Management', app_route: '/groups', app_class: 'System', is_active: true },
  { UUID_APP: 'a3', App_name: 'Code Editor', app_route: '/editor', app_class: 'DevTools', is_active: true },
  { UUID_APP: 'a4', App_name: 'Database Explorer', app_route: '/db', app_class: 'DevTools', is_active: true },
  { UUID_APP: 'a5', App_name: 'Payroll', app_route: '/payroll', app_class: 'HR', is_active: true },
  { UUID_APP: 'a6', App_name: 'Recruitment', app_route: '/recruitment', app_class: 'HR', is_active: true },
  { UUID_APP: 'a7', App_name: 'Logs Viewer', app_route: '/logs', app_class: 'System', is_active: true },
  { UUID_APP: 'a8', App_name: 'Financial Reports', app_route: '/finance', app_class: 'Finance', is_active: true },
];

export const Group_app: GroupApp[] = [
  { UUID_GROUP: 'g1', UUID_app: 'a1' },
  { UUID_GROUP: 'g1', UUID_app: 'a2' },
  { UUID_GROUP: 'g1', UUID_app: 'a7' },
  { UUID_GROUP: 'g2', UUID_app: 'a3' },
  { UUID_GROUP: 'g2', UUID_app: 'a4' },
  { UUID_GROUP: 'g3', UUID_app: 'a5' },
  { UUID_GROUP: 'g3', UUID_app: 'a6' },
  { UUID_GROUP: 'g4', UUID_app: 'a8' },
];

export const mockLicenses: LicenseData[] = [
  { id: '1', name: 'Adobe Creative Cloud', key: 'XXXX-XXXX-XXXX-XXXX', expiry: '2025-12-31', status: 'active' },
  { id: '2', name: 'Microsoft Office 365', key: 'YYYY-YYYY-YYYY-YYYY', expiry: '2024-06-30', status: 'active' },
  { id: '3', name: 'JetBrains All Products Pack', key: 'ZZZZ-ZZZZ-ZZZZ-ZZZZ', expiry: '2023-11-15', status: 'expired' },
  { id: '4', name: 'Slack Pro Plan', key: 'SLACK-123-456', expiry: '2026-01-01', status: 'active' },
];

export const mockAssets: AssetData[] = [
  { id: '1', name: 'MacBook Pro 16"', type: 'Laptop', value: '$2,499', owner: 'Alice Johnson' },
  { id: '2', name: 'Dell UltraSharp 27"', type: 'Monitor', value: '$599', owner: 'Bob Smith' },
  { id: '3', name: 'iPhone 15 Pro', type: 'Mobile', value: '$999', owner: 'Charlie Brown' },
  { id: '4', name: 'Herman Miller Aeron', type: 'Furniture', value: '$1,200', owner: 'Diana Prince' },
];

export const mockChartData = [
  { name: 'Jan', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Feb', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Mar', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Apr', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'May', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Jun', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Jul', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Aug', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Sep', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Oct', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Nov', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Dec', total: Math.floor(Math.random() * 5000) + 1000 },
];

export const user_activity_logs: UserActivityLog[] = [
  {
    UUID_LOG: 'l1',
    UUID_USER: 'u1',
    username: 'admin',
    action: 'Login',
    details: 'User logged in successfully',
    timestamp: '2026-03-31 09:00:00',
    ip_address: '192.168.1.1'
  },
  {
    UUID_LOG: 'l2',
    UUID_USER: 'u2',
    username: 'jdoe',
    action: 'Login',
    details: 'User logged in successfully',
    timestamp: '2026-03-31 11:00:00',
    ip_address: '192.168.1.2'
  },
  {
    UUID_LOG: 'l3',
    UUID_USER: 'u1',
    username: 'admin',
    action: 'User Update',
    details: 'Updated user jdoe details',
    timestamp: '2026-03-31 11:05:00',
    ip_address: '192.168.1.1'
  },
  {
    UUID_LOG: 'l4',
    UUID_USER: 'u3',
    username: 'asmith',
    action: 'Login',
    details: 'User logged in successfully',
    timestamp: '2026-03-31 12:00:00',
    ip_address: '192.168.1.3'
  },
  {
    UUID_LOG: 'l5',
    UUID_USER: 'u1',
    username: 'admin',
    action: 'Logout',
    details: 'User logged out',
    timestamp: '2026-03-31 17:00:00',
    ip_address: '192.168.1.1'
  }
];
