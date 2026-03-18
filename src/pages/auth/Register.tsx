import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, UserPlus, ArrowRight } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    schoolName: '',
    adminName: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement Supabase School Tenant Creation
    console.log('Registration attempt:', formData);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-background font-sans" dir="rtl">
      {/* Right Form Side (RTL -> Form on right typically or left, we keep it consistent with Login) */}
      <div className="flex flex-col justify-center px-8 sm:px-16 lg:px-24">
        <Link to="/" className="flex items-center gap-2 w-fit text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-12">
          <ArrowRight className="w-4 h-4 ml-1" />
          العودة للرئيسية
        </Link>
        
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-3xl font-bold tracking-tight mb-2">تسجيل مدرسة جديدة</h1>
          <p className="text-muted-foreground mb-8">ابدأ تجربتك المجانية اليوم واكتشف قوة الحوسبة السحابية في التعلم.</p>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none" htmlFor="schoolName">اسم المدرسة</label>
              <input 
                id="schoolName"
                type="text" 
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" 
                placeholder="مدرسة الأجيال الأهلية"
                value={formData.schoolName}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none" htmlFor="adminName">اسم مدير النظام</label>
              <input 
                id="adminName"
                type="text" 
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" 
                placeholder="أحمد محمد"
                value={formData.adminName}
                onChange={handleChange}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="email">البريد الإلكتروني</label>
                <input 
                  id="email"
                  type="email" 
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" 
                  placeholder="admin@school.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="phone">رقم الجوال</label>
                <input 
                  id="phone"
                  type="tel" 
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" 
                  placeholder="05XXXXXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none" htmlFor="password">كلمة المرور</label>
              <input 
                id="password"
                type="password" 
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full mt-4">
              <UserPlus className="w-4 h-4 mr-2 ml-2" />
              إنشاء حساب المدرسة (تجربة مجانية)
            </button>
            
            <p className="text-xs text-muted-foreground text-center mt-4">
              بالتسجيل، أنت توافق على <Link to="/terms" className="underline hover:text-primary">الشروط والأحكام</Link> و <Link to="/privacy" className="underline hover:text-primary">سياسة الخصوصية</Link>.
            </p>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-muted-foreground">لديك حساب بالفعل؟ </span>
            <Link to="/auth/login" className="text-primary hover:underline font-medium">
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </div>

      {/* Left Image Side */}
      <div className="hidden md:flex flex-col justify-center items-center bg-primary text-primary-foreground relative overflow-hidden">
        <div className="relative z-10 max-w-lg text-center px-8">
          <BookOpen className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-bold mb-4">انضم إلى المستقبل</h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed">
            اشترك الآن مع المئات من المدارس التي تثق برؤيتنا في تحويل التعليم إلى تجربة استثنائية للإداريين والمعلمين وأولياء الأمور.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
