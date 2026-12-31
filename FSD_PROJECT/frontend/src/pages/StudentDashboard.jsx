import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Search,
  FileText,
  Bookmark,
  Menu,
  Briefcase,
  Send,
  CheckCircle2,
  Clock,
  Upload,
  Edit3,
  Save,
  X,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import DashboardSidebar from '../components/DashboardSidebar';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import StatusBadge from '../components/StatusBadge';

const SECTION_META = {
  dashboard: {
    title: 'Student Dashboard',
    subtitle: 'Track your job search, applications, and saved opportunities.',
  },
  profile: {
    title: 'My Profile',
    subtitle: 'Manage your academic details and resume.',
  },
  jobs: {
    title: 'Find Jobs',
    subtitle: 'Search and apply for jobs and internships.',
  },
  applications: {
    title: 'My Applications',
    subtitle: 'Review all your submitted applications and statuses.',
  },
  'saved-jobs': {
    title: 'Saved Jobs',
    subtitle: 'Jobs and internships you bookmarked for later.',
  },
};

export default function StudentDashboard({ initialTab = 'dashboard' }) {
  const {
    currentUser,
    jobs,
    applications,
    savedJobIds,
    logout,
    updateProfile,
    applyToJob,
    toggleSaveJob,
    hasApplied,
    isJobSaved,
    showToast,
  } = useApp();

  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState(initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  const [selectedJob, setSelectedJob] = useState(null);

  // Job search/filter state
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('All');

  // Profile edit state
  const [isEditing, setIsEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    college: currentUser?.college || '',
    course: currentUser?.course || '',
    graduationYear: currentUser?.graduationYear || '',
  });

  const myApplications = useMemo(
    () => applications.filter((app) => app.studentId === currentUser?.id),
    [applications, currentUser]
  );

  const savedJobs = useMemo(
    () => jobs.filter((job) => savedJobIds.includes(job.id)),
    [jobs, savedJobIds]
  );

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const q = keyword.trim().toLowerCase();
      const loc = location.trim().toLowerCase();
      const matchesQ =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        (job.skills || []).some((s) => s.toLowerCase().includes(q));
      const matchesLoc = !loc || job.location.toLowerCase().includes(loc);
      const matchesType = jobType === 'All' || job.type === jobType;
      return matchesQ && matchesLoc && matchesType;
    });
  }, [jobs, keyword, location, jobType]);

  const shortlistedCount = myApplications.filter((a) => a.status === 'Shortlisted').length;
  const pendingCount = myApplications.filter((a) => a.status === 'Pending').length;

  const sidebarItems = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'profile', label: 'My Profile', icon: User },
    { key: 'jobs', label: 'Find Jobs', icon: Search, badge: jobs.length },
    { key: 'applications', label: 'My Applications', icon: FileText, badge: myApplications.length },
    { key: 'saved-jobs', label: 'Saved Jobs', icon: Bookmark, badge: savedJobs.length },
  ];

  const handleSelectTab = (key) => {
    setActiveTab(key);
    navigate(`/student/${key}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleStartEdit = () => {
    setProfileForm({
      name: currentUser.name || '',
      email: currentUser.email || '',
      college: currentUser.college || '',
      course: currentUser.course || '',
      graduationYear: currentUser.graduationYear || '',
    });
    setIsEditing(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim() || !profileForm.college.trim() || !profileForm.course.trim()) {
      showToast('Name, college, and course are required.', 'error');
      return;
    }
    updateProfile(profileForm);
    setIsEditing(false);
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    updateProfile({
      resumeName: file.name,
      resumeUpdatedAt: new Date().toISOString().split('T')[0],
    });
  };

  const initials = (currentUser?.name || 'ST')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const meta = SECTION_META[activeTab] || SECTION_META.dashboard;

  return (
    <div className="dashboard-layout">
      <DashboardSidebar
        roleLabel="Student Portal"
        items={sidebarItems}
        activeKey={activeTab}
        onSelect={handleSelectTab}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-topbar-left">
            <button
              type="button"
              className="dashboard-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1>{meta.title}</h1>
              <p>{meta.subtitle}</p>
            </div>
          </div>

          <div className="dashboard-user-info">
            <div className="dashboard-user-meta">
              <strong>{currentUser?.name}</strong>
              <span>{currentUser?.course || 'Student'}</span>
            </div>
            <div className="dashboard-avatar">{initials}</div>
          </div>
        </header>

        <main className="dashboard-content">
          {/* OVERVIEW */}
          {activeTab === 'dashboard' && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <div>
                    <span>Total Available Jobs</span>
                    <strong>{jobs.length}</strong>
                  </div>
                  <div className="stat-icon blue">
                    <Briefcase size={24} />
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <span>Total Applied Jobs</span>
                    <strong>{myApplications.length}</strong>
                  </div>
                  <div className="stat-icon navy">
                    <Send size={24} />
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <span>Shortlisted Applications</span>
                    <strong>{shortlistedCount}</strong>
                  </div>
                  <div className="stat-icon green">
                    <CheckCircle2 size={24} />
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <span>Pending Applications</span>
                    <strong>{pendingCount}</strong>
                  </div>
                  <div className="stat-icon amber">
                    <Clock size={24} />
                  </div>
                </div>
              </div>

              <div className="panel-card">
                <div className="panel-header">
                  <div>
                    <h2>Recent Applications</h2>
                    <p>Latest status updates on your submitted applications.</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleSelectTab('applications')}
                  >
                    View All
                  </button>
                </div>

                {myApplications.length > 0 ? (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Job Title</th>
                          <th>Company</th>
                          <th>Applied Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myApplications.slice(0, 5).map((app) => (
                          <tr key={app.id}>
                            <td>
                              <strong>{app.jobTitle}</strong>
                            </td>
                            <td>{app.company}</td>
                            <td>{app.appliedDate}</td>
                            <td>
                              <StatusBadge status={app.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="empty-state">
                    <FileText size={36} color="var(--secondary)" />
                    <h3>No applications yet</h3>
                    <p>Start applying to jobs and internships to see your progress here.</p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSelectTab('jobs')}
                    >
                      Find Jobs
                    </button>
                  </div>
                )}
              </div>

              <div className="panel-card">
                <div className="panel-header">
                  <div>
                    <h2>Recommended For You</h2>
                    <p>Fresh openings you can apply to right now.</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleSelectTab('jobs')}
                  >
                    Explore All Jobs
                  </button>
                </div>
                <div className="dashboard-jobs-grid">
                  {jobs.slice(0, 2).map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      applied={hasApplied(job.id)}
                      saved={isJobSaved(job.id)}
                      onApply={applyToJob}
                      onToggleSave={toggleSaveJob}
                      onView={setSelectedJob}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* PROFILE */}
          {activeTab === 'profile' && (
            <>
              <div className="profile-banner">
                <div className="profile-identity">
                  <div className="profile-avatar-lg">{initials}</div>
                  <div>
                    <h2>{currentUser?.name}</h2>
                    <p>
                      {currentUser?.course} • Class of {currentUser?.graduationYear}
                    </p>
                  </div>
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    className="btn cta-btn-white"
                    onClick={handleStartEdit}
                  >
                    <Edit3 size={16} />
                    Edit Profile
                  </button>
                )}
              </div>

              <div className="panel-card">
                <div className="panel-header">
                  <div>
                    <h2>Student Details</h2>
                    <p>Keep your academic profile updated for recruiters.</p>
                  </div>
                </div>

                {isEditing ? (
                  <form className="auth-form" onSubmit={handleSaveProfile}>
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="prof-name">
                          Student Name
                        </label>
                        <input
                          id="prof-name"
                          className="form-control"
                          value={profileForm.name}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, name: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="prof-email">
                          Email
                        </label>
                        <input
                          id="prof-email"
                          type="email"
                          className="form-control"
                          value={profileForm.email}
                          disabled
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="prof-college">
                          College Name
                        </label>
                        <input
                          id="prof-college"
                          className="form-control"
                          value={profileForm.college}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, college: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="prof-course">
                          Course
                        </label>
                        <input
                          id="prof-course"
                          className="form-control"
                          value={profileForm.course}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, course: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="prof-year">
                          Graduation Year
                        </label>
                        <input
                          id="prof-year"
                          className="form-control"
                          value={profileForm.graduationYear}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, graduationYear: e.target.value }))
                          }
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                      <button type="submit" className="btn btn-primary">
                        <Save size={16} />
                        Save Changes
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setIsEditing(false)}
                      >
                        <X size={16} />
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="profile-grid">
                    <div className="profile-field">
                      <label>Student Name</label>
                      <span>{currentUser?.name || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>Email Address</label>
                      <span>{currentUser?.email || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>College</label>
                      <span>{currentUser?.college || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>Course</label>
                      <span>{currentUser?.course || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>Graduation Year</label>
                      <span>{currentUser?.graduationYear || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>Account Role</label>
                      <span>Student</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="panel-card">
                <div className="panel-header">
                  <div>
                    <h2>Resume Upload</h2>
                    <p>Upload your latest PDF/DOCX resume (file metadata saved in demo mode).</p>
                  </div>
                </div>

                <div className="resume-upload-box">
                  <div className="resume-info">
                    <div className="resume-icon">
                      <FileText size={24} />
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: 'var(--primary)' }}>
                        {currentUser?.resumeName || 'No resume uploaded yet'}
                      </strong>
                      <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                        {currentUser?.resumeUpdatedAt
                          ? `Last updated on ${currentUser.resumeUpdatedAt}`
                          : 'Accepted formats: PDF, DOC, DOCX'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      style={{ display: 'none' }}
                      onChange={handleResumeChange}
                    />
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload size={16} />
                      {currentUser?.resumeName ? 'Replace Resume' : 'Upload Resume'}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* FIND JOBS */}
          {activeTab === 'jobs' && (
            <>
              <div className="filter-bar">
                <div className="input-with-icon">
                  <Search size={17} />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search title, company, or skill..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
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
                  />
                </div>
                <select
                  className="form-control"
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                >
                  <option value="All">All Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                </select>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setKeyword('');
                    setLocation('');
                    setJobType('All');
                  }}
                >
                  <RotateCcw size={15} />
                  Reset
                </button>
              </div>

              {filteredJobs.length > 0 ? (
                <div className="dashboard-jobs-grid">
                  {filteredJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      applied={hasApplied(job.id)}
                      saved={isJobSaved(job.id)}
                      onApply={applyToJob}
                      onToggleSave={toggleSaveJob}
                      onView={setSelectedJob}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <Search size={36} color="var(--secondary)" />
                  <h3>No jobs match your filters</h3>
                  <p>Clear your filters to browse all open roles.</p>
                </div>
              )}
            </>
          )}

          {/* MY APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h2>My Applications ({myApplications.length})</h2>
                  <p>Status updates from recruiters appear here immediately.</p>
                </div>
              </div>

              {myApplications.length > 0 ? (
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Company</th>
                        <th>Applied Date</th>
                        <th>Resume Sent</th>
                        <th>Application Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myApplications.map((app) => (
                        <tr key={app.id}>
                          <td>
                            <strong>{app.jobTitle}</strong>
                          </td>
                          <td>{app.company}</td>
                          <td>{app.appliedDate}</td>
                          <td>{app.resumeName}</td>
                          <td>
                            <StatusBadge status={app.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <FileText size={38} color="var(--secondary)" />
                  <h3>You haven&apos;t applied to any jobs yet</h3>
                  <p>Explore available openings and submit your first application.</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleSelectTab('jobs')}
                  >
                    Browse Jobs
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SAVED JOBS */}
          {activeTab === 'saved-jobs' && (
            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h2>Saved Jobs ({savedJobs.length})</h2>
                  <p>Bookmarks you saved to review and apply later.</p>
                </div>
              </div>

              {savedJobs.length > 0 ? (
                <div className="dashboard-jobs-grid">
                  {savedJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      applied={hasApplied(job.id)}
                      saved={true}
                      onApply={applyToJob}
                      onToggleSave={toggleSaveJob}
                      onView={setSelectedJob}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <Bookmark size={38} color="var(--secondary)" />
                  <h3>No saved jobs yet</h3>
                  <p>Click the bookmark icon on any job card to save it here.</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleSelectTab('jobs')}
                  >
                    Find Jobs
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <JobModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        applied={selectedJob ? hasApplied(selectedJob.id) : false}
        saved={selectedJob ? isJobSaved(selectedJob.id) : false}
        onApply={applyToJob}
        onToggleSave={toggleSaveJob}
      />
    </div>
  );
}
