import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  UserCheck, 
  AlertCircle, 
  ShieldCheck, 
  LogOut, 
  Settings,
  Bell,
  Menu,
  School
} from 'lucide-react';
import { Button } from '../ui/button';

const DashboardLayout = () => {
  const navigate = useNavigate();
  // TODO: Add actual auth state and school context
  const schoolName = "مدرسة الأجيال الأهلية";
  const userRole = "مدير مدرسة";
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    // TODO: Implement Supabase Logout
    navigate('/auth/login');
  };

  const navItems = [
    { name: 'الرئيسية', icon: <BarChart3 className="w-5 h-5" />, path: '/dashboard' },
    { name: 'الطلاب', icon: <Users className="w-5 h-5" />, path: '/dashboard/students' },
    { name: 'الحضور والغياب', icon: <UserCheck className="w-5 h-5" />, path: '/dashboard/attendance' },
    { name: 'الاستئذانات', icon: <AlertCircle className="w-5 h-5" />, path: '/dashboard/permissions' },
    { name: 'إدارة الأعذار', icon: <ShieldCheck className="w-5 h-5" />, path: '/dashboard/excuses' },
    { name: 'السلوك والانضباط', icon: <AlertCircle className="w-5 h-5" />, path: '/dashboard/behavior' },
    { name: 'التسجيل والقبول', icon: <Users className="w-5 h-5" />, path: '/dashboard/crm' },
    { name: 'الإشعارات', icon: <Bell className="w-5 h-5" />, path: '/dashboard/notifications' },
    { name: 'الماسح الضوئي', icon: <BarChart3 className="w-5 h-5" />, path: '/dashboard/qr-scanner' },
    { name: 'مركز الدعم', icon: <ShieldCheck className="w-5 h-5" />, path: '/dashboard/support' },
    { name: 'التقارير', icon: <BarChart3 className="w-5 h-5" />, path: '/dashboard/reports' },
  ];

  return (
    <div className="min-h-screen bg-muted/20 flex font-sans" dir="rtl">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-background border-l fixed h-full z-10 transition-all duration-300">
        <div className="h-16 flex items-center px-6 border-b gap-3">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <School className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-sm tracking-tight leading-none mb-1">{schoolName}</h2>
            <span className="text-xs text-muted-foreground">{userRole}</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t space-y-2">
          <NavLink 
            to="/dashboard/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`
            }
          >
            <Settings className="w-5 h-5" />
            الإعدادات
          </NavLink>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            تسجيل خروج
          </button>
        </div>
      </aside>

      {/* Mobile Header & Menu overlay (simplified for prototype) */}
      <div className="md:hidden fixed top-0 w-full h-16 bg-background border-b flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <School className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">EduPulse</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative text-muted-foreground">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:mr-64 pt-16 md:pt-0 min-h-screen transition-all duration-300">
        {/* Desktop Top Header */}
        <header className="hidden md:flex h-16 bg-background/80 backdrop-blur-sm border-b items-center justify-between px-8 sticky top-0 z-40">
          <h1 className="text-xl font-semibold tracking-tight">EDU<span className="text-primary">PULSE</span></h1>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="hidden lg:flex gap-2 text-muted-foreground">
              <span>الفصل الدراسي الحالي: الأول 1446</span>
            </Button>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
            </Button>
            <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm">
              أ
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
      
    </div>
  );
};

export default DashboardLayout;
