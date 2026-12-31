import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USERS } from '../assets/sampleData';

const AuthContext = createContext(null);

const AUTH_STORAGE_KEYS = {
  users: 'cc_users_v2',
  currentUser: 'cc_current_user_v2',
};

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

/**
 * Central Authentication Context (Frontend Demo Only)
 * Uses localStorage to persist demo accounts and session across refreshes.
 * Actual password hashing (bcrypt) and JWT sessions will replace this in the backend phase.
 */
export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readStorage(AUTH_STORAGE_KEYS.users, INITIAL_USERS));
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage(AUTH_STORAGE_KEYS.currentUser, null)
  );

  useEffect(() => {
    localStorage.setItem(AUTH_STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEYS.currentUser);
    }
  }, [currentUser]);

  const login = (email, password, role) => {
    const normalizedEmail = email.trim().toLowerCase();
    const match = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.role === role
    );

    if (!match) {
      return {
        success: false,
        message: `No ${role} account found with this email. Please check the selected role or register.`,
      };
    }

    if (match.password !== password) {
      return {
        success: false,
        message: 'Incorrect password. Please try again.',
      };
    }

    const { password: _removed, ...safeUser } = match;
    setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  };

  const registerStudent = (data) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return {
        success: false,
        message: 'An account with this email already exists. Please login instead.',
      };
    }

    const newUser = {
      id: `student-${Date.now()}`,
      name: data.fullName.trim(),
      email: normalizedEmail,
      password: data.password,
      role: 'student',
      college: data.college.trim(),
      course: data.course.trim(),
      graduationYear: data.graduationYear.trim(),
      resumeName: '',
      resumeUpdatedAt: '',
    };

    setUsers((prev) => [...prev, newUser]);
    const { password: _removed, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  };

  const registerRecruiter = (data) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return {
        success: false,
        message: 'An account with this email already exists. Please login instead.',
      };
    }

    const newUser = {
      id: `recruiter-${Date.now()}`,
      name: data.recruiterName.trim(),
      email: normalizedEmail,
      password: data.password,
      role: 'recruiter',
      companyName: data.companyName.trim(),
      companyDescription: `${data.companyName.trim()} is actively hiring talented students and graduates on CareerConnect.`,
      companyLocation: 'India',
    };

    setUsers((prev) => [...prev, newUser]);
    const { password: _removed, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  };

  const register = (role, data) => {
    return role === 'recruiter' ? registerRecruiter(data) : registerStudent(data);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updates) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
    );
  };

  const value = {
    users,
    user: currentUser,
    currentUser,
    role: currentUser?.role || null,
    isAuthenticated: Boolean(currentUser),
    login,
    register,
    registerStudent,
    registerRecruiter,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
