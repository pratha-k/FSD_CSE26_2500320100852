import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, KeyRound } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid registered email address.' });
      return;
    }
    setStatus({
      type: 'success',
      text: `Demo mode: If ${email.trim()} exists, a password reset link would be emailed once the backend is connected.`,
    });
    setEmail('');
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper single">
        <div className="auth-form-pane">
          <div className="feature-icon" style={{ marginBottom: 16 }}>
            <KeyRound size={24} />
          </div>
          <h1>Forgot Password?</h1>
          <p className="auth-subtitle">
            Enter the email address associated with your CareerConnect account to request a reset
            link.
          </p>

          {status && (
            <div
              className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}
              style={{ marginBottom: 18 }}
            >
              {status.type === 'success' ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
              <span>{status.text}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="reset-email" className="form-label">
                Registered Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Send Reset Link
            </button>
          </form>

          <p className="auth-footer-text">
            <Link
              to="/login"
              className="auth-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <ArrowLeft size={15} />
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
