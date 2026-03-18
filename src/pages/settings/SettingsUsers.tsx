import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Search, UserPlus, Shield, Settings, MoreHorizontal } from 'lucide-react';

const mockUsers = [
  { id: 1, name: 'أحمد المحمد', role: 'مدير مدرسة', email: 'director@school.com', status: 'نشط', lastActive: 'قبل دقيقة' },
  { id: 2, name: 'صالح السالم', role: 'وكيل شؤون الطلاب', email: 'deputy@school.com', status: 'نشط', lastActive: 'قبل 15 دقيقة' },
  { id: 3, name: 'سناء الخالد', role: 'موجه طلابي', email: 'counselor@school.com', status: 'نشط', lastActive: 'اليوم، 08:30 ص' },
  { id: 4, name: 'عبدالله الرشيد', role: 'مراقب عام', email: 'supervisor@school.com', status: 'غير نشط', lastActive: 'منذ أسبوعين' },
  { id: 5, name: 'فاطمة العبدالرحمن', role: 'معلم', email: 'teacher@school.com', status: 'نشط', lastActive: 'اليوم، 10:00 ص' },
];

const SettingsUsers = () => {
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight mb-1">المستخدمون والصلاحيات</h2>
          <p className="text-sm text-muted-foreground">إدارة الطاقم الإداري والتعليمي وتخصيص مستويات الوصول للنظام.</p>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" />
          إضافة مستخدم
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
         <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-primary mb-1">إجمالي الطاقم</p>
                <p className="text-2xl font-bold">45</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">الإدارة والموجهين</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">المعلمين</p>
                <p className="text-2xl font-bold">37</p>
              </div>
            </CardContent>
          </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
             <div className="relative w-full sm:w-80">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="بحث بالاسم أو البريد..." className="pr-9" />
             </div>
             <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
               <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
                 <Shield className="w-4 h-4" />
                 إدارة الأدوار
               </Button>
               <Button variant="secondary" size="sm" className="gap-2 whitespace-nowrap">
                 <Settings className="w-4 h-4" />
                 إعدادات الوصول
               </Button>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="w-full overflow-auto">
              <table className="w-full caption-bottom text-sm text-right">
                <thead className="[&_tr]:border-b">
                  <tr className="border-b transition-colors hover:bg-muted/50 bg-muted/20">
                    <th className="h-10 px-4 text-right align-middle font-medium text-muted-foreground">الاسم</th>
                    <th className="h-10 px-4 text-right align-middle font-medium text-muted-foreground">الدور والتخصص</th>
                    <th className="h-10 px-4 text-right align-middle font-medium text-muted-foreground">الحساب</th>
                    <th className="h-10 px-4 text-right align-middle font-medium text-muted-foreground">آخر ظهور</th>
                    <th className="h-10 px-4 text-center align-middle font-medium text-muted-foreground">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {mockUsers.map((user) => (
                    <tr key={user.id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">
                        <div className="font-medium">{user.name}</div>
                        <div className="text-xs text-muted-foreground">{user.email}</div>
                      </td>
                      <td className="p-4 align-middle">
                        <span className="inline-flex items-center rounded-md border bg-background px-2 py-0.5 text-xs font-semibold shadow-sm">
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 align-middle">
                         <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                          ${user.status === 'نشط' ? 'bg-emerald-500/10 text-emerald-600 border-transparent' : 'bg-muted text-muted-foreground border-transparent'}
                        `}>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-muted-foreground text-xs">{user.lastActive}</td>
                      <td className="p-4 align-middle text-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="text-xs text-muted-foreground mt-4 text-center">
             يحصل المعلمون على صلاحيات الرصد فقط (بدون تعديل استرجاعي)، بينما يملك الإداريون صلاحيات موسعة حسب أدوارهم.
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsUsers;
