import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_SAVED_JOBS,
} from '../assets/sampleData';
import { AuthProvider, useAuth } from './AuthContext';

const AppContext = createContext(null);

const DATA_STORAGE_KEYS = {
  jobs: 'cc_jobs_v2',
  applications: 'cc_applications_v2',
  savedByUser: 'cc_saved_jobs_by_user_v2',
};

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

function AppDataProvider({ children }) {
  const auth = useAuth();
  const { currentUser } = auth;

  const [jobs, setJobs] = useState(() => readStorage(DATA_STORAGE_KEYS.jobs, INITIAL_JOBS));
  const [applications, setApplications] = useState(() =>
    readStorage(DATA_STORAGE_KEYS.applications, INITIAL_APPLICATIONS)
  );
  const [savedByUser, setSavedByUser] = useState(() =>
    readStorage(DATA_STORAGE_KEYS.savedByUser, { 'student-1': INITIAL_SAVED_JOBS })
  );
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(DATA_STORAGE_KEYS.jobs, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem(DATA_STORAGE_KEYS.applications, JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(DATA_STORAGE_KEYS.savedByUser, JSON.stringify(savedByUser));
  }, [savedByUser]);

  const savedJobIds = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') return [];
    return savedByUser[currentUser.id] || [];
  }, [savedByUser, currentUser]);

  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  };

  // Wrapped auth helpers so toast notifications stay consistent
  const login = (email, password, role) => {
    const res = auth.login(email, password, role);
    if (res.success) {
      showToast(`Welcome back, ${res.user.name}!`, 'success');
    }
    return res;
  };

  const registerStudent = (data) => {
    const res = auth.registerStudent(data);
    if (res.success) {
      showToast('Student account created successfully!', 'success');
    }
    return res;
  };

  const registerRecruiter = (data) => {
    const res = auth.registerRecruiter(data);
    if (res.success) {
      showToast('Recruiter account created successfully!', 'success');
    }
    return res;
  };

  const logout = () => {
    auth.logout();
    showToast('You have been logged out.', 'info');
  };

  const updateProfile = (updates) => {
    auth.updateProfile(updates);
    showToast('Profile updated successfully.', 'success');
  };

  // Student Job Actions
  const applyToJob = (job) => {
    if (!currentUser) {
      return { success: false, requireLogin: true };
    }
    if (currentUser.role !== 'student') {
      showToast('Switch to a Student account to apply for jobs.', 'error');
      return { success: false };
    }

    const alreadyApplied = applications.some(
      (app) => app.jobId === job.id && app.studentId === currentUser.id
    );
    if (alreadyApplied) {
      showToast('You have already applied for this job.', 'info');
      return { success: false };
    }

    const newApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      resumeName:
        currentUser.resumeName || `${currentUser.name.replace(/\s+/g, '_')}_Resume.pdf`,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };

    setApplications((prev) => [newApplication, ...prev]);
    showToast(`Applied for ${job.title} at ${job.company}!`, 'success');
    return { success: true };
  };

  const toggleSaveJob = (jobId) => {
    if (!currentUser || currentUser.role !== 'student') {
      showToast('Please log in as a student to save jobs.', 'info');
      return false;
    }

    const currentList = savedByUser[currentUser.id] || [];
    const isSaved = currentList.includes(jobId);
    const updatedList = isSaved
      ? currentList.filter((id) => id !== jobId)
      : [jobId, ...currentList];

    setSavedByUser((prev) => ({
      ...prev,
      [currentUser.id]: updatedList,
    }));

    showToast(isSaved ? 'Removed from saved jobs.' : 'Job saved to your list!', 'success');
    return true;
  };

  const hasApplied = (jobId) => {
    if (!currentUser) return false;
    return applications.some(
      (app) => app.jobId === jobId && app.studentId === currentUser.id
    );
  };

  const isJobSaved = (jobId) => savedJobIds.includes(jobId);

  // Recruiter Job CRUD (ownership strictly scoped to currentUser.id)
  const addJob = (jobData) => {
    const newJob = {
      id: `job-${Date.now()}`,
      ...jobData,
      skills: Array.isArray(jobData.skills)
        ? jobData.skills
        : jobData.skills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      postedDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      recruiterId: currentUser?.id,
    };
    setJobs((prev) => [newJob, ...prev]);
    showToast(`Job "${newJob.title}" posted and published!`, 'success');
    return newJob;
  };

  const updateJob = (jobId, jobData) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target || target.recruiterId !== currentUser?.id) {
      showToast('You can only edit your own job postings.', 'error');
      return;
    }

    const normalizedSkills = Array.isArray(jobData.skills)
      ? jobData.skills
      : jobData.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, ...jobData, skills: normalizedSkills } : job
      )
    );
    showToast('Job listing updated.', 'success');
  };

  const deleteJob = (jobId) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target || target.recruiterId !== currentUser?.id) {
      showToast('You can only delete your own job postings.', 'error');
      return;
    }

    setJobs((prev) => prev.filter((job) => job.id !== jobId));
    setApplications((prev) => prev.filter((app) => app.jobId !== jobId));
    setSavedByUser((prev) => {
      const next = {};
      Object.entries(prev).forEach(([uid, ids]) => {
        next[uid] = ids.filter((id) => id !== jobId);
      });
      return next;
    });
    showToast('Job listing deleted.', 'info');
  };

  const updateApplicationStatus = (applicationId, newStatus) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, status: newStatus } : app
      )
    );
    showToast(`Application marked as ${newStatus}.`, 'success');
  };

  const value = {
    users: auth.users,
    currentUser: auth.currentUser,
    role: auth.role,
    isAuthenticated: auth.isAuthenticated,
    jobs,
    applications,
    savedJobIds,
    toasts,
    showToast,
    login,
    registerStudent,
    registerRecruiter,
    logout,
    updateProfile,
    applyToJob,
    toggleSaveJob,
    hasApplied,
    isJobSaved,
    addJob,
    updateJob,
    deleteJob,
    updateApplicationStatus,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function AppProvider({ children }) {
  return (
    <AuthProvider>
      <AppDataProvider>{children}</AppDataProvider>
    </AuthProvider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
