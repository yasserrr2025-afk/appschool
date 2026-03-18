import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { BookOpen, LogIn } from 'lucide-react';

const MarketingLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight">EduPulse Cloud</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/" className="transition-colors hover:text-primary">الرئيسية</Link>
            <Link to="/features" className="transition-colors hover:text-primary">المميزات</Link>
            <Link to="/pricing" className="transition-colors hover:text-primary">الأسعار</Link>
            <Link to="/contact" className="transition-colors hover:text-primary">تواصل معنا</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/auth/login" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <LogIn className="h-4 w-4" />
              <span>تسجيل الدخول</span>
            </Link>
            <Link to="/auth/register" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm hidden md:block">
              ابدأ مجاناً
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="text-lg font-bold">EduPulse Cloud</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              منصة سحابية متكاملة لإدارة المدارس بفاعلية وذكاء. نبدأ من الحضور والغياب وصولاً إلى العمليات الإدارية الشاملة.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">المنتج</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/features" className="hover:text-primary">المميزات</Link></li>
              <li><Link to="/pricing" className="hover:text-primary">الأسعار</Link></li>
              <li><Link to="/demo" className="hover:text-primary">اطلب عرض توضيحي</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">المساعدة</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/contact" className="hover:text-primary">اتصل بنا</Link></li>
              <li><Link to="/faq" className="hover:text-primary">الأسئلة الشائعة</Link></li>
              <li><Link to="/support" className="hover:text-primary">مركز الدعم</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">قانوني</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacy" className="hover:text-primary">سياسة الخصوصية</Link></li>
              <li><Link to="/terms" className="hover:text-primary">الشروط والأحكام</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} EduPulse Cloud. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
};

export default MarketingLayout;
