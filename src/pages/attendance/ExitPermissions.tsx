import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { DoorOpen, Search, Check, X, Clock, AlertCircle } from 'lucide-react';

const mockPermissions = [
  { id: 1, student: 'أحمد صالح المحمد', grade: 'الثاني متوسط', exitTime: '10:00 ص', returnTime: '11:00 ص', reason: 'موعد مستشفى', status: 'خارج المدرسة', type: 'عودة متوقعة' },
  { id: 2, student: 'سعد محمد القحطاني', grade: 'الأول ثانوي', exitTime: '11:30 ص', returnTime: '-', reason: 'ظرف عائلي طارئ', status: 'خارج المدرسة', type: 'خروج نهائي' },
  { id: 3, student: 'خالد عبدالله السالم', grade: 'الثاني متوسط', exitTime: '08:30 ص', returnTime: '09:45 ص', reason: 'استكمال أوراق', status: 'عاد للمدرسة', type: 'عودة متوقعة' },
];

const ExitPermissions = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">أذونات الخروج</h2>
          <p className="text-muted-foreground">صلاحيات خروج وعودة الطلاب أثناء اليوم الدراسي.</p>
        </div>
        <Button className="gap-2">
          <DoorOpen className="w-4 h-4" />
          إصدار إذن جديد
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
         <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">الطلاب خارج المدرسة حالياً</p>
                <p className="text-2xl font-bold">2</p>
              </div>
              <div className="p-3 bg-amber-500/10 rounded-full text-amber-600">
                <DoorOpen className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
             <div className="relative w-full sm:w-80">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="بحث برقم الإذن أو اسم الطالب..." className="pr-9" />
             </div>
             <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
               <Button variant="secondary" size="sm" className="whitespace-nowrap bg-primary/10 text-primary border-transparent">الكل</Button>
               <Button variant="outline" size="sm" className="whitespace-nowrap">الخارجون الآن</Button>
               <Button variant="outline" size="sm" className="whitespace-nowrap">العائدون</Button>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="w-full overflow-auto">
              <table className="w-full caption-bottom text-sm text-right">
                <thead className="[&_tr]:border-b">
                  <tr className="border-b transition-colors hover:bg-muted/50 bg-muted/20">
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">الطالب</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">السبب</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">وقت الخروج</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">وقت العودة (المتوقع/الفعلي)</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">الحالة</th>
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {mockPermissions.map((permission) => (
                    <tr key={permission.id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">
                        <div className="font-medium">{permission.student}</div>
                        <div className="text-xs text-muted-foreground">{permission.grade}</div>
                      </td>
                      <td className="p-4 align-middle">
                        <div className="flex items-center gap-1.5">
                          {permission.type === 'خروج نهائي' ? <AlertCircle className="w-3.5 h-3.5 text-destructive" /> : <Clock className="w-3.5 h-3.5 text-muted-foreground" />}
                          {permission.reason}
                        </div>
                      </td>
                      <td className="p-4 align-middle">{permission.exitTime}</td>
                      <td className="p-4 align-middle">{permission.returnTime}</td>
                      <td className="p-4 align-middle">
                         <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                          ${permission.status === 'خارج المدرسة' ? 'bg-amber-500/10 text-amber-600 border-transparent' : 'bg-emerald-500/10 text-emerald-600 border-transparent'}
                        `}>
                          {permission.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-center">
                        {permission.status === 'خارج المدرسة' && permission.type === 'عودة متوقعة' ? (
                          <Button size="sm" variant="outline" className="text-emerald-600 border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700">
                             تسجيل عودة
                          </Button>
                        ) : (
                          <Button size="sm" variant="ghost" className="text-muted-foreground">عرض التفاصيل</Button>
                        )}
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

export default ExitPermissions;
