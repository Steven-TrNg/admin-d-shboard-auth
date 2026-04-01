
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, SidebarInset, SidebarGroup, SidebarGroupContent, SidebarGroupLabel } from '@/components/ui/sidebar';
import { LayoutDashboard, Users, Settings, LogOut, Search, Bell, FileText, Key, Package, Database, Code, CreditCard, UserPlus, Activity, Shield, Layout } from 'lucide-react';
import { Link, useNavigate } from '@tanstack/react-router';
import { auth } from '@/src/lib/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useMemo } from 'react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

// Icon mapping based on app name or class
const getIcon = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('user')) return <Users className="h-4 w-4" />;
  if (n.includes('group')) return <Users className="h-4 w-4" />;
  if (n.includes('code') || n.includes('editor')) return <Code className="h-4 w-4" />;
  if (n.includes('database') || n.includes('db')) return <Database className="h-4 w-4" />;
  if (n.includes('payroll') || n.includes('finance')) return <CreditCard className="h-4 w-4" />;
  if (n.includes('recruitment')) return <UserPlus className="h-4 w-4" />;
  if (n.includes('log')) return <Activity className="h-4 w-4" />;
  if (n.includes('license')) return <Key className="h-4 w-4" />;
  if (n.includes('asset')) return <Package className="h-4 w-4" />;
  return <FileText className="h-4 w-4" />;
};

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const user = auth.getUser();
  const allowedApps = useMemo(() => auth.getUserApps(), [user?.id]);

  // Group apps by app_class
  const groupedApps = useMemo(() => {
    const groups: Record<string, typeof allowedApps> = {};
    allowedApps.forEach(app => {
      if (!groups[app.app_class]) {
        groups[app.app_class] = [];
      }
      groups[app.app_class].push(app);
    });
    return groups;
  }, [allowedApps]);

  const handleLogout = () => {
    auth.logout();
    navigate({ to: '/login' });
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b px-4 py-2">
            <div className="flex items-center gap-2 font-bold">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                A
              </div>
              <span className="truncate group-data-[collapsible=icon]:hidden">Admin Pro</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>General</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="Dashboard">
                      <Link to="/" className="flex items-center gap-2">
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {Object.entries(groupedApps).map(([className, apps]) => (
              <SidebarGroup key={className}>
                <SidebarGroupLabel>{className}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {apps.map(app => (
                      <SidebarMenuItem key={app.UUID_APP}>
                        <SidebarMenuButton asChild tooltip={app.App_name}>
                          <Link to={app.app_route as any} className="flex items-center gap-2">
                            {getIcon(app.App_name)}
                            <span>{app.App_name}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}

            <SidebarGroup>
              <SidebarGroupLabel>Inventory (Static)</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="Licenses">
                      <Link to="/inventory/licenses" className="flex items-center gap-2">
                        <Key className="h-4 w-4" />
                        <span>Licenses</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  {auth.isInGroup('Admins') && (
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip="Assets">
                        <Link to="/inventory/assets" className="flex items-center gap-2">
                          <Package className="h-4 w-4" />
                          <span>Assets</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {auth.isInGroup('Admins') && (
              <SidebarGroup>
                <SidebarGroupLabel>Administration</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip="Activity Logs">
                        <Link to="/logs" className="flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          <span>Activity Logs</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip="Groups Management">
                        <Link to="/groups" className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          <span>Groups Management</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip="Pages Management">
                        <Link to="/pages" className="flex items-center gap-2">
                          <Layout className="h-4 w-4" />
                          <span>Pages Management</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>
          <SidebarFooter className="border-t p-4">
            <SidebarMenu>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<SidebarMenuButton className="w-full justify-start gap-2" />}>
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback>{user?.username?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="truncate group-data-[collapsible=icon]:hidden">{user?.username}</span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>My Account ({user?.groups?.join(', ') || 'No groups'})</DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
            <SidebarTrigger />
            <h1 className="text-lg font-semibold">{title}</h1>
            <div className="ml-auto flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-64 pl-8"
                />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
            </div>
          </header>
          <main className="flex-1 p-6">
            {auth.isInGroup('Admins') && (
              <div className="mb-6 rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Admin Panel</h2>
                    <p className="text-xs text-muted-foreground">Quick access to administrative tools and system overview.</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => navigate({ to: '/admin-tools' })}>Admin Tools</Button>
                    <Button size="sm" variant="outline" onClick={() => navigate({ to: '/logs' })}>Activity Logs</Button>
                    <Button size="sm" variant="outline" onClick={() => navigate({ to: '/groups' })}>Groups Management</Button>
                    <Button size="sm" variant="outline" onClick={() => navigate({ to: '/pages' })}>Pages Management</Button>
                  </div>
                </div>
              </div>
            )}
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
