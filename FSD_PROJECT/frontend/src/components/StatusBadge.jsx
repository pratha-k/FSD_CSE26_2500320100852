import React from 'react';

const STATUS_CLASS_MAP = {
  Shortlisted: 'badge-success',
  Active: 'badge-success',
  Pending: 'badge-warning',
  Rejected: 'badge-danger',
  Closed: 'badge-neutral',
  'Full-time': 'badge-navy',
  'Part-time': 'badge-neutral',
  Internship: 'badge-blue',
};

export default function StatusBadge({ status }) {
  const cls = STATUS_CLASS_MAP[status] || 'badge-neutral';
  return <span className={`badge ${cls}`}>{status}</span>;
}
