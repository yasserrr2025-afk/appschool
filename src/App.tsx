import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MarketingLayout from './components/layout/MarketingLayout';

// Pages
import Home from './pages/marketing/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import DashboardLayout from './components/layout/DashboardLayout';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import StudentsList from './pages/students/StudentsList';
import Attendance from './pages/attendance/Attendance';
import Excuses from './pages/attendance/Excuses';
import Behavior from './pages/behavior/Behavior';
import Reports from './pages/reports/Reports';
import ExitPermissions from './pages/attendance/ExitPermissions';
import QrScanner from './pages/attendance/QrScanner';
import Notifications from './pages/notifications/Notifications';
import SettingsLayout from './pages/settings/SettingsLayout';
import SettingsProfile from './pages/settings/SettingsProfile';

import SettingsUsers from './pages/settings/SettingsUsers';
import SettingsPolicies from './pages/settings/SettingsPolicies';
import SettingsAcademic from './pages/settings/SettingsAcademic';

import LeadsManagement from './pages/crm/LeadsManagement';
import HelpCenter from './pages/support/HelpCenter';

function App() {
  return (
    <Router>
      <Routes>
        {/* Marketing Routes */}
        <Route path="/" element={<MarketingLayout />}>
          <Route index element={<Home />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<StudentsList />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="excuses" element={<Excuses />} />
          <Route path="behavior" element={<Behavior />} />
          <Route path="permissions" element={<ExitPermissions />} />
          <Route path="qr-scanner" element={<QrScanner />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="crm" element={<LeadsManagement />} />
          <Route path="support" element={<HelpCenter />} />
          
          <Route path="settings" element={<SettingsLayout />}>
            <Route index element={<Navigate to="profile" replace />} />
            <Route path="profile" element={<SettingsProfile />} />
            <Route path="calendar" element={<div className="p-4 bg-card rounded-xl border">إعدادات التقويم الأكاديمي (قيد الإنشاء)</div>} />
            <Route path="academic" element={<SettingsAcademic />} />
            <Route path="users" element={<SettingsUsers />} />
            <Route path="policies" element={<SettingsPolicies />} />
            <Route path="general" element={<div className="p-4 bg-card rounded-xl border">إعدادات عامة (قيد الإنشاء)</div>} />
          </Route>
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
