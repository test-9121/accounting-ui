import { useAuthStore } from '@/stores/authStore';
import { Role } from '@/types/auth';
import { Button } from '@/components/ui/button';
import { 
  X, 
  LayoutDashboard, 
  Building2, 
  Search, 
  Lightbulb, 
  Settings,
  FileText,
  Calculator,
  Users,
  Package
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface MenuItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: Role[];
  badge?: string;
}

const menuItems: MenuItem[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'Businesses',
    path: '/businesses',
    icon: Building2,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'Expand Business',
    path: '/expand-business',
    icon: Search,
    roles: [Role.USER],
  },
  {
    label: 'Recommendations',
    path: '/recommendations',
    icon: Lightbulb,
    roles: [Role.USER],
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    roles: [Role.ADMIN],
  },
];

// Accounting menu items
const accountingMenuItems: MenuItem[] = [
  {
    label: 'Ledger',
    path: '/accounting/ledger',
    icon: FileText,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'Journal',
    path: '/accounting/journal',
    icon: Calculator,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'Inventory',
    path: '/accounting/inventory',
    icon: Package,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'GSTR Reports',
    path: '/accounting/gstr',
    icon: FileText,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'Payroll',
    path: '/accounting/payroll',
    icon: Users,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'Customers',
    path: '/accounting/customers',
    icon: Users,
    roles: [Role.ADMIN, Role.USER],
  },
  {
    label: 'Vendors',
    path: '/accounting/vendors',
    icon: Building2,
    roles: [Role.ADMIN, Role.USER],
  },
];

export function Sidebar() {
  const { user } = useAuthStore();
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const navigate = useNavigate();
  const location = useLocation();

  const filteredMenuItems = menuItems.filter((item) =>
    item.roles.includes(user?.role || Role.USER)
  );

  const filteredAccountingItems = accountingMenuItems.filter((item) =>
    item.roles.includes(user?.role || Role.USER)
  );

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          'h-screen w-64 border-r bg-card flex-shrink-0 overflow-hidden',
          'fixed left-0 top-0 z-50 transition-transform duration-300 lg:relative lg:z-auto lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo/Brand Section */}
          <div className="flex h-16 items-center justify-between border-b px-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold">Accounting UI</h2>
                <p className="text-xs text-muted-foreground">Enterprise</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* User Info Section */}
          {/* <div className="border-b px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email || ''}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  {user?.role || 'USER'}
                </Badge>
              </div>
            </div>
          </div> */}

          {/* Navigation */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-1">
              <div className="px-3 py-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Main Menu
                </p>
              </div>
              {filteredMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    variant={isActive ? 'secondary' : 'ghost'}
                    className={cn(
                      'w-full justify-start gap-3 h-10',
                      isActive && 'bg-secondary font-medium'
                    )}
                    onClick={() => {
                      navigate(item.path);
                      setSidebarOpen(false);
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <Badge variant="outline" className="text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                );
              })}

              {filteredAccountingItems.length > 0 && (
                <>
                  <div className="px-3 py-2 mt-6">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Accounting
                    </p>
                  </div>
                  {filteredAccountingItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Button
                        key={item.path}
                        variant={isActive ? 'secondary' : 'ghost'}
                        className={cn(
                          'w-full justify-start gap-3 h-10',
                          isActive && 'bg-secondary font-medium'
                        )}
                        onClick={() => {
                          navigate(item.path);
                          setSidebarOpen(false);
                        }}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="flex-1 text-left">{item.label}</span>
                      </Button>
                    );
                  })}
                </>
              )}
            </div>
          </ScrollArea>

          {/* Footer Section */}
          <div className="border-t p-4">
            <div className="text-xs text-muted-foreground text-center">
              <p>Version 1.0.0</p>
              <p className="mt-1">© {new Date().getFullYear()}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
