import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { ShieldAlert, Plus, Edit2, Trash2 } from 'lucide-react';

const SettingsPolicies = () => {
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight mb-1">سياسات الانضباط (لائحة السلوك)</h2>
          <p className="text-sm text-muted-foreground">تخصيص قواعد السلوك، درجات المخالفات، والإجراءات المتخذة حيالها.</p>
        </div>
        <Button className="gap-2 bg-amber-600 hover:bg-amber-700 text-white">
          <Plus className="w-4 h-4" />
          إضافة بند جديد
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Categories Sidebar */}
        <div className="lg:col-span-1 space-y-4">
           <Card>
             <CardHeader className="pb-3 border-b">
               <CardTitle className="text-sm flex items-center justify-between">
                 فئات المخالفات
                 <Button variant="ghost" size="icon" className="h-6 w-6"><Plus className="w-4 h-4" /></Button>
               </CardTitle>
             </CardHeader>
             <CardContent className="p-2">
                <Button variant="secondary" className="w-full justify-start text-right bg-primary/10 text-primary mb-1">
                  الدرجة الأولى (بسيطة)
                </Button>
                <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground mb-1">
                  الدرجة الثانية (متوسطة)
                </Button>
                <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground mb-1">
                  الدرجة الثالثة (كبيرة)
                </Button>
                <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground mb-1 text-destructive hover:bg-destructive/10 hover:text-destructive">
                  الدرجة الرابعة (خطيرة جداً)
                </Button>
             </CardContent>
           </Card>
           
           <Card className="bg-muted/30">
             <CardContent className="p-4">
               <div className="flex items-start gap-3">
                 <ShieldAlert className="w-5 h-5 text-amber-500 mt-0.5" />
                 <p className="text-xs leading-relaxed text-muted-foreground">
                   هذه السياسات تنعكس مباشرة في <strong>تطبيق ولي الأمر</strong> و<strong>حساب المعلم</strong> وتؤثر على رصيد نقاط الطالب في نظام التعزيز.
                 </p>
               </div>
             </CardContent>
           </Card>
        </div>

        {/* Policy Items List */}
        <div className="lg:col-span-2 space-y-4">
           
           {[
             { id: 1, title: 'الغياب بدون عذر مقبول', points: -1, action: 'إشعار ولي الأمر' },
             { id: 2, title: 'التأخر عن الحصة الدراسية أو الطابور', points: -1, action: 'حسم درجة المواظبة' },
             { id: 3, title: 'إعاقة سير الحصة أو عدم التقيد بتعليمات المعلم', points: -2, action: 'تعهد خطي' },
             { id: 4, title: 'استخدام الهاتف المحمول داخل المدرسة', points: -3, action: 'مصادرة الجهاز + إشعار' },
             { id: 5, title: 'عدم إحضار الكتب أو الأدوات المدرسية', points: -1, action: 'تنبيه شفهي' },
           ].map((policy) => (
             <Card key={policy.id} className="hover:border-primary/30 transition-colors">
               <CardContent className="p-4 flex items-start justify-between">
                 <div>
                   <h4 className="font-semibold text-sm mb-1">{policy.title}</h4>
                   <p className="text-xs text-muted-foreground flex items-center gap-2">
                     <span className="bg-muted px-2 py-0.5 rounded-md text-foreground font-medium">الإجراء: {policy.action}</span>
                     <span className="text-destructive font-bold">{policy.points} نقطة سلوك</span>
                   </p>
                 </div>
                 <div className="flex items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
                   <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary"><Edit2 className="w-4 h-4" /></Button>
                   <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"><Trash2 className="w-4 h-4" /></Button>
                 </div>
               </CardContent>
             </Card>
           ))}
           
        </div>

      </div>
    </div>
  );
};

export default SettingsPolicies;
