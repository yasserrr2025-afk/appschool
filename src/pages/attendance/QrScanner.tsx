import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { QrCode, ScanLine, UserCheck, AlertTriangle } from 'lucide-react';

const QrScanner = () => {
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">الماسح الضوئي (QR Gate)</h2>
          <p className="text-muted-foreground">تسجيل الحضور والانصراف السريع عبر كاميرا الجهاز المحمول أو قارئ الباركود.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <QrCode className="w-4 h-4" />
          توليد بطاقات الطلاب
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Scanner Interface */}
        <Card className="border-2 border-primary/20 shadow-md relative overflow-hidden">
           <div className="absolute inset-0 bg-primary/[0.02]"></div>
           <CardHeader className="text-center pb-2 relative z-10">
             <CardTitle className="flex flex-col items-center gap-3">
               <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary animate-pulse">
                 <ScanLine className="w-8 h-8" />
               </div>
               الكاميرا نشطة
             </CardTitle>
             <CardDescription>قم بتوجيه رمز الاستجابة السريعة (QR) الخاص بالطالب أمام الكاميرا</CardDescription>
           </CardHeader>
           <CardContent className="relative z-10 flex flex-col items-center pt-4 pb-8 border-b">
              {/* Fake camera feed area */}
              <div className="w-full max-w-sm aspect-square bg-black rounded-2xl relative overflow-hidden shadow-inner border-[4px] border-muted">
                 {/* Scanner animation line */}
                 <div className="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_15px_3px_#3b82f6] animate-[scan_2s_ease-in-out_infinite]"></div>
                 
                 {/* Corner markers */}
                 <div className="absolute top-6 left-6 w-8 h-8 border-t-4 border-l-4 border-white/50 rounded-tl-lg"></div>
                 <div className="absolute top-6 right-6 w-8 h-8 border-t-4 border-r-4 border-white/50 rounded-tr-lg"></div>
                 <div className="absolute bottom-6 left-6 w-8 h-8 border-b-4 border-l-4 border-white/50 rounded-bl-lg"></div>
                 <div className="absolute bottom-6 right-6 w-8 h-8 border-b-4 border-r-4 border-white/50 rounded-br-lg"></div>
                 
                 <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-white/30 text-sm font-medium">جاري فحص الكاميرا...</p>
                 </div>
              </div>

              <div className="mt-8 flex gap-4">
                 <Button>تفعيل الكاميرا الأمامية</Button>
                 <Button variant="secondary">إدخال يدوي</Button>
              </div>
           </CardContent>
           <div className="p-4 bg-muted/30 text-center text-sm text-muted-foreground relative z-10">
              يمكن استخدام جهاز قراءة الباركود الخارجي مباشرة دون الكاميرا.
           </div>
        </Card>

        {/* Live Scan Results Feed */}
        <Card>
          <CardHeader>
             <CardTitle className="text-lg">سجل المسح المباشر</CardTitle>
             <CardDescription>يعرض آخر 5 عمليات تسجيل حضور ناجحة أو مرفوضة.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               {/* Success Example */}
               <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="mt-0.5">
                    <UserCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-900 dark:text-emerald-400">سعد محمد القحطاني</h4>
                    <p className="text-sm text-emerald-700 dark:text-emerald-500 mt-1">الصف الأول ثانوي • تم تسجيل الحضور الساعة 07:15 ص</p>
                  </div>
               </div>

               {/* Warning Example (Late) */}
               <div className="flex items-start gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <div className="mt-0.5">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 dark:text-amber-400">خالد عبدالله السالم</h4>
                    <p className="text-sm text-amber-700 dark:text-amber-500 mt-1">الصف الثاني متوسط • تم تسجيل تأخر الساعة 07:45 ص</p>
                  </div>
               </div>
               
               {/* Repeated Scan Error Example */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-destructive/10 border border-destructive/20 opacity-70">
                  <div className="mt-0.5">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h4 className="font-bold text-destructive">مسح مكرر</h4>
                    <p className="text-sm text-destructive/80 mt-1">أحمد صالح المحمد مسجل حضور مسبقاً اليوم.</p>
                  </div>
               </div>
             </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default QrScanner;
