import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  Globe,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              <span className="brand-logo-icon">
                <Briefcase size={20} strokeWidth={2.4} />
              </span>
              <span>
                Career<span className="accent">Connect</span>
              </span>
            </Link>
            <p className="footer-desc">
              CareerConnect is an online job and internship portal designed to bridge the gap
              between talented college students and verified recruiters across India.
            </p>
            <div className="social-links" aria-label="Social media links">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Twitter">
                <Twitter size={17} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href="https://careerconnect.example" target="_blank" rel="noreferrer" className="social-link" aria-label="Website">
                <Globe size={17} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/jobs">Find Jobs</Link>
              </li>
              <li>
                <Link to="/internships">Internships</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>For Users</h4>
            <ul className="footer-links">
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register/student">Student Register</Link>
              </li>
              <li>
                <Link to="/register/recruiter">Recruiter Register</Link>
              </li>
              <li>
                <Link to="/forgot-password">Forgot Password</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <div className="footer-contact-item">
              <MapPin size={16} />
              <span>MG Road Tech Park, Bengaluru, Karnataka 560001</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} />
              <span>support@careerconnect.in</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} />
              <span>+91 80 4123 9876</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 CareerConnect. All rights reserved.</span>
          <span>Built with the MERN Stack (Parts 1–5 Frontend Prototype)</span>
        </div>
      </div>
    </footer>
  );
}
