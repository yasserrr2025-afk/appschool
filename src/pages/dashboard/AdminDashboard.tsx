import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Users, UserMinus, UserCheck, ShieldAlert, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const dataAttendance = [
  { name: 'الأحد', حضور: 400, غياب: 24, تأخر: 14 },
  { name: 'الإثنين', حضور: 300, غياب: 13, تأخر: 20 },
  { name: 'الثلاثاء', حضور: 200, غياب: 98, تأخر: 18 },
  { name: 'الأربعاء', حضور: 278, غياب: 39, تأخر: 24 },
  { name: 'الخميس', حضور: 189, غياب: 48, تأخر: 12 },
];

const dataBehavior = [
  { name: 'الأسبوع 1', حوادث: 4 },
  { name: 'الأسبوع 2', حوادث: 3 },
  { name: 'الأسبوع 3', حوادث: 7 },
  { name: 'الأسبوع 4', حوادث: 2 },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-1">لوحة القيادة</h2>
        <p className="text-muted-foreground">نظرة عامة على أداء ومؤشرات المدرسة لهذا اليوم.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPI 
          title="إجمالي الطلاب" 
          value="1,240" 
          icon={<Users className="w-4 h-4 text-muted-foreground" />} 
          trend="+2 مسجلين جدد"
        />
        <KPI 
          title="الحضور اليوم" 
          value="95%" 
          icon={<UserCheck className="w-4 h-4 text-emerald-500" />} 
          trend="1,178 طالب حاضر"
        />
        <KPI 
          title="الغياب والتأخر" 
          value="62" 
          icon={<UserMinus className="w-4 h-4 text-amber-500" />} 
          trend="45 غياب، 17 تأخر"
        />
        <KPI 
          title="المخالفات السلوكية" 
          value="3" 
          icon={<ShieldAlert className="w-4 h-4 text-destructive" />} 
          trend="جميعها قيد المعالجة"
        />
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        
        <Card className="col-span-4 max-h-[450px]">
          <CardHeader>
            <CardTitle>مؤشرات الحضور الأسبوعية</CardTitle>
            <CardDescription>
              مقارنة بين حالات الحضور والغياب والتأخر خلال أيام الأسبوع الجاري.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataAttendance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--muted)/0.4)' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background))' }}
                />
                <Bar dataKey="حضور" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="غياب" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="تأخر" fill="hsl(var(--amber-500))" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 max-h-[450px]">
          <CardHeader>
            <CardTitle>الاتجاه السلوكي</CardTitle>
            <CardDescription>
              معدل الحوادث السلوكية المسجلة خلال الشهر.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataBehavior} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background))' }}
                />
                <Line type="monotone" dataKey="حوادث" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </div>

      {/* Actionable Alerts */}
      <div className="grid gap-4 md:grid-cols-2">
      <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              أعذار معلقة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                  <div>
                    <p className="font-medium text-sm">عذر غياب طبي - الطالب محمد خالد</p>
                    <p className="text-xs text-muted-foreground mt-1">الصف الثاني متوسط • منذ ساعتين</p>
                  </div>
                  <button className="text-xs bg-secondary text-secondary-foreground hover:bg-secondary/80 px-3 py-1.5 rounded-md font-medium transition-colors">
                    مراجعة
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-primary">
              <TrendingUp className="w-5 h-5" />
              توصيات مساعد الذكاء الاصطناعي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-1 h-full bg-primary"></div>
               <p className="text-sm leading-relaxed text-foreground/90">
                 <strong className="text-primary ml-1 block mb-1">تحليل الاتجاهات:</strong>
                 لوحظ ارتفاع بنسبة 15% في غياب طلاب (الصف الثالث ثانوي - أ) في أيام الخميس خلال الأسابيع الثلاثة الماضية. 
               </p>
               <button className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                 توليد خطة تدخل مقترحة
               </button>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
};

const KPI = ({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">
        {title}
      </CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground mt-1">
        {trend}
      </p>
    </CardContent>
  </Card>
);

export default AdminDashboard;
