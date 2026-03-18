import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Search, Save, History, Check, X, Clock } from 'lucide-react';

const mockAttendanceList = [
  { id: 1, name: 'أحمد صالح المحمد', status: 'حاضر' },
  { id: 2, name: 'خالد عبدالله السالم', status: 'حاضر' },
  { id: 3, name: 'فهد عبدالعزيز الرشيد', status: 'غياب' },
  { id: 4, name: 'سعد محمد القحطاني', status: 'تأخر' },
  { id: 5, name: 'عمر عبدالرحمن الدوسري', status: 'غياب' },
];

const Attendance = () => {
  const [attendance, setAttendance] = useState(mockAttendanceList);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const updateStatus = (id: number, status: string) => {
    setAttendance(attendance.map(student => 
      student.id === id ? { ...student, status } : student
    ));
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'حاضر': return 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100';
      case 'غياب': return 'bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20';
      case 'تأخر': return 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100';
      default: return 'bg-muted text-muted-foreground border-border hover:bg-muted/80';
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">تسجيل الحضور والغياب</h2>
          <p className="text-muted-foreground">رصد الحضور اليومي للفصول والحصص الدراسية.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <History className="w-4 h-4" />
            سجل التعديلات
          </Button>
          <Button className="gap-2">
            <Save className="w-4 h-4" />
            حفظ السجل
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        
        {/* Filters Sidebar */}
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">تحديد النطاق</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">التاريخ</label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">المرحلة والصف</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <option>الثالث ثانوي</option>
                  <option>الثاني ثانوي</option>
                  <option>الأول ثانوي</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">الفصل دراسي</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <option>أ</option>
                  <option>ب</option>
                  <option>ج</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">الحصة (اختياري)</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <option>الاصطفاف الصباحي</option>
                  <option>الحصة الأولى</option>
                  <option>الحصة الثانية</option>
                </select>
              </div>
              <Button className="w-full mt-2">عرض الطلاب</Button>
            </CardContent>
          </Card>
          
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-2">إحصائية سريعة</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>الكل:</span> <span className="font-bold">35</span></div>
                <div className="flex justify-between text-emerald-600"><span>حاضر:</span> <span className="font-bold">31</span></div>
                <div className="flex justify-between text-destructive"><span>غياب:</span> <span className="font-bold">3</span></div>
                <div className="flex justify-between text-amber-600"><span>تأخر:</span> <span className="font-bold">1</span></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Students Roster */}
        <div className="md:col-span-3">
          <Card className="h-full">
            <CardHeader className="pb-4 border-b">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <CardTitle>سجل طلاب: الصف الثالث ثانوي - أ</CardTitle>
                  <CardDescription>الاصطفاف الصباحي • {date}</CardDescription>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="ابحث عن طالب..." className="pr-9 h-9" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
               <div className="divide-y">
                 {attendance.map((student, index) => (
                   <div key={student.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                     <div className="flex items-center gap-4 mb-3 sm:mb-0">
                       <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium text-muted-foreground">
                         {index + 1}
                       </div>
                       <div>
                         <p className="font-semibold">{student.name}</p>
                         <p className="text-xs text-muted-foreground">رقم أكاديمي: 4350{student.id}</p>
                       </div>
                     </div>
                     
                     <div className="flex items-center gap-2 self-start sm:self-auto">
                       <button 
                         onClick={() => updateStatus(student.id, 'حاضر')}
                         className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-sm font-medium transition-colors ${student.status === 'حاضر' ? getStatusColor('حاضر') : 'bg-background hover:bg-muted'}`}
                       >
                         <Check className="w-4 h-4" />
                         حاضر
                       </button>
                       <button 
                         onClick={() => updateStatus(student.id, 'تأخر')}
                         className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-sm font-medium transition-colors ${student.status === 'تأخر' ? getStatusColor('تأخر') : 'bg-background hover:bg-muted'}`}
                       >
                         <Clock className="w-4 h-4" />
                         تأخر
                       </button>
                       <button 
                         onClick={() => updateStatus(student.id, 'غياب')}
                         className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-sm font-medium transition-colors ${student.status === 'غياب' ? getStatusColor('غياب') : 'bg-background hover:bg-muted'}`}
                       >
                         <X className="w-4 h-4" />
                         غياب
                       </button>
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

export default Attendance;
