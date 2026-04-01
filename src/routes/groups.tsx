
import { useState } from 'react';
import { createRoute, redirect, useRouter } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Group_info as initialGroups, user_in_group as mockUserInGroup, Group_app as mockGroupApp, user_info as mockUsers, app_info as mockApps } from '@/src/lib/mock-data';
import { GroupInfo, GroupApp, AppInfo } from '@/src/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuGroup, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { MoreHorizontal, Search, Users, Shield, Trash2, Edit, ChevronLeft, ChevronRight, LayoutGrid, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/groups',
  component: GroupsComponent,
});

function GroupsComponent() {
  const router = useRouter();
  const [groups, setGroups] = useState<GroupInfo[]>(initialGroups);
  const [groupApps, setGroupApps] = useState<GroupApp[]>(mockGroupApp);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isManagePagesOpen, setIsManagePagesOpen] = useState(false);
  const [appSearchTerm, setAppSearchTerm] = useState('');
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());
  const [currentGroup, setCurrentGroup] = useState<GroupInfo | null>(null);
  const [selectedAppIds, setSelectedAppIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [newGroup, setNewGroup] = useState<Partial<GroupInfo>>({
    group_name: '',
    discripton: '',
  });

  const filteredGroups = groups.filter(group => 
    group.group_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.discripton.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredGroups.length / itemsPerPage);
  const paginatedGroups = filteredGroups.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleAddGroup = () => {
    if (!newGroup.group_name) {
      toast.error('Please fill in all required fields');
      return;
    }
    const groupToAdd: GroupInfo = {
      UUID_GROUP: `g${groups.length + 1}`,
      group_name: newGroup.group_name,
      discripton: newGroup.discripton || '',
      UPDATE_USER: auth.getUser()?.username || 'system',
      UPDATE_TIME: new Date().toISOString().replace('T', ' ').split('.')[0],
    };
    setGroups([...groups, groupToAdd]);
    setIsAddDialogOpen(false);
    setNewGroup({ group_name: '', discripton: '' });
    auth.logActivity('Group Creation', `Created new group: ${groupToAdd.group_name}`);
    toast.success('Group added successfully');
  };

  const handleEditGroup = () => {
    if (!currentGroup) return;
    setGroups(groups.map(g => g.UUID_GROUP === currentGroup.UUID_GROUP ? currentGroup : g));
    setIsEditDialogOpen(false);
    auth.logActivity('Group Update', `Updated group details for: ${currentGroup.group_name}`);
    toast.success('Group updated successfully');
  };

  const handleDeleteGroup = (id: string) => {
    const groupToDelete = groups.find(g => g.UUID_GROUP === id);
    setGroups(groups.filter(g => g.UUID_GROUP !== id));
    if (groupToDelete) {
      auth.logActivity('Group Deletion', `Deleted group: ${groupToDelete.group_name}`);
    }
    toast.success('Group deleted successfully');
  };

  const getGroupUsersCount = (groupId: string) => {
    return mockUserInGroup.filter(ug => ug.UUID_GROUP === groupId).length;
  };

  const getGroupApps = (groupId: string) => {
    return groupApps
      .filter(ga => ga.UUID_GROUP === groupId)
      .map(ga => {
        const app = mockApps.find(a => a.UUID_APP === ga.UUID_app);
        return app?.App_name || 'Unknown';
      });
  };

  const handleManagePages = (group: GroupInfo) => {
    setCurrentGroup(group);
    const currentAppIds = groupApps
      .filter(ga => ga.UUID_GROUP === group.UUID_GROUP)
      .map(ga => ga.UUID_app);
    setSelectedAppIds(currentAppIds);
    setAppSearchTerm('');
    setCollapsedCategories(new Set());
    setIsManagePagesOpen(true);
  };

  const saveGroupPages = () => {
    if (!currentGroup) return;

    const otherGroupApps = groupApps.filter(ga => ga.UUID_GROUP !== currentGroup.UUID_GROUP);
    const newGroupApps = selectedAppIds.map(appId => ({
      UUID_GROUP: currentGroup.UUID_GROUP,
      UUID_app: appId
    }));

    setGroupApps([...otherGroupApps, ...newGroupApps]);
    setIsManagePagesOpen(false);
    auth.logActivity('Group Access Update', `Updated page access for group: ${currentGroup.group_name}`);
    toast.success('Group pages updated successfully');
  };

  const toggleAppSelection = (appId: string) => {
    setSelectedAppIds(prev => 
      prev.includes(appId) 
        ? prev.filter(id => id !== appId) 
        : [...prev, appId]
    );
  };

  const toggleCategory = (category: string) => {
    setCollapsedCategories(prev => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  const filteredAppsByCategory = Object.entries(
    mockApps.reduce((acc, app) => {
      if (!acc[app.app_class]) acc[app.app_class] = [];
      
      const matchesSearch = 
        app.App_name.toLowerCase().includes(appSearchTerm.toLowerCase()) ||
        app.app_route.toLowerCase().includes(appSearchTerm.toLowerCase());
        
      if (matchesSearch) {
        acc[app.app_class].push(app);
      }
      return acc;
    }, {} as Record<string, AppInfo[]>)
  ).filter(([_, apps]) => apps.length > 0);

  return (
    <DashboardLayout title="Groups Management">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search groups..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger render={<Button className="gap-2" />}>
              <Shield className="h-4 w-4" />
              Add Group
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Group</DialogTitle>
                <DialogDescription>
                  Create a new security group.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="group_name">Group Name</Label>
                  <Input 
                    id="group_name" 
                    placeholder="e.g. Managers" 
                    value={newGroup.group_name || ""} 
                    onChange={(e) => setNewGroup({...newGroup, group_name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="discripton">Description</Label>
                  <Input 
                    id="discripton" 
                    placeholder="Group description" 
                    value={newGroup.discripton || ""} 
                    onChange={(e) => setNewGroup({...newGroup, discripton: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddGroup}>Create Group</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Group Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Users</TableHead>
                <TableHead>Apps Access</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedGroups.length > 0 ? (
                paginatedGroups.map((group) => (
                  <TableRow key={group.UUID_GROUP}>
                    <TableCell className="font-medium">{group.group_name}</TableCell>
                    <TableCell>{group.discripton}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{getGroupUsersCount(group.UUID_GROUP)} users</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {getGroupApps(group.UUID_GROUP).map(app => (
                          <Badge key={app} variant="outline">
                            {app}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{group.UPDATE_TIME}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger render={
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        } />
                        <DropdownMenuContent align="end">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => {
                              setCurrentGroup(group);
                              setIsEditDialogOpen(true);
                            }}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Group
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleManagePages(group)}>
                              <LayoutGrid className="mr-2 h-4 w-4" />
                              Manage Pages
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-destructive focus:text-destructive"
                            onClick={() => handleDeleteGroup(group.UUID_GROUP)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Group
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No groups found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-2 py-4">
            <div className="text-sm text-muted-foreground">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredGroups.length)} of {filteredGroups.length} groups
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    className="w-8 h-8 p-0"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Group Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Group</DialogTitle>
            <DialogDescription>
              Update group information.
            </DialogDescription>
          </DialogHeader>
          {currentGroup && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-group_name">Group Name</Label>
                <Input 
                  id="edit-group_name" 
                  value={currentGroup.group_name}
                  onChange={(e) => currentGroup && setCurrentGroup({...currentGroup, group_name: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-discripton">Description</Label>
                <Input 
                  id="edit-discripton" 
                  value={currentGroup.discripton}
                  onChange={(e) => currentGroup && setCurrentGroup({...currentGroup, discripton: e.target.value})}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleEditGroup}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Manage Pages Dialog */}
      <Dialog open={isManagePagesOpen} onOpenChange={setIsManagePagesOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Manage Pages Access</DialogTitle>
            <DialogDescription>
              Select the pages that members of <strong>{currentGroup?.group_name}</strong> can access.
            </DialogDescription>
          </DialogHeader>
          <div className="relative my-2">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search pages by name or route..."
              className="pl-8"
              value={appSearchTerm}
              onChange={(e) => setAppSearchTerm(e.target.value)}
            />
          </div>
          <div className="grid gap-4 py-4 max-h-[400px] overflow-y-auto pr-2">
            {filteredAppsByCategory.length > 0 ? (
              filteredAppsByCategory.map(([category, apps]) => {
                const isCollapsed = collapsedCategories.has(category);
                return (
                  <div key={category} className="space-y-2">
                    <button 
                      onClick={() => toggleCategory(category)}
                      className="flex items-center gap-2 w-full text-left group"
                    >
                      <ChevronDown className={cn(
                        "h-4 w-4 text-muted-foreground transition-transform duration-200",
                        isCollapsed && "-rotate-90"
                      )} />
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex-1">
                        {category}
                        <span className="ml-2 text-xs font-normal lowercase">({apps.length} pages)</span>
                      </h4>
                    </button>
                    {!isCollapsed && (
                      <div className="grid gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
                        {apps.map(app => (
                          <div key={app.UUID_APP} className="flex items-center justify-between space-x-2 rounded-md border p-3 hover:bg-accent transition-colors">
                            <Label 
                              htmlFor={`app-${app.UUID_APP}`}
                              className="flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {app.App_name}
                              <span className="block mt-1 text-xs text-muted-foreground font-normal">{app.app_route}</span>
                            </Label>
                            <Switch 
                              id={`app-${app.UUID_APP}`} 
                              checked={selectedAppIds.includes(app.UUID_APP)}
                              onCheckedChange={() => toggleAppSelection(app.UUID_APP)}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Search className="h-8 w-8 mx-auto mb-2 opacity-20" />
                <p>No pages match your search.</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsManagePagesOpen(false)}>Cancel</Button>
            <Button onClick={saveGroupPages}>Save Access Rules</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
