import React from 'react';
import { MapPin, IndianRupee, Clock, Bookmark, CheckCircle2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function JobCard({
  job,
  onApply,
  onToggleSave,
  onView,
  applied = false,
  saved = false,
  showSave = true,
}) {
  const initials = job.company
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="job-card">
      <div className="job-card-header">
        <div className="job-company-wrap">
          <div className="job-logo">{initials}</div>
          <div>
            <h3 className="job-title" onClick={() => onView?.(job)}>
              {job.title}
            </h3>
            <p className="job-company">{job.company}</p>
          </div>
        </div>

        {showSave && (
          <button
            type="button"
            className={`job-save-btn ${saved ? 'saved' : ''}`}
            onClick={() => onToggleSave?.(job.id)}
            aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
            title={saved ? 'Saved' : 'Save Job'}
          >
            <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <div className="job-meta-list">
        <div className="job-meta-item">
          <MapPin size={15} />
          <span>{job.location}</span>
        </div>
        <div className="job-meta-item">
          <IndianRupee size={15} />
          <span>{job.salary}</span>
        </div>
        <div className="job-meta-item">
          <Clock size={15} />
          <span>{job.experience || 'Fresher'}</span>
        </div>
      </div>

      <div className="job-tags">
        <StatusBadge status={job.type} />
        {(job.skills || []).slice(0, 3).map((skill) => (
          <span key={skill} className="job-skill-chip">
            {skill}
          </span>
        ))}
      </div>

      <div className="job-card-footer">
        <button
          type="button"
          className={`btn ${applied ? 'btn-success' : 'btn-primary'} btn-sm`}
          onClick={() => onApply?.(job)}
          disabled={applied}
        >
          {applied ? (
            <>
              <CheckCircle2 size={15} />
              Applied
            </>
          ) : (
            'Apply Now'
          )}
        </button>

        {onView && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onView(job)}
          >
            View Details
          </button>
        )}
      </div>
    </article>
  );
}
