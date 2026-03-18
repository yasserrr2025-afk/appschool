import React from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { School, Settings as SettingsIcon, Users, CalendarDays, Shield, LayoutGrid } from 'lucide-react';

const SettingsLayout = () => {
    
  const settingNavItems = [
    { name: 'الملف المدرسي', icon: <School className="w-4 h-4" />, path: '/dashboard/settings/profile' },
    { name: 'التقويم الأكاديمي', icon: <CalendarDays className="w-4 h-4" />, path: '/dashboard/settings/calendar' },
    { name: 'المسارات والفصول', icon: <LayoutGrid className="w-4 h-4" />, path: '/dashboard/settings/academic' },
    { name: 'المستخدمين والصلاحيات', icon: <Users className="w-4 h-4" />, path: '/dashboard/settings/users' },
    { name: 'سياسات الانضباط', icon: <Shield className="w-4 h-4" />, path: '/dashboard/settings/policies' },
    { name: 'إعدادات النظام', icon: <SettingsIcon className="w-4 h-4" />, path: '/dashboard/settings/general' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-1">إعدادات النظام</h2>
        <p className="text-muted-foreground">إدارة هيكل المدرسة، التقويم الأكاديمي، وسياسات المنصة الخالية.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        
        {/* Settings Navigation */}
        <div className="w-full md:w-64 flex-shrink-0 group">
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0 h-full">
            {settingNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                    isActive 
                      ? 'bg-primary text-primary-foreground font-medium shadow-sm' 
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground font-medium'
                  }`
                }
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 w-full min-h-[500px]">
           <Outlet />
        </div>

      </div>
    </div>
  );
};

export default SettingsLayout;
