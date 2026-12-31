import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Briefcase,
  Users,
  Menu,
  CheckCircle2,
  FileText,
  Edit3,
  Trash2,
  Eye,
  Save,
  X,
  Check,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import DashboardSidebar from '../components/DashboardSidebar';
import StatusBadge from '../components/StatusBadge';
import JobModal from '../components/JobModal';

const SECTION_META = {
  dashboard: {
    title: 'Recruiter Dashboard',
    subtitle: 'Monitor your active job listings and applicant pipeline.',
  },
  profile: {
    title: 'Company Profile',
    subtitle: 'Update how your organization appears to candidates.',
  },
  'post-job': {
    title: 'Post a Job',
    subtitle: 'Create a new job or internship opportunity for students.',
  },
  'manage-jobs': {
    title: 'Manage Jobs',
    subtitle: 'View, edit, or delete your posted listings.',
  },
  applications: {
    title: 'Applications',
    subtitle: 'Review resumes and shortlist or reject candidates.',
  },
};

const EMPTY_JOB_FORM = (companyName = '') => ({
  title: '',
  company: companyName,
  description: '',
  skills: '',
  location: '',
  salary: '',
  type: 'Full-time',
  experience: 'Fresher',
  deadline: '',
});

export default function RecruiterDashboard({ initialTab = 'dashboard' }) {
  const {
    currentUser,
    jobs,
    applications,
    logout,
    updateProfile,
    addJob,
    updateJob,
    deleteJob,
    updateApplicationStatus,
    showToast,
  } = useApp();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  const [viewJob, setViewJob] = useState(null);
  const [viewResumeApp, setViewResumeApp] = useState(null);

  // Company profile editing
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [companyForm, setCompanyForm] = useState({
    name: currentUser?.name || '',
    companyName: currentUser?.companyName || '',
    companyLocation: currentUser?.companyLocation || '',
    companyDescription: currentUser?.companyDescription || '',
  });

  // Post / Edit job form
  const [editingJobId, setEditingJobId] = useState(null);
  const [jobForm, setJobForm] = useState(EMPTY_JOB_FORM(currentUser?.companyName || ''));
  const [jobErrors, setJobErrors] = useState({});

  const myJobs = useMemo(
    () => jobs.filter((job) => job.recruiterId === currentUser?.id),
    [jobs, currentUser]
  );

  const myJobIds = useMemo(() => new Set(myJobs.map((j) => j.id)), [myJobs]);

  const myApplications = useMemo(
    () => applications.filter((app) => myJobIds.has(app.jobId)),
    [applications, myJobIds]
  );

  const activeJobsCount = myJobs.filter((j) => j.status === 'Active').length;
  const shortlistedCount = myApplications.filter((a) => a.status === 'Shortlisted').length;

  const sidebarItems = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'profile', label: 'Company Profile', icon: Building2 },
    { key: 'post-job', label: editingJobId ? 'Edit Job' : 'Post a Job', icon: PlusCircle },
    { key: 'manage-jobs', label: 'Manage Jobs', icon: Briefcase, badge: myJobs.length },
    { key: 'applications', label: 'Applications', icon: Users, badge: myApplications.length },
  ];

  const handleSelectTab = (key) => {
    setActiveTab(key);
    if (key !== 'post-job' && editingJobId) {
      setEditingJobId(null);
      setJobForm(EMPTY_JOB_FORM(currentUser?.companyName || ''));
      setJobErrors({});
    }
    navigate(`/recruiter/${key}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleStartEditProfile = () => {
    setCompanyForm({
      name: currentUser.name || '',
      companyName: currentUser.companyName || '',
      companyLocation: currentUser.companyLocation || '',
      companyDescription: currentUser.companyDescription || '',
    });
    setIsEditingProfile(true);
  };

  const handleSaveCompanyProfile = (e) => {
    e.preventDefault();
    if (!companyForm.companyName.trim() || !companyForm.name.trim()) {
      showToast('Company name and recruiter name are required.', 'error');
      return;
    }
    updateProfile(companyForm);
    setIsEditingProfile(false);
  };

  const handleJobInputChange = (e) => {
    const { name, value } = e.target;
    setJobForm((prev) => ({ ...prev, [name]: value }));
    if (jobErrors[name]) {
      setJobErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateJobForm = () => {
    const next = {};
    if (!jobForm.title.trim()) next.title = 'Job title is required.';
    if (!jobForm.company.trim()) next.company = 'Company name is required.';
    if (!jobForm.description.trim()) next.description = 'Job description is required.';
    if (!jobForm.skills.trim()) next.skills = 'Enter at least one required skill.';
    if (!jobForm.location.trim()) next.location = 'Location is required.';
    if (!jobForm.salary.trim()) next.salary = 'Salary or stipend is required.';
    if (!jobForm.deadline.trim()) next.deadline = 'Last date to apply is required.';
    setJobErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmitJob = (e) => {
    e.preventDefault();
    if (!validateJobForm()) return;

    if (editingJobId) {
      updateJob(editingJobId, jobForm);
      setEditingJobId(null);
    } else {
      addJob(jobForm);
    }

    setJobForm(EMPTY_JOB_FORM(currentUser?.companyName || ''));
    setActiveTab('manage-jobs');
    navigate('/recruiter/manage-jobs');
  };

  const handleEditJob = (job) => {
    setEditingJobId(job.id);
    setJobForm({
      title: job.title,
      company: job.company,
      description: job.description,
      skills: Array.isArray(job.skills) ? job.skills.join(', ') : job.skills || '',
      location: job.location,
      salary: job.salary,
      type: job.type,
      experience: job.experience || 'Fresher',
      deadline: job.deadline || '',
    });
    setJobErrors({});
    setActiveTab('post-job');
    navigate('/recruiter/post-job');
  };

  const handleDeleteJob = (job) => {
    if (window.confirm(`Delete "${job.title}"? This cannot be undone.`)) {
      deleteJob(job.id);
    }
  };

  const initials = (currentUser?.companyName || currentUser?.name || 'RC')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const meta = SECTION_META[activeTab] || SECTION_META.dashboard;

  return (
    <div className="dashboard-layout">
      <DashboardSidebar
        roleLabel="Recruiter Portal"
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
              <h1>{activeTab === 'post-job' && editingJobId ? 'Edit Job' : meta.title}</h1>
              <p>{meta.subtitle}</p>
            </div>
          </div>

          <div className="dashboard-user-info">
            <div className="dashboard-user-meta">
              <strong>{currentUser?.companyName || 'Company'}</strong>
              <span>{currentUser?.name}</span>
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
                    <span>Total Jobs Posted</span>
                    <strong>{myJobs.length}</strong>
                  </div>
                  <div className="stat-icon navy">
                    <Briefcase size={24} />
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <span>Active Jobs</span>
                    <strong>{activeJobsCount}</strong>
                  </div>
                  <div className="stat-icon blue">
                    <PlusCircle size={24} />
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <span>Total Applications</span>
                    <strong>{myApplications.length}</strong>
                  </div>
                  <div className="stat-icon amber">
                    <FileText size={24} />
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <span>Shortlisted Candidates</span>
                    <strong>{shortlistedCount}</strong>
                  </div>
                  <div className="stat-icon green">
                    <CheckCircle2 size={24} />
                  </div>
                </div>
              </div>

              <div className="panel-card">
                <div className="panel-header">
                  <div>
                    <h2>Recent Applications</h2>
                    <p>Candidates who recently applied to your openings.</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleSelectTab('applications')}
                  >
                    Manage All
                  </button>
                </div>

                {myApplications.length > 0 ? (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Student Name</th>
                          <th>Applied Job</th>
                          <th>Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myApplications.slice(0, 5).map((app) => (
                          <tr key={app.id}>
                            <td>
                              <strong>{app.studentName}</strong>
                            </td>
                            <td>{app.jobTitle}</td>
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
                    <Users size={36} color="var(--secondary)" />
                    <h3>No applications yet</h3>
                    <p>Post a job opening to start receiving applications from students.</p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSelectTab('post-job')}
                    >
                      Post a Job
                    </button>
                  </div>
                )}
              </div>

              <div className="panel-card">
                <div className="panel-header">
                  <div>
                    <h2>Quick Actions</h2>
                    <p>Jump straight into common recruiting tasks.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleSelectTab('post-job')}
                  >
                    <PlusCircle size={16} />
                    Post New Job
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => handleSelectTab('manage-jobs')}
                  >
                    <Briefcase size={16} />
                    Manage Jobs
                  </button>
                  <button
                    type="button"
                    className="btn btn-soft"
                    onClick={() => handleSelectTab('applications')}
                  >
                    <Users size={16} />
                    Review Applicants
                  </button>
                </div>
              </div>
            </>
          )}

          {/* COMPANY PROFILE */}
          {activeTab === 'profile' && (
            <>
              <div className="profile-banner">
                <div className="profile-identity">
                  <div className="profile-avatar-lg">{initials}</div>
                  <div>
                    <h2>{currentUser?.companyName || 'Company Name'}</h2>
                    <p>
                      {currentUser?.name} • {currentUser?.companyLocation || 'India'}
                    </p>
                  </div>
                </div>

                {!isEditingProfile && (
                  <button
                    type="button"
                    className="btn cta-btn-white"
                    onClick={handleStartEditProfile}
                  >
                    <Edit3 size={16} />
                    Edit Profile
                  </button>
                )}
              </div>

              <div className="panel-card">
                <div className="panel-header">
                  <div>
                    <h2>Organization Details</h2>
                    <p>Displayed to students viewing your job postings.</p>
                  </div>
                </div>

                {isEditingProfile ? (
                  <form className="auth-form" onSubmit={handleSaveCompanyProfile}>
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="comp-name">
                          Company Name
                        </label>
                        <input
                          id="comp-name"
                          className="form-control"
                          value={companyForm.companyName}
                          onChange={(e) =>
                            setCompanyForm((p) => ({ ...p, companyName: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="rec-name">
                          Recruiter Name
                        </label>
                        <input
                          id="rec-name"
                          className="form-control"
                          value={companyForm.name}
                          onChange={(e) =>
                            setCompanyForm((p) => ({ ...p, name: e.target.value }))
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="comp-email">
                          Email
                        </label>
                        <input
                          id="comp-email"
                          className="form-control"
                          value={currentUser?.email || ''}
                          disabled
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="comp-location">
                          Company Location
                        </label>
                        <input
                          id="comp-location"
                          className="form-control"
                          value={companyForm.companyLocation}
                          onChange={(e) =>
                            setCompanyForm((p) => ({ ...p, companyLocation: e.target.value }))
                          }
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="comp-desc">
                        Company Description
                      </label>
                      <textarea
                        id="comp-desc"
                        className="form-control"
                        value={companyForm.companyDescription}
                        onChange={(e) =>
                          setCompanyForm((p) => ({ ...p, companyDescription: e.target.value }))
                        }
                      />
                    </div>

                    <div style={{ display: 'flex', gap: 10 }}>
                      <button type="submit" className="btn btn-primary">
                        <Save size={16} />
                        Save Changes
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setIsEditingProfile(false)}
                      >
                        <X size={16} />
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="profile-grid">
                    <div className="profile-field">
                      <label>Company Name</label>
                      <span>{currentUser?.companyName || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>Recruiter Name</label>
                      <span>{currentUser?.name || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>Email</label>
                      <span>{currentUser?.email || '—'}</span>
                    </div>
                    <div className="profile-field">
                      <label>Company Location</label>
                      <span>{currentUser?.companyLocation || '—'}</span>
                    </div>
                    <div className="profile-field" style={{ gridColumn: '1 / -1' }}>
                      <label>Company Description</label>
                      <span style={{ fontWeight: 500, lineHeight: 1.6 }}>
                        {currentUser?.companyDescription || 'Add a short description about your company.'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* POST / EDIT JOB */}
          {activeTab === 'post-job' && (
            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h2>{editingJobId ? 'Update Job Listing' : 'Create a New Job Posting'}</h2>
                  <p>All fields help students quickly understand the role.</p>
                </div>
                {editingJobId && (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setEditingJobId(null);
                      setJobForm(EMPTY_JOB_FORM(currentUser?.companyName || ''));
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form className="auth-form" onSubmit={handleSubmitJob} noValidate>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-title">
                      Job Title
                    </label>
                    <input
                      id="job-title"
                      name="title"
                      className="form-control"
                      placeholder="e.g., React Developer Intern"
                      value={jobForm.title}
                      onChange={handleJobInputChange}
                    />
                    {jobErrors.title && <span className="form-error">{jobErrors.title}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-company">
                      Company Name
                    </label>
                    <input
                      id="job-company"
                      name="company"
                      className="form-control"
                      placeholder="e.g., TechNova Solutions"
                      value={jobForm.company}
                      onChange={handleJobInputChange}
                    />
                    {jobErrors.company && <span className="form-error">{jobErrors.company}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="job-desc">
                    Job Description
                  </label>
                  <textarea
                    id="job-desc"
                    name="description"
                    className="form-control"
                    placeholder="Describe responsibilities, learning opportunities, and expectations..."
                    value={jobForm.description}
                    onChange={handleJobInputChange}
                  />
                  {jobErrors.description && (
                    <span className="form-error">{jobErrors.description}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="job-skills">
                    Required Skills (comma-separated)
                  </label>
                  <input
                    id="job-skills"
                    name="skills"
                    className="form-control"
                    placeholder="React.js, JavaScript, Node.js, MongoDB"
                    value={jobForm.skills}
                    onChange={handleJobInputChange}
                  />
                  {jobErrors.skills && <span className="form-error">{jobErrors.skills}</span>}
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-location">
                      Location
                    </label>
                    <input
                      id="job-location"
                      name="location"
                      className="form-control"
                      placeholder="Bengaluru / Remote"
                      value={jobForm.location}
                      onChange={handleJobInputChange}
                    />
                    {jobErrors.location && (
                      <span className="form-error">{jobErrors.location}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-salary">
                      Salary / Stipend
                    </label>
                    <input
                      id="job-salary"
                      name="salary"
                      className="form-control"
                      placeholder="₹6 - 8 LPA or ₹20,000 / month"
                      value={jobForm.salary}
                      onChange={handleJobInputChange}
                    />
                    {jobErrors.salary && <span className="form-error">{jobErrors.salary}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-type">
                      Job Type
                    </label>
                    <select
                      id="job-type"
                      name="type"
                      className="form-control"
                      value={jobForm.type}
                      onChange={handleJobInputChange}
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-experience">
                      Experience Required
                    </label>
                    <input
                      id="job-experience"
                      name="experience"
                      className="form-control"
                      placeholder="Fresher / 0 - 2 Years"
                      value={jobForm.experience}
                      onChange={handleJobInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="job-deadline">
                      Last Date to Apply
                    </label>
                    <input
                      id="job-deadline"
                      name="deadline"
                      type="date"
                      className="form-control"
                      value={jobForm.deadline}
                      onChange={handleJobInputChange}
                    />
                    {jobErrors.deadline && (
                      <span className="form-error">{jobErrors.deadline}</span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
                  <button type="submit" className="btn btn-primary btn-lg">
                    <PlusCircle size={17} />
                    {editingJobId ? 'Update Job' : 'Post Job'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* MANAGE JOBS */}
          {activeTab === 'manage-jobs' && (
            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h2>Manage Posted Jobs ({myJobs.length})</h2>
                  <p>View details, edit listings, or remove closed roles.</p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleSelectTab('post-job')}
                >
                  <PlusCircle size={15} />
                  Post New Job
                </button>
              </div>

              {myJobs.length > 0 ? (
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Type</th>
                        <th>Location</th>
                        <th>Salary</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myJobs.map((job) => (
                        <tr key={job.id}>
                          <td>
                            <strong>{job.title}</strong>
                          </td>
                          <td>
                            <StatusBadge status={job.type} />
                          </td>
                          <td>{job.location}</td>
                          <td>{job.salary}</td>
                          <td>
                            <StatusBadge status={job.status} />
                          </td>
                          <td>
                            <div className="table-actions">
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => setViewJob(job)}
                                title="View Job"
                              >
                                <Eye size={14} />
                                View
                              </button>
                              <button
                                type="button"
                                className="btn btn-soft btn-sm"
                                onClick={() => handleEditJob(job)}
                                title="Edit Job"
                              >
                                <Edit3 size={14} />
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDeleteJob(job)}
                                title="Delete Job"
                              >
                                <Trash2 size={14} />
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <Briefcase size={38} color="var(--secondary)" />
                  <h3>You haven&apos;t posted any jobs yet</h3>
                  <p>Publish your first job or internship listing to attract candidates.</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleSelectTab('post-job')}
                  >
                    Post a Job
                  </button>
                </div>
              )}
            </div>
          )}

          {/* APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h2>Candidate Applications ({myApplications.length})</h2>
                  <p>Shortlist or reject applicants — updates reflect live for students.</p>
                </div>
              </div>

              {myApplications.length > 0 ? (
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Student Name</th>
                        <th>Email</th>
                        <th>Applied Job</th>
                        <th>Resume</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myApplications.map((app) => (
                        <tr key={app.id}>
                          <td>
                            <strong>{app.studentName}</strong>
                          </td>
                          <td>{app.studentEmail}</td>
                          <td>{app.jobTitle}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setViewResumeApp(app)}
                            >
                              <FileText size={14} />
                              View Resume
                            </button>
                          </td>
                          <td>{app.appliedDate}</td>
                          <td>
                            <StatusBadge status={app.status} />
                          </td>
                          <td>
                            <div className="table-actions">
                              <button
                                type="button"
                                className="btn btn-success btn-sm"
                                disabled={app.status === 'Shortlisted'}
                                onClick={() => updateApplicationStatus(app.id, 'Shortlisted')}
                              >
                                <Check size={14} />
                                Shortlist
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                disabled={app.status === 'Rejected'}
                                onClick={() => updateApplicationStatus(app.id, 'Rejected')}
                              >
                                <XCircle size={14} />
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <Users size={38} color="var(--secondary)" />
                  <h3>No candidate applications yet</h3>
                  <p>Applications for your posted jobs will appear in this table.</p>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* View Job Modal */}
      <JobModal job={viewJob} onClose={() => setViewJob(null)} readOnly={true} />

      {/* View Resume Preview Modal */}
      {viewResumeApp && (
        <div
          className="modal-backdrop"
          onClick={() => setViewResumeApp(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 style={{ color: 'var(--primary)' }}>Resume Preview (Demo)</h2>
                <p style={{ color: 'var(--text-muted)' }}>
                  {viewResumeApp.studentName} — {viewResumeApp.jobTitle}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setViewResumeApp(null)}
                aria-label="Close resume modal"
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: 24,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div className="resume-icon">
                  <FileText size={24} />
                </div>
                <div>
                  <strong style={{ color: 'var(--primary)' }}>
                    {viewResumeApp.resumeName}
                  </strong>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Applicant Email: {viewResumeApp.studentEmail}
                  </p>
                </div>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                This is a frontend preview placeholder for the uploaded resume file. In Parts 6–10,
                real PDF resumes will be stored via Multer / cloud storage and rendered directly
                here.
              </p>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setViewResumeApp(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-success"
                onClick={() => {
                  updateApplicationStatus(viewResumeApp.id, 'Shortlisted');
                  setViewResumeApp(null);
                }}
              >
                <Check size={16} />
                Shortlist Candidate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
