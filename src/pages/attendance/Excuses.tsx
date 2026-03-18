import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { FileText, CheckCircle2, XCircle, Search, Clock, CalendarDays, Paperclip } from 'lucide-react';

const mockExcuses = [
  { id: 1, student: 'فهد عبدالعزيز الرشيد', grade: 'الثالث ثانوي (ج)', date: '12 أكتوبر 2026', type: 'عذر طبي', status: 'معلق', submittedBy: 'ولي الأمر' },
  { id: 2, student: 'عمر عبدالرحمن الدوسري', grade: 'الثالث متوسط (ب)', date: '10 أكتوبر 2026', type: 'ظرف عائلي', status: 'مقبول', submittedBy: 'ولي الأمر' },
  { id: 3, student: 'سالم سعد الشهراني', grade: 'الأول ثانوي (أ)', date: '08 أكتوبر 2026', type: 'عذر طبي', status: 'مرفوض', submittedBy: 'ولي الأمر' },
];

const Excuses = () => {
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">إدارة الأعذار الطلبات</h2>
          <p className="text-muted-foreground">مراجعة واعتماد المبررات والأعذار المرفوعة من أولياء الأمور.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-amber-500/5 border-amber-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-amber-600 mb-1">طلبات معلقة</p>
              <p className="text-2xl font-bold">14</p>
            </div>
            <div className="p-3 bg-amber-500/10 rounded-full text-amber-600">
              <Clock className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-500/5 border-emerald-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-600 mb-1">تم قبولها (هذا الشهر)</p>
              <p className="text-2xl font-bold">82</p>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-destructive/5 border-destructive/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-destructive mb-1">تم رفضها</p>
              <p className="text-2xl font-bold">5</p>
            </div>
            <div className="p-3 bg-destructive/10 rounded-full text-destructive">
              <XCircle className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Excuses List */}
        <div className="lg:col-span-1 space-y-4">
           {mockExcuses.map(excuse => (
             <Card key={excuse.id} className={`cursor-pointer transition-all hover:border-primary/50 relative overflow-hidden ${excuse.status === 'معلق' ? 'border-amber-500/50 shadow-md' : ''}`}>
               {excuse.status === 'معلق' && <div className="absolute top-0 right-0 w-1 h-full bg-amber-500"></div>}
               <CardContent className="p-4">
                 <div className="flex justify-between items-start mb-2">
                   <h4 className="font-semibold text-sm">{excuse.student}</h4>
                   <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                     excuse.status === 'معلق' ? 'bg-amber-100 text-amber-700' :
                     excuse.status === 'مقبول' ? 'bg-emerald-100 text-emerald-700' :
                     'bg-destructive/10 text-destructive'
                   }`}>
                     {excuse.status}
                   </span>
                 </div>
                 <p className="text-xs text-muted-foreground mb-3">{excuse.grade}</p>
                 <div className="flex items-center gap-4 text-xs text-muted-foreground">
                   <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" /> {excuse.date}</span>
                   <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {excuse.type}</span>
                 </div>
               </CardContent>
             </Card>
           ))}
        </div>

        {/* Excuse Details View */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="border-b pb-4 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="mb-1">مراجعة عذر: فهد عبدالعزيز الرشيد</CardTitle>
                  <CardDescription>مُقدم من: ولي الأمر • غياب يوم الأحد 12 أكتوبر 2026</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20">رفض</Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">اعتماد العذر</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div>
                <h4 className="font-medium text-sm mb-2 text-muted-foreground">تفاصيل العذر</h4>
                <div className="bg-muted/30 p-4 rounded-lg border text-sm leading-relaxed">
                  نظراً لتعرض الابن لوعكة صحية طارئة متمثلة في ارتفاع بدرجة الحرارة وزيارة المستشفى صباح اليوم، نرجو التكرم بقبول عذره الطبي عن الحضور هذا اليوم. المرفقات تحتوي على التقرير الطبي.
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-2 text-muted-foreground">المرفقات</h4>
                <div className="flex items-center gap-3 border p-3 rounded-lg w-max bg-background hover:bg-muted/50 cursor-pointer transition-colors">
                  <div className="bg-primary/10 p-2 rounded text-primary">
                    <Paperclip className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">medical_report_fahad.pdf</p>
                    <p className="text-xs text-muted-foreground">1.2 MB</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-2 text-muted-foreground">ملاحظات الإدارة (اختياري)</h4>
                <textarea 
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[100px]"
                  placeholder="أضف ملاحظة ليراها ولي الأمر..."
                ></textarea>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Excuses;
