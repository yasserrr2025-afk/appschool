import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const SettingsProfile = () => {
    
  return (
    <Card className="border-none shadow-md">
      <CardHeader>
        <CardTitle>الملف المدرسي الأساسي</CardTitle>
        <CardDescription>
          المعلومات الأساسية للمدرسة التي تظهر في التقارير وواجهات أولياء الأمور.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        <div className="flex items-center gap-6 pb-6 border-b">
           <div className="w-24 h-24 bg-muted border-2 border-dashed rounded-xl flex items-center justify-center text-muted-foreground flex-col gap-1 cursor-pointer hover:bg-muted/80 transition-colors">
              <span className="text-2xl">🏫</span>
              <span className="text-[10px] font-semibold">تغيير الشعار</span>
           </div>
           <div>
              <h3 className="font-semibold mb-1">شعار المدرسة</h3>
              <p className="text-xs text-muted-foreground mb-3">يُفضل استخدام صورة شفافة بصيغة PNG وبحجم لا يتجاوز 2MB.</p>
              <Button size="sm" variant="outline">رفع صورة</Button>
           </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">اسم المدرسة (عربي)</label>
            <Input defaultValue="مدرسة الأجيال الأهلية" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">اسم المدرسة (إنجليزي)</label>
            <Input defaultValue="Al-Ajyal Private School" dir="ltr" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">الرقم الوزاري</label>
            <Input defaultValue="123456789" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">نوع التعليم</label>
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <option>أهلي (عام)</option>
              <option>حكومي</option>
              <option>عالمي (دولي)</option>
            </select>
          </div>
          <div className="sm:col-span-2 space-y-2">
            <label className="text-sm font-medium">المنطقة التعليمية / المدينة</label>
            <div className="grid grid-cols-2 gap-4">
               <Input defaultValue="الرياض" />
               <Input defaultValue="حي الياسمين" />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t flex justify-end gap-2">
          <Button variant="outline">إلغاء التغييرات</Button>
          <Button>حفظ البيانات</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SettingsProfile;
