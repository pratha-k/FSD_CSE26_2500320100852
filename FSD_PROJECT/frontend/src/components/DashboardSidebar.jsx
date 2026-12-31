import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, LogOut, Home } from 'lucide-react';

export default function DashboardSidebar({
  roleLabel,
  items,
  activeKey,
  onSelect,
  onLogout,
  isOpen,
  onClose,
}) {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <Link to="/" className="brand-logo" onClick={onClose}>
            <span className="brand-logo-icon">
              <Briefcase size={18} strokeWidth={2.4} />
            </span>
            <span>
              Career<span className="accent">Connect</span>
            </span>
          </Link>
          <span className="sidebar-role-chip">{roleLabel}</span>
        </div>

        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                className={`sidebar-link ${activeKey === item.key ? 'active' : ''}`}
                onClick={() => {
                  onSelect(item.key);
                  onClose?.();
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="sidebar-badge">{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link" onClick={onClose}>
            <Home size={18} />
            <span>Back to Home</span>
          </Link>
          <button type="button" className="sidebar-link sidebar-logout" onClick={onLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
