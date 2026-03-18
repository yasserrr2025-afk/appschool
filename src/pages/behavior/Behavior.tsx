import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { AlertTriangle, Plus, Search, ThumbsDown, ThumbsUp, Hash } from 'lucide-react';

const mockIncidents = [
  { id: 101, student: 'فهد عبدالعزيز الرشيد', grade: 'الثالث ثانوي (ج)', type: 'استخدام الهاتف', severity: 'متوسطة', date: 'اليوم، 10:30 ص', teacher: 'أ. صالح المحمد', points: -3 },
  { id: 102, student: 'سعد محمد القحطاني', grade: 'الأول ثانوي (أ)', type: 'مشاركة متميزة', severity: 'إيجابي', date: 'اليوم، 09:15 ص', teacher: 'أ. عبدالله السالم', points: '+5' },
  { id: 103, student: 'عمر عبدالرحمن الدوسري', grade: 'الثالث متوسط (ب)', type: 'شجار مع زميل', severity: 'عالية', date: 'أمس، 12:00 م', teacher: 'أ. خالد الرشيد', points: -10 },
];

const Behavior = () => {
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">السلوك والانضباط</h2>
          <p className="text-muted-foreground">رصد وإدارة المواقف السلوكية الإيجابية والمخالفات للطلاب.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          رصد موقف جديد
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Quick Stats Sidebar */}
        <div className="md:col-span-1 space-y-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">المؤشر الأسبوعي</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">94%</div>
              <p className="text-xs text-muted-foreground">نسبة الانضباط السلوكي بالمدرسة. مرتفع بـ 2% عن الأسبوع الماضي.</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium">مواقف إيجابية</CardTitle>
              <ThumbsUp className="w-4 h-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">45</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium">مخالفات مسجلة</CardTitle>
              <ThumbsDown className="w-4 h-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">12</div>
            </CardContent>
          </Card>
        </div>

        {/* Incidents Feed */}
        <div className="md:col-span-3">
          <Card className="h-full">
            <CardHeader className="pb-4 border-b">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <CardTitle>سجل الوقائع الأخير</CardTitle>
                <div className="relative w-full sm:w-64">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="بحث بالاسم أو الواقعة..." className="pr-9 h-9" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
               <div className="divide-y">
                 {mockIncidents.map((incident) => (
                   <div key={incident.id} className="p-4 hover:bg-muted/30 transition-colors">
                     <div className="flex justify-between items-start mb-2">
                       <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                           incident.severity === 'عالية' ? 'bg-destructive/10 text-destructive' :
                           incident.severity === 'إيجابي' ? 'bg-emerald-500/10 text-emerald-600' :
                           'bg-amber-500/10 text-amber-600'
                         }`}>
                           {incident.severity === 'إيجابي' ? <ThumbsUp className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                         </div>
                         <div>
                           <p className="font-semibold text-sm">{incident.student}</p>
                           <p className="text-xs text-muted-foreground">{incident.grade} • {incident.date}</p>
                         </div>
                       </div>
                       <div className={`text-sm font-bold px-3 py-1 rounded-full ${
                           incident.severity === 'إيجابي' ? 'bg-emerald-100 text-emerald-700' : 'bg-muted text-muted-foreground'
                       }`}>
                         {incident.points} نقطة
                       </div>
                     </div>
                     
                     <div className="ml-14 mt-1 bg-background border px-4 py-3 rounded-lg text-sm">
                       <p className="font-medium mb-1 flex items-center gap-2">
                         <Hash className="w-3 h-3 text-muted-foreground" />
                         {incident.type}
                       </p>
                       <p className="text-muted-foreground text-xs flex items-center gap-1.5 mt-2">
                          بواسطة: {incident.teacher}
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold mr-2 ${
                            incident.severity === 'عالية' ? 'bg-destructive/10 text-destructive' :
                            incident.severity === 'إيجابي' ? 'bg-emerald-500/10 text-emerald-600' :
                            'bg-amber-500/10 text-amber-600'
                          }`}>
                            {incident.severity}
                          </span>
                       </p>
                     </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Behavior;
