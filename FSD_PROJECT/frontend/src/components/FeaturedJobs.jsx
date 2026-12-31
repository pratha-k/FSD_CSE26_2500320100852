import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, SearchX, RotateCcw } from 'lucide-react';
import JobCard from './JobCard';

export default function FeaturedJobs({
  jobs,
  isFiltered = false,
  searchSummary = '',
  onResetSearch,
  onApply,
  onToggleSave,
  onView,
  hasApplied,
  isJobSaved,
}) {
  return (
    <section id="featured-jobs" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Top Openings</span>
            <h2 className="section-title">Featured Job Opportunities</h2>
            <p className="section-subtitle">
              Handpicked roles from leading companies looking for talented students and freshers.
            </p>
          </div>
          <Link to="/jobs" className="btn btn-outline">
            View All Jobs
            <ArrowRight size={16} />
          </Link>
        </div>

        {isFiltered && (
          <div className="search-active-banner">
            <span>
              Showing <strong>{jobs.length}</strong>{' '}
              {jobs.length === 1 ? 'result' : 'results'} {searchSummary}
            </span>
            <button type="button" className="btn btn-outline btn-sm" onClick={onResetSearch}>
              <RotateCcw size={14} />
              Clear Search
            </button>
          </div>
        )}

        {jobs.length > 0 ? (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                applied={hasApplied(job.id)}
                saved={isJobSaved(job.id)}
                onApply={onApply}
                onToggleSave={onToggleSave}
                onView={onView}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <SearchX size={44} color="var(--secondary)" />
            <h3>No jobs match your search</h3>
            <p>
              We couldn&apos;t find any jobs matching your title or location. Try a different
              keyword or clear the search to view all featured jobs.
            </p>
            <button type="button" className="btn btn-primary" onClick={onResetSearch}>
              <RotateCcw size={16} />
              Reset Search
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
