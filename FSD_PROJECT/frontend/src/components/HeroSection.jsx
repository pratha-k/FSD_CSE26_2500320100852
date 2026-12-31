import React from 'react';
import {
  Search,
  MapPin,
  Sparkles,
  CheckCircle2,
  ArrowDownRight,
} from 'lucide-react';

export default function HeroSection({
  keyword,
  location,
  onKeywordChange,
  onLocationChange,
  onSearch,
  onQuickTag,
  onBrowseInternships,
  totalJobs = 0,
  internshipCount = 0,
  previewJobs = [],
}) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <Sparkles size={14} />
            <span>Your Campus &amp; Fresher Career Portal</span>
          </div>

          <h1>Find Your Dream Job with CareerConnect</h1>

          <p className="hero-desc">
            Discover exciting job opportunities and internships. Connect with top companies and
            take the next step in your career.
          </p>

          <form className="hero-search" onSubmit={onSearch}>
            <div className="hero-search-field">
              <Search size={18} />
              <input
                type="text"
                placeholder="Job title, skill, or company"
                value={keyword}
                onChange={(e) => onKeywordChange(e.target.value)}
                aria-label="Job title search"
              />
            </div>
            <div className="hero-search-field">
              <MapPin size={18} />
              <input
                type="text"
                placeholder="Location (e.g., Bangalore)"
                value={location}
                onChange={(e) => onLocationChange(e.target.value)}
                aria-label="Location search"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Search Jobs
            </button>
          </form>

          <div className="hero-secondary-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onBrowseInternships}
            >
              Browse Internships
              <ArrowDownRight size={15} />
            </button>

            <div className="hero-tags">
              <span>Popular:</span>
              {['Frontend', 'React', 'Python', 'Bangalore'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="hero-tag"
                  onClick={() => onQuickTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-card">
            <div className="hero-card-top">
              <span className="hero-card-title">Live Placement Snapshot</span>
              <span className="badge badge-success">Hiring Now</span>
            </div>

            <div className="hero-stats-row">
              <div className="hero-stat-box">
                <strong>{totalJobs}+</strong>
                <span>Open Roles</span>
              </div>
              <div className="hero-stat-box">
                <strong>{internshipCount}</strong>
                <span>Internships</span>
              </div>
              <div className="hero-stat-box">
                <strong>94%</strong>
                <span>Match Rate</span>
              </div>
            </div>

            {previewJobs.slice(0, 3).map((job) => (
              <div key={job.id} className="hero-mini-job">
                <div className="hero-mini-icon">
                  {job.company.slice(0, 1).toUpperCase()}
                </div>
                <div className="hero-mini-info">
                  <h4>{job.title}</h4>
                  <p>
                    {job.company} • {job.location}
                  </p>
                </div>
                <span className="badge badge-blue">{job.type}</span>
              </div>
            ))}
          </div>

          <div className="hero-floating-badge">
            <span className="hero-floating-icon">
              <CheckCircle2 size={18} />
            </span>
            <div>
              <strong>Verified Companies</strong>
              <span>Google, Infosys, TCS &amp; more</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
