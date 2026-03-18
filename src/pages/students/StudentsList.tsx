import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Search, Plus, Filter, MoreHorizontal, Download, Upload } from 'lucide-react';

const mockStudents = [
  { id: 1, name: 'أحمد صالح المحمد', grade: 'الثاني متوسط', class: 'أ', status: 'منتظم', attendance: '98%' },
  { id: 2, name: 'خالد عبدالله السالم', grade: 'الثاني متوسط', class: 'ب', status: 'منتظم', attendance: '95%' },
  { id: 3, name: 'فهد عبدالعزيز الرشيد', grade: 'الثالث ثانوي', class: 'ج', status: 'إنذار غياب', attendance: '82%' },
  { id: 4, name: 'سعد محمد القحطاني', grade: 'الأول ثانوي', class: 'أ', status: 'منتظم', attendance: '100%' },
  { id: 5, name: 'عمر عبدالرحمن الدوسري', grade: 'الثالث متوسط', class: 'ب', status: 'مفصول مؤقتاً', attendance: '60%' },
];

const StudentsList = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">إدارة الطلاب</h2>
          <p className="text-muted-foreground">عرض، إضافة، وتعديل بيانات طلاب المدرسة.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Upload className="w-4 h-4" />
            استيراد
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            تصدير
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            طالب جديد
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
             <div className="relative w-full max-w-sm">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="ابحث بالاسم، السجل المدني، الفصل..." 
                  className="pr-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <Button variant="outline" className="w-full sm:w-auto gap-2">
               <Filter className="w-4 h-4" />
               تصفية متقدمة
             </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="w-full overflow-auto">
              <table className="w-full caption-bottom text-sm text-right">
                <thead className="[&_tr]:border-b">
                  <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted bg-muted/20">
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">اسم الطالب</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">المرحلة / الصف</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">الفصل</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">نسبة الحضور</th>
                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">الحالة</th>
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                  {mockStudents.map((student) => (
                    <tr key={student.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                      <td className="p-4 align-middle font-medium">{student.name}</td>
                      <td className="p-4 align-middle text-muted-foreground">{student.grade}</td>
                      <td className="p-4 align-middle text-muted-foreground">{student.class}</td>
                      <td className="p-4 align-middle">
                        <div className="flex items-center gap-2">
                           <span className="font-medium text-foreground">{student.attendance}</span>
                           <div className="h-1.5 w-16 bg-muted overflow-hidden rounded-full">
                             <div 
                               className={`h-full ${parseInt(student.attendance) > 90 ? 'bg-primary' : parseInt(student.attendance) > 80 ? 'bg-amber-500' : 'bg-destructive'}`} 
                               style={{ width: student.attendance }}
                             ></div>
                           </div>
                        </div>
                      </td>
                      <td className="p-4 align-middle">
                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 
                          ${student.status === 'منتظم' ? 'bg-primary/10 text-primary border-transparent' : student.status === 'إنذار غياب' ? 'bg-amber-500/10 text-amber-500 border-transparent' : 'bg-destructive/10 text-destructive border-transparent'}
                        `}>
                          {student.status}
                        </span>
                      </td>
                      <td className="p-4 align-middle text-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex items-center justify-between px-2 py-4 text-sm text-muted-foreground">
            <div>عرض 1 إلى 5 من أصل 1,240 طالب</div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>السابق</Button>
              <Button variant="outline" size="sm">التالي</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentsList;
