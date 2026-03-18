import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Plus, Trash2, Maximize2, GraduationCap, LayoutGrid } from 'lucide-react';

const SettingsAcademic = () => {
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight mb-1">المسارات والفصول</h2>
          <p className="text-sm text-muted-foreground">صيانة هيكل المدرسة: مسارات تعليمية، صفوف دراسية، وتوزيع الفصول.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Tracks/Grades Configuration */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3 border-b">
             <CardTitle className="flex items-center gap-2 text-lg">
               <GraduationCap className="w-5 h-5 text-primary" />
               المراحل والصفوف
             </CardTitle>
             <CardDescription>تعريف المراحل التعليمية المدعومة في مدرستك.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
             {/* Stage 1 */}
             <div className="bg-muted/30 p-3 rounded-xl border">
               <div className="flex items-center justify-between mb-3">
                 <h4 className="font-semibold text-sm">المرحلة المتوسطة (عام)</h4>
                 <div className="flex gap-2">
                   <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground"><Plus className="w-3 h-3 ml-1"/> إضافة صف</Button>
                 </div>
               </div>
               <div className="flex flex-wrap gap-2">
                 <span className="inline-flex items-center gap-1.5 bg-background border px-2.5 py-1 rounded-md text-xs font-medium cursor-default">
                   الأول متوسط
                   <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive cursor-pointer transition-colors" />
                 </span>
                 <span className="inline-flex items-center gap-1.5 bg-background border px-2.5 py-1 rounded-md text-xs font-medium cursor-default">
                   الثاني متوسط
                   <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive cursor-pointer transition-colors" />
                 </span>
                 <span className="inline-flex items-center gap-1.5 bg-background border px-2.5 py-1 rounded-md text-xs font-medium cursor-default">
                   الثالث متوسط
                   <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive cursor-pointer transition-colors" />
                 </span>
               </div>
             </div>

             {/* Stage 2 */}
             <div className="bg-muted/30 p-3 rounded-xl border">
               <div className="flex items-center justify-between mb-3">
                 <h4 className="font-semibold text-sm">المرحلة الثانوية (مسارات)</h4>
                 <div className="flex gap-2">
                   <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground"><Plus className="w-3 h-3 ml-1"/> إضافة صف</Button>
                 </div>
               </div>
               <div className="flex flex-wrap gap-2">
                 <span className="inline-flex items-center gap-1.5 bg-background border px-2.5 py-1 rounded-md text-xs font-medium cursor-default">
                   السنة الأولى المشتركة
                   <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive cursor-pointer transition-colors" />
                 </span>
                 <span className="inline-flex items-center gap-1.5 bg-background border px-2.5 py-1 rounded-md text-xs font-medium cursor-default">
                   الثاني ثانوي (مسار عام)
                   <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive cursor-pointer transition-colors" />
                 </span>
               </div>
             </div>

             <Button variant="outline" className="w-full border-dashed text-primary hover:text-primary">
               <Plus className="w-4 h-4 ml-2" />
               إضافة مرحلة تعليمية جديدة
             </Button>

          </CardContent>
        </Card>

        {/* Classes Configuration */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3 border-b">
             <CardTitle className="flex items-center gap-2 text-lg">
               <LayoutGrid className="w-5 h-5 text-emerald-600" />
               توزيع الفصول الدراسية
             </CardTitle>
             <CardDescription>إنشاء وتقسيم الشُعب داخل كل صف.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
             <div className="space-y-3 pb-4">
               <label className="text-sm font-medium">اختر الصف لعرض الفصول</label>
               <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                 <option>السنة الأولى المشتركة</option>
                 <option>الأول متوسط</option>
               </select>
             </div>

             <div className="space-y-2">
                
                {[
                  { name: 'فصل 1/1', capacity: 30, current: 28, room: 'قاعة 101' },
                  { name: 'فصل 1/2', capacity: 30, current: 29, room: 'قاعة 102' },
                  { name: 'فصل 1/3', capacity: 30, current: 25, room: 'قاعة 103' },
                ].map((classroom, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg bg-background hover:bg-muted/20 transition-colors">
                     <div>
                       <h5 className="font-semibold text-sm flex items-center gap-2">
                         {classroom.name}
                         <span className="bg-primary/10 text-primary text-[10px] px-1.5 py-0.5 rounded font-bold">{classroom.room}</span>
                       </h5>
                       <p className="text-xs text-muted-foreground mt-1">
                         الكثافة: {classroom.current} / {classroom.capacity} طالب
                       </p>
                     </div>
                     <div className="flex gap-1.5">
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Maximize2 className="w-4 h-4" /></Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                     </div>
                  </div>
                ))}

             </div>
             
             <div className="pt-2">
               <Button className="w-full">
                 <Plus className="w-4 h-4 ml-2" />
                 شعبة جديدة
               </Button>
             </div>
             
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default SettingsAcademic;
