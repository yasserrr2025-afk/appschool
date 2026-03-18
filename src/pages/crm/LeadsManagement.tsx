import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Search, Plus, Filter, Phone, Mail, MoreHorizontal, CalendarClock, UserCheck } from 'lucide-react';

const mockLeads = [
  { id: 1, studentName: 'يوسف العبدالله', parentName: 'عبدالله السعد', grade: 'الأول الابتدائي', status: 'جديد', date: 'منذ ساعتين', phone: '0501234567' },
  { id: 2, studentName: 'ريما القحطاني', parentName: 'سعد القحطاني', grade: 'الأول متوسط', status: 'تم التواصل', date: 'أمس', phone: '0559876543' },
  { id: 3, studentName: 'تركي الدوسري', parentName: 'محمد الدوسري', grade: 'الثاني ثانوي', status: 'مقابلة مجدولة', date: 'منذ يومين', phone: '0501112233' },
  { id: 4, studentName: 'سارة الخالد', parentName: 'خالد الفهد', grade: 'الثالث الابتدائي', status: 'مقبول', date: 'منذ أسبوع', phone: '0544556677' },
];

const LeadsManagement = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">إدارة التسجيل والقبول (CRM)</h2>
          <p className="text-muted-foreground">متابعة طلبات التسجيل الجديدة، التواصل مع أولياء الأمور، وإدارة مسار القبول.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة طلب يدوي
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
         <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 flex flex-col justify-center">
              <p className="text-sm font-medium text-primary mb-1">طلبات جديدة</p>
              <p className="text-2xl font-bold">12</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col justify-center">
              <p className="text-sm font-medium text-muted-foreground mb-1">جاري التواصل</p>
              <p className="text-2xl font-bold">8</p>
            </CardContent>
          </Card>
          <Card>
             <CardContent className="p-4 flex flex-col justify-center">
              <p className="text-sm font-medium text-muted-foreground mb-1">مقابلات مسجلة</p>
              <p className="text-2xl font-bold">3</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col justify-center">
              <p className="text-sm font-medium text-muted-foreground mb-1">تمت الموافقة (هذا الشهر)</p>
              <p className="text-2xl font-bold">24</p>
            </CardContent>
          </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
             <div className="relative w-full sm:w-80">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="بحث باسم الطالب، ولي الأمر، أو الجوال..." className="pr-9 h-10" />
             </div>
             <div className="flex gap-2 w-full sm:w-auto">
               <Button variant="outline" size="sm" className="gap-2 text-muted-foreground">
                 <Filter className="w-4 h-4" />
                 تصفية
               </Button>
               <Button variant="secondary" size="sm" className="text-muted-foreground">تصدير</Button>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="w-full overflow-auto">
              <table className="w-full caption-bottom text-sm text-right">
                <thead className="[&_tr]:border-b">
                  <tr className="border-b transition-colors hover:bg-muted/50 bg-muted/20">
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">الطالب / المرحلة</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">ولي الأمر / التواصل</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">تاريخ الطلب</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">حالة الطلب</th>
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {mockLeads.map((lead) => (
                    <tr key={lead.id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">
                        <div className="font-semibold text-primary">{lead.studentName}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{lead.grade}</div>
                      </td>
                      <td className="p-4 align-middle">
                        <div className="font-medium">{lead.parentName}</div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                           <span className="flex items-center gap-1 hover:text-primary cursor-pointer"><Phone className="w-3 h-3" /> {lead.phone}</span>
                           <span className="flex items-center gap-1 hover:text-primary cursor-pointer"><Mail className="w-3 h-3" /> رسالة</span>
                        </div>
                      </td>
                      <td className="p-4 align-middle text-muted-foreground text-sm">{lead.date}</td>
                      <td className="p-4 align-middle">
                         <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                          ${lead.status === 'جديد' ? 'bg-blue-500/10 text-blue-600 border-blue-200' : 
                            lead.status === 'تم التواصل' ? 'bg-amber-500/10 text-amber-600 border-amber-200' :
                            lead.status === 'مقابلة مجدولة' ? 'bg-purple-500/10 text-purple-600 border-purple-200' :
                            'bg-emerald-500/10 text-emerald-600 border-emerald-200'}
                        `}>
                          {lead.status === 'مقابلة مجدولة' && <CalendarClock className="w-3 h-3 ml-1" />}
                          {lead.status === 'مقبول' && <UserCheck className="w-3 h-3 ml-1" />}
                          {lead.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-center">
                        <div className="flex items-center justify-center gap-2">
                           {lead.status === 'جديد' && (
                             <Button size="sm" variant="outline" className="h-8">تحديث الحالة</Button>
                           )}
                           <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-muted border-none">
                             <MoreHorizontal className="h-4 w-4" />
                           </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LeadsManagement;
