import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Building2, GraduationCap, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import HeroSection from '../components/HeroSection';
import FeaturedJobs from '../components/FeaturedJobs';
import InternshipSection from '../components/InternshipSection';
import WhyChooseUs from '../components/WhyChooseUs';
import HowItWorks from '../components/HowItWorks';
import CTASection from '../components/CTASection';
import JobModal from '../components/JobModal';

export default function Home() {
  const { jobs, applyToJob, toggleSaveJob, hasApplied, isJobSaved, showToast } = useApp();
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [activeSearch, setActiveSearch] = useState({ keyword: '', location: '' });
  const [selectedJob, setSelectedJob] = useState(null);

  const activeJobs = useMemo(() => jobs.filter((job) => job.status === 'Active'), [jobs]);
  const internships = useMemo(
    () => activeJobs.filter((job) => job.type === 'Internship'),
    [activeJobs]
  );

  const isFiltered = Boolean(activeSearch.keyword.trim() || activeSearch.location.trim());

  const displayedJobs = useMemo(() => {
    if (!isFiltered) {
      return activeJobs.slice(0, 6);
    }
    const q = activeSearch.keyword.trim().toLowerCase();
    const loc = activeSearch.location.trim().toLowerCase();

    return activeJobs.filter((job) => {
      const matchesKeyword =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        (job.skills || []).some((skill) => skill.toLowerCase().includes(q));
      const matchesLocation = !loc || job.location.toLowerCase().includes(loc);
      return matchesKeyword && matchesLocation;
    });
  }, [activeJobs, activeSearch, isFiltered]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearch({ keyword, location });
    setTimeout(() => scrollToSection('featured-jobs'), 40);
  };

  const handleQuickTag = (tag) => {
    const isCity = tag.toLowerCase() === 'bangalore';
    const nextSearch = isCity
      ? { keyword: '', location: tag }
      : { keyword: tag, location: '' };
    setKeyword(nextSearch.keyword);
    setLocation(nextSearch.location);
    setActiveSearch(nextSearch);
    setTimeout(() => scrollToSection('featured-jobs'), 40);
  };

  const handleResetSearch = () => {
    setKeyword('');
    setLocation('');
    setActiveSearch({ keyword: '', location: '' });
  };

  const handleApply = (job) => {
    const result = applyToJob(job);
    if (result?.requireLogin) {
      showToast('Please log in as a student to apply for this opportunity.', 'info');
      navigate('/login', { state: { preferredRole: 'student', from: '/' } });
    }
  };

  const searchSummary = [
    activeSearch.keyword.trim() ? `for "${activeSearch.keyword.trim()}"` : '',
    activeSearch.location.trim() ? `in "${activeSearch.location.trim()}"` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <HeroSection
        keyword={keyword}
        location={location}
        onKeywordChange={setKeyword}
        onLocationChange={setLocation}
        onSearch={handleSearch}
        onQuickTag={handleQuickTag}
        onBrowseInternships={() => scrollToSection('internships')}
        totalJobs={activeJobs.length}
        internshipCount={internships.length}
        previewJobs={activeJobs}
      />

      <section className="metrics-strip">
        <div className="container metrics-grid">
          <div className="metric-item">
            <span className="metric-icon">
              <Briefcase size={22} />
            </span>
            <div>
              <strong>2,500+</strong>
              <span>Active Job Listings</span>
            </div>
          </div>
          <div className="metric-item">
            <span className="metric-icon">
              <Building2 size={22} />
            </span>
            <div>
              <strong>450+</strong>
              <span>Verified Companies</span>
            </div>
          </div>
          <div className="metric-item">
            <span className="metric-icon">
              <GraduationCap size={22} />
            </span>
            <div>
              <strong>18,000+</strong>
              <span>Registered Students</span>
            </div>
          </div>
          <div className="metric-item">
            <span className="metric-icon">
              <CheckCircle2 size={22} />
            </span>
            <div>
              <strong>6,200+</strong>
              <span>Successful Placements</span>
            </div>
          </div>
        </div>
      </section>

      <FeaturedJobs
        jobs={displayedJobs}
        isFiltered={isFiltered}
        searchSummary={searchSummary}
        onResetSearch={handleResetSearch}
        onApply={handleApply}
        onToggleSave={toggleSaveJob}
        onView={setSelectedJob}
        hasApplied={hasApplied}
        isJobSaved={isJobSaved}
      />

      <InternshipSection
        internships={internships}
        onApply={handleApply}
        onView={setSelectedJob}
        hasApplied={hasApplied}
      />

      <WhyChooseUs />

      <HowItWorks />

      <CTASection />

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
