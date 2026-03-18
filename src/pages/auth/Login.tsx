import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, LogIn, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement Supabase Auth login
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-background font-sans" dir="rtl">
      {/* Left Form Side */}
      <div className="flex flex-col justify-center px-8 sm:px-16 lg:px-24">
        <Link to="/" className="flex items-center gap-2 mb-12 w-fit hover:opacity-80 transition-opacity">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">EduPulse Cloud</span>
        </Link>
        
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-3xl font-bold tracking-tight mb-2">مرحباً بعودتك</h1>
          <p className="text-muted-foreground mb-8">تسجيل الدخول إلى لوحة إدارة مدرستك الذكية.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                البريد الإلكتروني
              </label>
              <input 
                id="email"
                type="email" 
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
                placeholder="admin@school.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                  كلمة المرور
                </label>
                <Link to="/auth/forgot-password" className="text-sm text-primary hover:underline font-medium">
                  نسيت كلمة المرور؟
                </Link>
              </div>
              <input 
                id="password"
                type="password" 
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full mt-2">
              <LogIn className="w-4 h-4 mr-2 ml-2" />
              تسجيل الدخول
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-muted-foreground">ليس لديك حساب مدرسة؟ </span>
            <Link to="/auth/register" className="text-primary hover:underline font-medium">
              سجل مدرستك الآن
            </Link>
          </div>
        </div>
      </div>

      {/* Right Image Side */}
      <div className="hidden md:flex flex-col justify-center items-center bg-muted/30 border-r relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="relative z-10 max-w-lg text-center px-8">
          <h2 className="text-3xl font-bold mb-4">أكثر من مجرد نظام حضور</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            منصة متكاملة توفر لك أدوات الذكاء الاصطناعي لتحليل البيانات والتنبؤ بمستويات الانضباط في مدرستك.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
