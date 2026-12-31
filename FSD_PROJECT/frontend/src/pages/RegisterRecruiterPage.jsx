import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  GraduationCap,
  Building2,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterRecruiterPage() {
  const { registerRecruiter } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    recruiterName: '',
    companyName: '',
    email: '',
    password: '',
    confirmPassword: '',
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
    if (!form.recruiterName.trim()) next.recruiterName = 'Recruiter name is required.';
    if (!form.companyName.trim()) next.companyName = 'Company name is required.';
    if (!form.email.trim()) {
      next.email = 'Work email is required.';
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
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(null);
    if (!validate()) return;

    const result = registerRecruiter(form);
    if (!result.success) {
      setStatusMessage({ type: 'error', text: result.message });
      return;
    }

    setStatusMessage({
      type: 'success',
      text: 'Recruiter account created! Redirecting to your Recruiter Dashboard...',
    });
    setTimeout(() => navigate('/recruiter/dashboard'), 550);
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-side">
          <div>
            <h2>Hire Bright Campus Talent</h2>
            <p>
              Register your company on CareerConnect to post jobs and internships, review student
              resumes, and shortlist candidates quickly.
            </p>
            <ul className="auth-perks">
              <li>
                <span className="auth-perk-icon">
                  <PlusCircle size={16} />
                </span>
                <span>Post full-time, part-time &amp; internship roles</span>
              </li>
              <li>
                <span className="auth-perk-icon">
                  <Users size={16} />
                </span>
                <span>Manage applicants &amp; update statuses easily</span>
              </li>
              <li>
                <span className="auth-perk-icon">
                  <ShieldCheck size={16} />
                </span>
                <span>Dedicated company profile for candidate trust</span>
              </li>
            </ul>
          </div>
          <div className="auth-demo-box">
            <h4>Ready for Backend Phase</h4>
            <p>
              This demo stores recruiter profiles in localStorage. Real MongoDB persistence and
              JWT authentication will be connected in Parts 6–10.
            </p>
          </div>
        </div>

        <div className="auth-form-pane">
          <h1>Recruiter Registration</h1>
          <p className="auth-subtitle">Create an employer account to start posting openings.</p>

          <div className="role-switch">
            <Link to="/register?role=student" className="role-tab">
              <GraduationCap size={17} />
              Student
            </Link>
            <Link to="/register?role=recruiter" className="role-tab active">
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
            <div className="form-group">
              <label htmlFor="recruiterName" className="form-label">
                Recruiter Name
              </label>
              <input
                id="recruiterName"
                name="recruiterName"
                className="form-control"
                placeholder="e.g., Priya Nair"
                value={form.recruiterName}
                onChange={handleChange}
              />
              {errors.recruiterName && <span className="form-error">{errors.recruiterName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="companyName" className="form-label">
                Company Name
              </label>
              <input
                id="companyName"
                name="companyName"
                className="form-control"
                placeholder="e.g., TechNova Solutions"
                value={form.companyName}
                onChange={handleChange}
              />
              {errors.companyName && <span className="form-error">{errors.companyName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="recruiter-email" className="form-label">
                Work Email
              </label>
              <input
                id="recruiter-email"
                name="email"
                type="email"
                className="form-control"
                placeholder="hr@company.com"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="recruiter-password" className="form-label">
                  Password
                </label>
                <div className="password-field">
                  <input
                    id="recruiter-password"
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
                <label htmlFor="recruiter-confirm" className="form-label">
                  Confirm Password
                </label>
                <div className="password-field">
                  <input
                    id="recruiter-confirm"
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

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Create Recruiter Account
            </button>
          </form>

          <p className="auth-footer-text">
            Already have an account?{' '}
            <Link to="/login" state={{ preferredRole: 'recruiter' }} className="auth-link">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
