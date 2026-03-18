import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { FileText, Download, Printer, Filter, PieChart } from 'lucide-react';

const Reports = () => {
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-1">التقارير التحليلية</h2>
          <p className="text-muted-foreground">استخراج وتحليل ومشاركة بيانات المدرسة والمؤشرات التشغيلية.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Template Cards */}
        {[
          { title: 'التقرير المدرسي الشامل', desc: 'مقارنة الفصول ونسب الحضور والغياب الكلية.', icon: <PieChart className="w-5 h-5" />, color: 'text-primary' },
          { title: 'كشوف الحضور اليومية', desc: 'أسماء الغائبين والمتأخرين لليوم الحالي.', icon: <FileText className="w-5 h-5" />, color: 'text-emerald-600' },
          { title: 'السجل السلوكي', desc: 'حصر المواقف السلوكية موزعة على الصفوف والفئات.', icon: <FileText className="w-5 h-5" />, color: 'text-amber-600' },
          { title: 'إشعارات أولياء الأمور', desc: 'قائمة بالرسائل والتنبيهات المرسلة خلال فترة.', icon: <FileText className="w-5 h-5" />, color: 'text-indigo-600' },
        ].map((report, i) => (
          <Card key={i} className="hover:border-primary/50 cursor-pointer transition-colors group">
            <CardHeader className="pb-2">
              <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-2 group-hover:scale-110 transition-transform ${report.color}`}>
                {report.icon}
              </div>
              <CardTitle className="text-sm font-bold">{report.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">{report.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="border-b bg-muted/20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle>إنشاء تقرير مخصص</CardTitle>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button variant="outline" className="gap-2 flex-1 sm:flex-none">
                <Printer className="w-4 h-4" />
                طباعة
              </Button>
              <Button className="gap-2 flex-1 sm:flex-none">
                <Download className="w-4 h-4" />
                تصدير PDF
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             
             {/* Parameters */}
             <div className="md:col-span-1 space-y-4 border-l pl-6 overflow-y-auto">
                <div className="flex items-center gap-2 mb-4 font-semibold text-sm">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  محددات التقرير
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">نوع التقرير</label>
                  <select className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option>تقرير الحضور المفصل</option>
                    <option>ملخص الغياب الشهري</option>
                    <option>تحليل أداء الفصول</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">الفترة الزمنية</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" className="flex h-9 w-full rounded-md border border-input bg-background px-2 py-1 text-xs" />
                    <input type="date" className="flex h-9 w-full rounded-md border border-input bg-background px-2 py-1 text-xs" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium">المرحلة</label>
                  <select className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option>جميع المراحل</option>
                    <option>الثانوية</option>
                    <option>المتوسطة</option>
                  </select>
                </div>

                <Button className="w-full mt-4" variant="secondary">توليد المعاينة</Button>
             </div>

             {/* Preview Pane */}
             <div className="md:col-span-3 bg-muted/10 border-2 border-dashed rounded-xl flex items-center justify-center p-8 min-h-[400px]">
                <div className="text-center max-w-sm">
                  <div className="w-16 h-16 bg-background border rounded-2xl flex items-center justify-center mx-auto mb-4 text-muted-foreground shadow-sm">
                     <FileText className="w-8 h-8 opacity-50" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">معاينة التقرير</h3>
                  <p className="text-sm text-muted-foreground">
                    قم بتحديد البيانات المطلوبة من القائمة الجانبية واضغط على "توليد المعاينة" لعرض النتائج هنا قبل طباعتها.
                  </p>
                </div>
             </div>
           </div>
        </CardContent>
      </Card>
      
    </div>
  );
};

export default Reports;
