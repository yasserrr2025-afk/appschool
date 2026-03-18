import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Search, Plus, LifeBuoy, Clock, CheckCircle, MessageSquare } from 'lucide-react';

const mockTickets = [
  { id: 'TKT-1049', user: 'محمد الدوسري', role: 'ولي أمر', subject: 'مشكلة في دفع رسوم الفصل الأول', status: 'مفتوح', priority: 'عالي', time: 'قبل 10 دقائق' },
  { id: 'TKT-1048', user: 'فاطمة العبدالرحمن', role: 'معلم', subject: 'لا يمكنني رصد الغياب للصف الثاني', status: 'قيد المراجعة', priority: 'متوسط', time: 'قبل ساعتين' },
  { id: 'TKT-1047', user: 'صالح السالم', role: 'وكيل شؤون الطلاب', subject: 'طلب تعديل صلاحيات المرشد الطلابي', status: 'مغلق', priority: 'منخفض', time: 'أمس' },
];

const HelpCenter = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">مركز الدعم والمساعدة</h2>
          <p className="text-muted-foreground">استقبال ومتابعة تذاكر الدعم الفني من المعلمين وأولياء الأمور والطلاب.</p>
        </div>
        <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
          <LifeBuoy className="w-4 h-4" />
          تذكرة دعم جديدة
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        
        {/* Filters Sidebar */}
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-sm font-bold">صندوق الوارد</CardTitle>
            </CardHeader>
            <CardContent className="p-2">
               <Button variant="secondary" className="w-full justify-start text-right bg-primary/10 text-primary mb-1">
                 <div className="flex justify-between w-full items-center">
                   <span className="flex items-center gap-2"><LifeBuoy className="w-4 h-4"/> كل التذاكر</span>
                   <span className="bg-primary px-2 py-0.5 rounded-full text-[10px] text-white">12</span>
                 </div>
               </Button>
               <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground mb-1">
                 <div className="flex justify-between w-full items-center">
                   <span className="flex items-center gap-2"><Clock className="w-4 h-4"/> قيد الانتظار لمعالجة</span>
                   <span className="bg-muted px-2 py-0.5 rounded-full text-[10px]">4</span>
                 </div>
               </Button>
               <Button variant="ghost" className="w-full justify-start text-right text-muted-foreground mb-1">
                  <div className="flex justify-between w-full items-center">
                   <span className="flex items-center gap-2 text-emerald-600"><CheckCircle className="w-4 h-4"/> تم الحل</span>
                 </div>
               </Button>
            </CardContent>
          </Card>
          
          <Card className="bg-muted/20">
             <CardHeader className="pb-2">
                <CardTitle className="text-sm">تصنيف حسب الأولوية</CardTitle>
             </CardHeader>
             <CardContent className="space-y-3 pb-4">
                <div className="flex items-center gap-2 px-2 text-sm cursor-pointer hover:bg-muted/50 py-1 rounded-md transition-colors">
                  <div className="w-2 h-2 rounded-full bg-destructive"></div>
                  <span>عاجل جداً (حرجة)</span>
                </div>
                <div className="flex items-center gap-2 px-2 text-sm cursor-pointer hover:bg-muted/50 py-1 rounded-md transition-colors">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <span>أولوية متوسطة</span>
                </div>
                <div className="flex items-center gap-2 px-2 text-sm cursor-pointer hover:bg-muted/50 py-1 rounded-md transition-colors">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>ملاحظات عامة واقتراحات</span>
                </div>
             </CardContent>
          </Card>
        </div>

        {/* Tickets List */}
        <div className="md:col-span-3 space-y-4">
           
          <Card className="shadow-sm">
            <CardHeader className="p-3 border-b bg-muted/10">
              <div className="relative w-full">
                 <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                 <Input placeholder="بحث برقم التذكرة أو محتواها..." className="pr-9 h-10 border-none bg-background shadow-sm" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
               <div className="divide-y">
                 {mockTickets.map((ticket) => (
                   <div key={ticket.id} className="p-4 hover:bg-muted/30 transition-colors cursor-pointer group">
                     <div className="flex items-start justify-between gap-4">
                       <div className="flex items-start gap-4">
                          <div className={`mt-0.5 p-2.5 rounded-xl bg-background border shadow-sm ${
                            ticket.priority === 'عالي' ? 'border-destructive text-destructive' :
                            ticket.priority === 'متوسط' ? 'border-amber-500 text-amber-500' :
                            'border-emerald-500 text-emerald-500'
                          }`}>
                            <MessageSquare className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                               <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{ticket.subject}</h4>
                               <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{ticket.id}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                               <span className="font-medium text-foreground">{ticket.user}</span>
                               <span className="bg-primary/5 text-primary px-1.5 py-0.5 rounded-sm">{ticket.role}</span>
                               <span>•</span>
                               <span>تحديث: {ticket.time}</span>
                            </div>
                          </div>
                       </div>
                       <div className="flex flex-col items-end gap-2">
                           <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                              ticket.status === 'مفتوح' ? 'bg-destructive/10 text-destructive border-transparent' :
                              ticket.status === 'قيد المراجعة' ? 'bg-amber-500/10 text-amber-600 border-transparent' :
                              'bg-emerald-500/10 text-emerald-600 border-transparent'
                           }`}>
                             {ticket.status}
                           </span>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
               
               <div className="p-4 border-t flex items-center justify-between text-xs text-muted-foreground bg-muted/10">
                 <span>يتم عرض 1 إلى 3 من أصل 12 تذكرة</span>
                 <div className="flex gap-2">
                   <Button variant="outline" size="sm" className="h-7 cursor-not-allowed opacity-50">السابق</Button>
                   <Button variant="outline" size="sm" className="h-7">التالي</Button>
                 </div>
               </div>
            </CardContent>
          </Card>
           
        </div>

      </div>
    </div>
  );
};

export default HelpCenter;
