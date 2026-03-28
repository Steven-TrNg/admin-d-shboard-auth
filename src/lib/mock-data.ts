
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
