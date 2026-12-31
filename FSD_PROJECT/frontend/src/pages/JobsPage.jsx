import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, MapPin, RotateCcw, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';

export default function JobsPage({ defaultType = 'All' }) {
  const { jobs, applyToJob, toggleSaveJob, hasApplied, isJobSaved, showToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [jobType, setJobType] = useState(defaultType);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    setJobType(defaultType);
  }, [defaultType]);

  useEffect(() => {
    setKeyword(searchParams.get('q') || '');
    setLocation(searchParams.get('location') || '');
  }, [searchParams]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const q = keyword.trim().toLowerCase();
      const loc = location.trim().toLowerCase();
      const matchesKeyword =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        (job.skills || []).some((s) => s.toLowerCase().includes(q));
      const matchesLocation = !loc || job.location.toLowerCase().includes(loc);
      const matchesType = jobType === 'All' || job.type === jobType;
      return matchesKeyword && matchesLocation && matchesType;
    });
  }, [jobs, keyword, location, jobType]);

  const handleReset = () => {
    setKeyword('');
    setLocation('');
    setJobType(defaultType);
    setSearchParams({});
  };

  const handleApply = (job) => {
    const result = applyToJob(job);
    if (result?.requireLogin) {
      showToast('Please log in as a student to apply for jobs.', 'info');
      navigate('/login', {
        state: {
          preferredRole: 'student',
          from: defaultType === 'Internship' ? '/internships' : '/jobs',
        },
      });
    }
  };

  const isInternshipPage = defaultType === 'Internship';

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{isInternshipPage ? 'Explore Internships' : 'Find Jobs & Internships'}</h1>
          <p>
            {isInternshipPage
              ? 'Gain practical industry experience with verified paid internships across India and remote teams.'
              : 'Browse verified full-time, part-time, and internship roles suited for college students and freshers.'}
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="input-with-icon">
              <Search size={17} />
              <input
                type="text"
                className="form-control"
                placeholder="Search title, company, or skill..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                aria-label="Filter by keyword"
              />
            </div>
            <div className="input-with-icon">
              <MapPin size={17} />
              <input
                type="text"
                className="form-control"
                placeholder="City or Remote..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Filter by location"
              />
            </div>
            <select
              className="form-control"
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              aria-label="Filter by job type"
            >
              <option value="All">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
            </select>
            <button type="button" className="btn btn-outline" onClick={handleReset}>
              <RotateCcw size={15} />
              Reset
            </button>
          </div>

          <div className="results-summary">
            <span>
              Showing <strong>{filteredJobs.length}</strong>{' '}
              {filteredJobs.length === 1 ? 'opportunity' : 'opportunities'}
            </span>
            {jobType !== 'All' && <span className="badge badge-blue">Type: {jobType}</span>}
          </div>

          {filteredJobs.length > 0 ? (
            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  applied={hasApplied(job.id)}
                  saved={isJobSaved(job.id)}
                  onApply={handleApply}
                  onToggleSave={toggleSaveJob}
                  onView={setSelectedJob}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Briefcase size={42} color="var(--secondary)" />
              <h3>No matching opportunities found</h3>
              <p>Try adjusting your search keywords, location, or job type filter.</p>
              <button type="button" className="btn btn-primary" onClick={handleReset}>
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <JobModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        applied={selectedJob ? hasApplied(selectedJob.id) : false}
        saved={selectedJob ? isJobSaved(selectedJob.id) : false}
        onApply={handleApply}
        onToggleSave={toggleSaveJob}
      />
    </>
  );
}
