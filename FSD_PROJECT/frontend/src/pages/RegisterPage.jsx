import React from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import RegisterStudentPage from './RegisterStudentPage';
import RegisterRecruiterPage from './RegisterRecruiterPage';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const roleParam = searchParams.get('role') || location.state?.role || 'student';
  return roleParam === 'recruiter' ? <RegisterRecruiterPage /> : <RegisterStudentPage />;
}
