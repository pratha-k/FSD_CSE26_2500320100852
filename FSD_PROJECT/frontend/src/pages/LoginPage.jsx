import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  GraduationCap,
  Building2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState(location.state?.preferredRole || 'student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  const validate = () => {
    const next = {};
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(null);
    if (!validate()) return;

    const result = login(email, password, role);
    if (!result.success) {
      setStatusMessage({ type: 'error', text: result.message });
      return;
    }

    setStatusMessage({ type: 'success', text: 'Login successful! Redirecting to dashboard...' });
    const destination =
      role === 'recruiter' ? '/recruiter/dashboard' : '/student/dashboard';
    setTimeout(() => navigate(destination), 450);
  };

  const fillDemo = (demoRole) => {
    setRole(demoRole);
    setEmail(
      demoRole === 'student' ? 'student@careerconnect.in' : 'recruiter@careerconnect.in'
    );
    setPassword('password123');
    setErrors({});
    setStatusMessage(null);
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-side">
          <div>
            <h2>Welcome back to CareerConnect</h2>
            <p>
              Sign in as a student to track your applications or as a recruiter to post jobs and
              shortlist top candidates.
            </p>
            <ul className="auth-perks">
              <li>
                <span className="auth-perk-icon">
                  <Briefcase size={16} />
                </span>
                <span>One-click job &amp; internship applications</span>
              </li>
              <li>
                <span className="auth-perk-icon">
                  <ShieldCheck size={16} />
                </span>
                <span>Verified companies &amp; campus recruiters</span>
              </li>
              <li>
                <span className="auth-perk-icon">
                  <CheckCircle2 size={16} />
                </span>
                <span>Real-time application status tracking</span>
              </li>
            </ul>
          </div>

          <div className="auth-demo-box">
            <h4>Demo Accounts (Frontend Phase)</h4>
            <p>
              <strong>Student:</strong> student@careerconnect.in / password123
            </p>
            <p>
              <strong>Recruiter:</strong> recruiter@careerconnect.in / password123
            </p>
            <div className="demo-quick-buttons">
              <button
                type="button"
                className="btn btn-sm cta-btn-white"
                onClick={() => fillDemo('student')}
              >
                Fill Student
              </button>
              <button
                type="button"
                className="btn btn-sm cta-btn-outline"
                onClick={() => fillDemo('recruiter')}
              >
                Fill Recruiter
              </button>
            </div>
          </div>
        </div>

        <div className="auth-form-pane">
          <h1>Login to Your Account</h1>
          <p className="auth-subtitle">
            Choose your role and enter your credentials to continue.
          </p>

          <div className="alert alert-info" style={{ marginBottom: 16, fontSize: '0.82rem' }}>
            <span>
              <strong>Demo Mode:</strong> Authentication uses localStorage for temporary frontend
              testing only. Secure JWT/bcrypt auth will be added with the backend.
            </span>
          </div>

          <div className="role-switch" role="tablist" aria-label="Select user role">
            <button
              type="button"
              role="tab"
              aria-selected={role === 'student'}
              className={`role-tab ${role === 'student' ? 'active' : ''}`}
              onClick={() => setRole('student')}
            >
              <GraduationCap size={17} />
              Student
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'recruiter'}
              className={`role-tab ${role === 'recruiter' ? 'active' : ''}`}
              onClick={() => setRole('recruiter')}
            >
              <Building2 size={17} />
              Recruiter
            </button>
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
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <div className="password-field">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <div className="auth-row-between">
              <span style={{ color: 'var(--text-muted)' }}>
                Logging in as <strong>{role === 'student' ? 'Student' : 'Recruiter'}</strong>
              </span>
              <Link to="/forgot-password" className="auth-link">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Login as {role === 'student' ? 'Student' : 'Recruiter'}
            </button>
          </form>

          <p className="auth-footer-text">
            Don&apos;t have an account?{' '}
            <Link
              to={`/register?role=${role}`}
              className="auth-link"
            >
              Create Account ({role === 'recruiter' ? 'Recruiter' : 'Student'})
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
