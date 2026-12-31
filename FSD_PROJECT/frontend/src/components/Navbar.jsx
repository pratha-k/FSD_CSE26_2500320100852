import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Briefcase, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { currentUser, isAuthenticated, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isRecruiter = currentUser?.role === 'recruiter';
  const dashboardPath = isRecruiter ? '/recruiter/dashboard' : '/student/dashboard';
  const dashboardLabel = isRecruiter ? 'Recruiter Dashboard' : 'Student Dashboard';

  const initials = currentUser?.name
    ? currentUser.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'CC';

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <span className="brand-logo-icon">
            <Briefcase size={20} strokeWidth={2.4} />
          </span>
          <span>
            Career<span className="accent">Connect</span>
          </span>
        </Link>

        <nav aria-label="Primary">
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/jobs"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Find Jobs
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/internships"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Internships
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                About Us
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          {isAuthenticated && currentUser ? (
            <>
              <Link to={dashboardPath} className="nav-user-pill">
                <span className="nav-avatar">{initials}</span>
                <span>{currentUser.name.split(' ')[0]}</span>
              </Link>
              <Link to={dashboardPath} className="btn btn-primary btn-sm">
                <LayoutDashboard size={15} />
                {dashboardLabel}
              </Link>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          <NavLink to="/" end className="nav-link" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/jobs" className="nav-link" onClick={closeMenu}>
            Find Jobs
          </NavLink>
          <NavLink to="/internships" className="nav-link" onClick={closeMenu}>
            Internships
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={closeMenu}>
            About Us
          </NavLink>
        </div>

        <div className="mobile-menu-actions">
          {isAuthenticated && currentUser ? (
            <>
              <Link to={dashboardPath} className="btn btn-primary" onClick={closeMenu}>
                <LayoutDashboard size={16} />
                {dashboardLabel}
              </Link>
              <button type="button" className="btn btn-outline" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" onClick={closeMenu}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary" onClick={closeMenu}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
