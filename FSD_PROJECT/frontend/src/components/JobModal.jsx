import React from 'react';
import { X, MapPin, IndianRupee, Briefcase, Calendar, CheckCircle2, Bookmark } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function JobModal({
  job,
  onClose,
  onApply,
  onToggleSave,
  applied = false,
  saved = false,
  readOnly = false,
}) {
  if (!job) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <StatusBadge status={job.type} />
            <h2 style={{ marginTop: 10, color: 'var(--primary)', fontSize: '1.35rem' }}>
              {job.title}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{job.company}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="job-detail-info-grid">
          <div className="job-detail-info-item">
            <span>Location</span>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={14} /> {job.location}
            </strong>
          </div>
          <div className="job-detail-info-item">
            <span>Salary / Stipend</span>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <IndianRupee size={14} /> {job.salary}
            </strong>
          </div>
          <div className="job-detail-info-item">
            <span>Experience Required</span>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Briefcase size={14} /> {job.experience || 'Fresher'}
            </strong>
          </div>
          <div className="job-detail-info-item">
            <span>Last Date to Apply</span>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={14} /> {job.deadline || 'Open until filled'}
            </strong>
          </div>
          {job.duration && (
            <div className="job-detail-info-item">
              <span>Duration</span>
              <strong>{job.duration}</strong>
            </div>
          )}
        </div>

        <div className="job-detail-section">
          <h4>Job Description</h4>
          <p>{job.description}</p>
        </div>

        <div className="job-detail-section">
          <h4>Required Skills</h4>
          <div className="job-tags">
            {(job.skills || []).map((skill) => (
              <span key={skill} className="job-skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
          {!readOnly && (
            <>
              {onToggleSave && (
                <button
                  type="button"
                  className="btn btn-soft"
                  onClick={() => onToggleSave(job.id)}
                >
                  <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
                  {saved ? 'Saved' : 'Save Job'}
                </button>
              )}
              {onApply && (
                <button
                  type="button"
                  className={`btn ${applied ? 'btn-success' : 'btn-primary'}`}
                  onClick={() => onApply(job)}
                  disabled={applied}
                >
                  {applied ? (
                    <>
                      <CheckCircle2 size={16} />
                      Applied
                    </>
                  ) : (
                    'Apply Now'
                  )}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
