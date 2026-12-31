import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  GraduationCap,
  Building2,
  CheckCircle2,
  AlertCircle,
  Bookmark,
  FileText,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterStudentPage() {
  const { registerStudent } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    course: '',
    graduationYear: '2026',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.password) {
      next.password = 'Password is required.';
    } else if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (!form.confirmPassword) {
      next.confirmPassword = 'Please confirm your password.';
    } else if (form.password !== form.confirmPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!form.college.trim()) next.college = 'College name is required.';
    if (!form.course.trim()) next.course = 'Course is required.';
    if (!form.graduationYear.trim()) {
      next.graduationYear = 'Graduation year is required.';
    } else if (!/^\d{4}$/.test(form.graduationYear.trim())) {
      next.graduationYear = 'Enter a 4-digit year (e.g., 2026).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(null);
    if (!validate()) return;

    const result = registerStudent(form);
    if (!result.success) {
      setStatusMessage({ type: 'error', text: result.message });
      return;
    }

    setStatusMessage({
      type: 'success',
      text: 'Account created! Redirecting to your Student Dashboard...',
    });
    setTimeout(() => navigate('/student/dashboard'), 550);
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-side">
          <div>
            <h2>Start Your Career Journey</h2>
            <p>
              Create your student account to discover jobs, paid internships, and campus placement
              drives from verified companies.
            </p>
            <ul className="auth-perks">
              <li>
                <span className="auth-perk-icon">
                  <FileText size={16} />
                </span>
                <span>Upload your resume &amp; apply in one click</span>
              </li>
              <li>
                <span className="auth-perk-icon">
                  <Bookmark size={16} />
                </span>
                <span>Save favorite roles to apply later</span>
              </li>
              <li>
                <span className="auth-perk-icon">
                  <TrendingUp size={16} />
                </span>
                <span>Track shortlisted &amp; pending applications</span>
              </li>
            </ul>
          </div>
          <div className="auth-demo-box">
            <h4>Ready for Backend Phase</h4>
            <p>
              Accounts registered here are stored in localStorage for demo purposes. JWT and
              MongoDB integration will connect in Parts 6–10.
            </p>
          </div>
        </div>

        <div className="auth-form-pane">
          <h1>Student Registration</h1>
          <p className="auth-subtitle">Fill in your academic details to get started.</p>

          <div className="role-switch">
            <Link to="/register?role=student" className="role-tab active">
              <GraduationCap size={17} />
              Student
            </Link>
            <Link to="/register?role=recruiter" className="role-tab">
              <Building2 size={17} />
              Recruiter
            </Link>
          </div>

          {statusMessage && (
            <div
              className={`alert ${
                statusMessage.type === 'success' ? 'alert-success' : 'alert-error'
              }`}
              style={{ marginBottom: 16 }}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 size={17} />
              ) : (
                <AlertCircle size={17} />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  className="form-control"
                  placeholder="Aarav Sharma"
                  value={form.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="student-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="student-email"
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder="you@college.edu"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="student-password" className="form-label">
                  Password
                </label>
                <div className="password-field">
                  <input
                    id="student-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="student-confirm" className="form-label">
                  Confirm Password
                </label>
                <div className="password-field">
                  <input
                    id="student-confirm"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="form-error">{errors.confirmPassword}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="college" className="form-label">
                College Name
              </label>
              <input
                id="college"
                name="college"
                className="form-control"
                placeholder="e.g., NIT Surathkal"
                value={form.college}
                onChange={handleChange}
              />
              {errors.college && <span className="form-error">{errors.college}</span>}
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="course" className="form-label">
                  Course / Branch
                </label>
                <input
                  id="course"
                  name="course"
                  className="form-control"
                  placeholder="e.g., B.Tech Computer Science"
                  value={form.course}
                  onChange={handleChange}
                />
                {errors.course && <span className="form-error">{errors.course}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="graduationYear" className="form-label">
                  Graduation Year
                </label>
                <input
                  id="graduationYear"
                  name="graduationYear"
                  className="form-control"
                  placeholder="2026"
                  value={form.graduationYear}
                  onChange={handleChange}
                />
                {errors.graduationYear && (
                  <span className="form-error">{errors.graduationYear}</span>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Create Student Account
            </button>
          </form>

          <p className="auth-footer-text">
            Already have an account?{' '}
            <Link to="/login" state={{ preferredRole: 'student' }} className="auth-link">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
