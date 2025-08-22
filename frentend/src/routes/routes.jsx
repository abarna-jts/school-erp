import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Preloader from '../components/Preloader';

const DashboardLayout = lazy(() => import('../layouts/DashboardLayout'));
const Dashboard = lazy(() => import('../pages/admin/Dashboard'));
const FeesStructure = lazy(() => import('../pages/admin/FeesStructure'));
const StudentDetails = lazy(() => import('../pages/admin/StudentDetails'));
const Login = lazy(() => import('../pages/auth/Login'));
const StudentFeesDetails = lazy(() => import('../pages/student/StudentFeesDetails'));
const Standards = lazy(() => import('../pages/admin/Standards'));
const Payment = lazy(() => import('../pages/payment/Payment'));
const StudentForm = lazy(() => import('../pages/admin/StudentForm'));
const FeeReport = lazy(() => import('../pages/admin/feeReport'));
const AdminLogin = lazy(() => import('../pages/auth/adminLogin'))
const AdminRegister = lazy(() => import('../pages/auth/adminRegister'))
const Courses = lazy(()=> import('../pages/admin/Courses'));

const AppRoutes = () => (
  <Suspense fallback={<Preloader />}>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-register" element={<AdminRegister />} />
      <Route path="/admin" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="fees_structure" element={<FeesStructure />} />
        <Route path="courses" element={<Courses />} />
        <Route path="student-details" element={<StudentDetails />} />
        <Route path="standard-details" element={<Standards />} />
        <Route path="student-form" element={<StudentForm />} />
        <Route path="fee-report" element={<FeeReport />} />
        <Route path="student-form/:studentId" element={<StudentForm />} />
      </Route>
      <Route path="/student_fees_details" element={<StudentFeesDetails />} />
      <Route path="/payment" element={<Payment />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
