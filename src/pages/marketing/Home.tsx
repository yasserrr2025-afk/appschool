import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, BarChart3, Users, Smartphone, ShieldCheck, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden w-full pt-20 pb-32 lg:pt-32 lg:pb-40 border-b">
        <div className="absolute inset-0 bg-grid-slate-100/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-900/[0.04] dark:bg-[bottom_1px_center]" style={{ maskImage: 'linear-gradient(to bottom, transparent, black)' }}></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm text-primary mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            <span className="ml-2">المنصة التعليمية الأذكى في المنطقة</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight max-w-4xl mx-auto">
            ارتقِ بإدارة مدرستك مع <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">EduPulse Cloud</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            منظومة SaaS متكاملة تبدأ بضبط الحضور والغياب والسلوك بذكاء، وتتوسع لتشمل كافة العمليات المدرسية لتمنح قادة المدارس تحكماً مطلقاً ورؤية استراتيجية.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/auth/register" className="w-full sm:w-auto px-8 py-3.5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium text-lg transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 flex items-center justify-center gap-2">
              ابدأ تجربتك المجانية
              <Zap className="w-5 h-5" />
            </Link>
            <Link to="/demo" className="w-full sm:w-auto px-8 py-3.5 bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-lg font-medium text-lg transition-all border border-border flex items-center justify-center">
              احجز عرض توضيحي
            </Link>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">كل ما تحتاجه لإدارة عصرية</h2>
            <p className="text-muted-foreground text-lg">صممت المنصة بعناية فائقة لتبسيط المهام اليومية المعقدة وتوفير بيئة رقمية متطورة تليق بالمدارس الرائدة.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Users className="w-6 h-6 text-blue-500" />}
              title="إدارة حضور ذكية"
              description="تسجيل الحضور والغياب والتأخر بطرق مبتكرة وسريعة تلائم المعلمين والإداريين."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-green-500" />}
              title="انضباط وسلوك الطلاب"
              description="توثيق الملاحظات السلوكية وإصدار تقارير دقيقة لتحسين بيئة التعلم والانضباط المدرسي."
            />
            <FeatureCard 
              icon={<Smartphone className="w-6 h-6 text-purple-500" />}
              title="بوابة لأولياء الأمور"
              description="إشعارات فورية وتقديم أعذار الغياب ومتابعة أبنائهم بكل سهولة من خلال هواتفهم."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-6 h-6 text-amber-500" />}
              title="تقارير تحليلية (Dashboards)"
              description="شاشات تنفيذية تعرض مؤشرات الأداء الحيوية للمدرسة لاتخاذ قرارات مدعومة بالبيانات."
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-indigo-500" />}
              title="مساعد الذكاء الاصطناعي"
              description="تحليل أنماط غياب الطلاب واقتراح تدخلات آلية لدعم الإدارة المدرسية بطريقة غير مسبوقة."
            />
            <FeatureCard 
              icon={<CheckCircle2 className="w-6 h-6 text-teal-500" />}
              title="بنية سحابية قابلة للتوسع"
              description="نظام Multi-Tenant متين يضمن عزل البيانات والأمان العالي لتشغيل مئات المدارس."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">هل أنت مستعد لنقل مدرستك للمستقبل؟</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            انضم الآن إلى المدارس التي تثق بمنصة EduPulse Cloud وتمتع بتجربة رقمية احترافية وآمنة بالكامل.
          </p>
          <Link to="/auth/register" className="inline-flex px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-bold text-lg transition-all shadow-xl shadow-primary/20">
            سجل مدرستك الآن
          </Link>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all hover:border-primary/30 group">
      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

export default Home;
