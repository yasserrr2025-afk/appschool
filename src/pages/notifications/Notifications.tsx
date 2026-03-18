import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Bell, Search, UserCheck, ShieldAlert, FileText, CheckCircle2 } from 'lucide-react';

const mockNotifications = [
  { id: 1, type: 'attendance', title: 'إشعار غياب', message: 'تم إشعار ولي أمر الطالب فهد عبدالعزيز (ثالث ثانوي - ج) بغياب ابنه هذا اليوم.', date: 'اليوم، 08:30 ص', status: 'delivered' },
  { id: 2, type: 'alert', title: 'مخالفة سلوكية', message: 'تم تسجيل مخالفة (شجار) للطالب عمر الدوسري وتوجيه إشعار للوكيل.', date: 'أمس، 12:15 م', status: 'read' },
  { id: 3, type: 'report', title: 'التقرير الأسبوعي', message: 'تم الانتهاء من توليد تقرير الحضور الأسبوعي، يمكنك تحميله الآن.', date: 'الخميس، 02:00 م', status: 'unread' },
];

const Notifications = () => {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">الإشعارات والتنبيهات</h2>
          <p className="text-muted-foreground">إدارة الرسائل والإشعارات النظامية المرسلة لأولياء الأمور والطاقم التعليمي.</p>
        </div>
        <Button className="gap-2">
          <Bell className="w-4 h-4" />
          إرسال إشعار جديد
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        
        {/* Filters Sidebar */}
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">تصفية الإشعارات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
               <Button variant="secondary" className="w-full justify-start text-right bg-primary/10 text-primary hover:bg-primary/20">
                 الكل (24)
               </Button>
               <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground hover:bg-muted/50">
                 <div className="flex justify-between w-full">
                   <span>تنبيهات الغياب والتأخر</span>
                   <span className="bg-muted px-2 py-0.5 rounded-full text-xs">12</span>
                 </div>
               </Button>
               <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground hover:bg-muted/50">
                  <div className="flex justify-between w-full">
                   <span>إشعارات السلوك</span>
                   <span className="bg-muted px-2 py-0.5 rounded-full text-xs">5</span>
                 </div>
               </Button>
               <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground hover:bg-muted/50">
                  <div className="flex justify-between w-full">
                   <span>رسائل إدارية مخصصة</span>
                   <span className="bg-muted px-2 py-0.5 rounded-full text-xs">7</span>
                 </div>
               </Button>
               
               <hr className="my-4" />
               <p className="text-xs font-semibold text-muted-foreground mb-2 px-2">الحالة</p>
               <label className="flex items-center gap-2 px-2 text-sm cursor-pointer">
                 <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                 لم تقرأ
               </label>
               <label className="flex items-center gap-2 px-2 text-sm cursor-pointer">
                 <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                 مقروءة / مستلمة
               </label>
               <label className="flex items-center gap-2 px-2 text-sm cursor-pointer">
                 <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                 فشل الإرسال
               </label>
            </CardContent>
          </Card>
          
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 space-y-3">
              <h4 className="font-semibold text-sm">إعدادات الأتمتة السريعة</h4>
              <div className="flex items-center justify-between p-2 bg-background rounded-md border text-sm">
                <span>إشعار الغياب التلقائي</span>
                <div className="w-8 h-4 bg-primary rounded-full relative cursor-pointer">
                  <div className="w-3 h-3 bg-white rounded-full absolute left-1 top-0.5"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 bg-background rounded-md border text-sm">
                <span>إشعار التأخر (بعد 15ق)</span>
                <div className="w-8 h-4 bg-primary rounded-full relative cursor-pointer">
                  <div className="w-3 h-3 bg-white rounded-full absolute left-1 top-0.5"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notifications List */}
        <div className="md:col-span-3">
          <Card className="h-full">
            <CardHeader className="pb-4 border-b">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="ابحث في محتوى الإشعار أو المستلم..." className="pr-9 h-10" />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" size="sm" className="text-muted-foreground">تحديد كـ مقروء</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
               <div className="divide-y">
                 {mockNotifications.map((notification) => (
                   <div key={notification.id} className={`p-4 transition-colors hover:bg-muted/30 cursor-pointer ${notification.status === 'unread' ? 'bg-primary/5' : ''}`}>
                     <div className="flex items-start gap-4">
                       <div className={`mt-1 p-2 rounded-full flex-shrink-0 ${
                         notification.type === 'attendance' ? 'bg-amber-500/10 text-amber-500' : 
                         notification.type === 'alert' ? 'bg-destructive/10 text-destructive' : 
                         'bg-primary/10 text-primary'
                       }`}>
                         {notification.type === 'attendance' ? <UserCheck className="w-5 h-5" /> : 
                          notification.type === 'alert' ? <ShieldAlert className="w-5 h-5" /> : 
                          <FileText className="w-5 h-5" />}
                       </div>
                       
                       <div className="flex-1 min-w-0">
                         <div className="flex items-center justify-between gap-4 mb-1">
                           <h4 className={`text-sm font-semibold truncate ${notification.status === 'unread' ? 'text-foreground' : 'text-muted-foreground'}`}>
                             {notification.title}
                           </h4>
                           <span className="text-xs text-muted-foreground whitespace-nowrap">{notification.date}</span>
                         </div>
                         <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                           {notification.message}
                         </p>
                         
                         <div className="flex items-center gap-2 mt-3">
                           {notification.status === 'delivered' ? (
                             <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                               <CheckCircle2 className="w-3 h-3" /> تم الاستلام (SMS)
                             </span>
                           ) : notification.status === 'read' ? (
                             <span className="flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                               <CheckCircle2 className="w-3 h-3" /> تم القراءة (التطبيق)
                             </span>
                           ) : null}
                         </div>
                       </div>
                     </div>
                   </div>
                 ))}
                 
                 {/* Empty State visual indicator */}
                 <div className="p-8 text-center text-muted-foreground">
                    <Bell className="w-8 h-8 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">لا توجد إشعارات أخرى.</p>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>
        
      </div>
    </div>
  );
};

export default Notifications;
