# CareerConnect — Online Job & Internship Portal

[![Deploy to GitHub Pages](https://github.com/priyanshupal3110-ai/FSD_PROJECT_SEM-III-CSE--26/actions/workflows/deploy.yml/badge.svg)](https://github.com/priyanshupal3110-ai/FSD_PROJECT_SEM-III-CSE--26/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-2878D0?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-123B66?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB%20(Scaffold)-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/Type-College%20MERN%20Project-EAF4FF)

**CareerConnect** is a modern, responsive **Online Job and Internship Portal** built for **FSD Project (SEM-III CSE-26)**. It connects college students and freshers with verified companies through dedicated **Student** and **Recruiter** dashboards, reusable React components, role-based routing, and a structured Express/MongoDB backend scaffold ready for full API integration.

### 🌐 Live Deployment
- **Live Demo (GitHub Pages):** https://priyanshupal3110-ai.github.io/FSD_PROJECT_SEM-III-CSE--26/
- **Repository:** https://github.com/priyanshupal3110-ai/FSD_PROJECT_SEM-III-CSE--26

> **Note on Authentication:** The live GitHub Pages deployment runs the **frontend phase (Parts 1–3)** using React Context and `localStorage` for demonstration persistence. Real backend security (`bcryptjs` password hashing, JWT authentication, MongoDB storage, and Multer resume uploads) is scaffolded in `backend/` and planned for Parts 6–10.

---

## ✨ Key Features

### 1. Public Portal & Landing Page
- **Responsive Navigation Bar** (`Navbar.jsx`) with mobile hamburger menu and dynamic auth buttons (`Login` / `Register` when logged out; `Student Dashboard` / `Recruiter Dashboard` + `Logout` when logged in).
- **Hero Section** (`HeroSection.jsx`) with light blue–white gradient, live title & location search bar, quick-filter chips, **Browse Internships** button, and CSS placement snapshot visual.
- **Featured Job Opportunities** (`FeaturedJobs.jsx`) using reusable `JobCard` components, featuring listings from Google, Infosys, TCS, Wipro, Tech Mahindra, and Microsoft, with live search filtering and empty-state reset.
- **Internship Opportunities** (`InternshipSection.jsx`) showing paid internships with duration, stipend, details modal, and one-click Apply.
- **Why Choose CareerConnect?** (`WhyChooseUs.jsx`), **How It Works** (`HowItWorks.jsx`), **CTA Banner** (`CTASection.jsx`), and **Footer** (`Footer.jsx`).
- **Dedicated Jobs & Internships Pages** (`/jobs`, `/internships`) with keyword, location, and job-type filtering.

### 2. Authentication & Role-Based Access (`AuthContext.jsx`)
- **Login Page** (`/login`) with Email, Password, Role switcher (`Student` / `Recruiter`), show/hide password toggle, validation messages, Forgot Password page, and one-click demo credential autofill.
- **Unified Registration** (`/register`, `/register/student`, `/register/recruiter`) with separate forms for:
  - **Student:** Full Name, Email, Password, Confirm Password, College Name, Course / Branch, Graduation Year.
  - **Recruiter:** Recruiter Name, Company Name, Email, Password, Confirm Password.
- Duplicate email protection, email format validation, password match check, and minimum 6-character enforcement.
- **`ProtectedRoute`** ensures unauthenticated users are sent to `/login` and prevents students from accessing recruiter routes (and vice versa).

### 3. Student Dashboard
- Sidebar navigation: `Dashboard`, `My Profile`, `Find Jobs`, `My Applications`, `Saved Jobs`, `Logout`.
- Overview stats: Total Available Jobs, Total Applied Jobs, Shortlisted Applications, Pending Applications.
- Editable student profile with resume file upload picker (demo metadata persistence).
- Per-student **Saved Jobs** list and duplicate-proof **Apply Now** workflow with initial status `Pending`.
- Real-time application status tracking (`Pending` / `Shortlisted` / `Rejected`).

### 4. Recruiter Dashboard
- Sidebar navigation: `Dashboard`, `Company Profile`, `Post a Job`, `Manage Jobs`, `Applications`, `Logout`.
- Overview stats: Total Jobs Posted, Active Jobs, Total Applications, Shortlisted Candidates.
- Editable company profile.
- **Post / Edit / Delete Jobs** strictly scoped to the logged-in recruiter (`recruiterId`). Newly posted jobs immediately appear on the **Home Page**, **Find Jobs**, and **Student Dashboard**.
- **Candidate Applications Table** with **View Resume** preview modal and **Shortlist** / **Reject** actions that update the student's **My Applications** view live.

### 5. Backend Scaffold (Ready for Parts 6–10)
- Express server with CORS, JSON parsing, `/api/health` endpoint, and error middleware.
- Mongoose schemas: `User`, `Job`, and `Application`.
- JWT auth & role-authorization middleware placeholders (`protect`, `authorize`).
- Route and controller modules for `/api/auth`, `/api/jobs`, and `/api/applications`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 6, JavaScript (ES6+), HTML5, CSS3 |
| **Routing & State** | React Router DOM v6, React Context API (`AuthContext` + `AppContext`), `localStorage` |
| **Icons & Typography** | Lucide React, Inter (Google Fonts) |
| **Backend (Scaffold)** | Node.js, Express.js, Mongoose, dotenv, cors, bcryptjs, jsonwebtoken |
| **Deployment** | GitHub Actions → GitHub Pages |

---

## 🎨 UI Theme Palette

| Role | Color | Hex |
| :--- | :--- | :--- |
| Primary | Dark Blue | `#123B66` |
| Secondary | Light Blue | `#EAF4FF` |
| Accent | Blue | `#2878D0` |
| Background | White | `#FFFFFF` |
| Text | Dark Grey | `#333333` |

---

## 📂 Project Structure

```text
FSD_PROJECT_SEM-III-CSE--26/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated GitHub Pages deployment
├── backend/                        # Node.js + Express + MongoDB scaffold
│   ├── config/
│   │   └── db.js                   # MongoDB connection helper
│   ├── controllers/
│   │   ├── applicationController.js
│   │   ├── authController.js
│   │   └── jobController.js
│   ├── middleware/
│   │   ├── authMiddleware.js       # JWT protect & role authorize middleware
│   │   └── errorMiddleware.js      # 404 & global error handlers
│   ├── models/
│   │   ├── Application.js
│   │   ├── Job.js
│   │   └── User.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   └── jobRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/                       # React + Vite web application
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/
│       ├── assets/
│       │   └── sampleData.js       # Seeded users, jobs, internships & applications
│       ├── components/
│       │   ├── CTASection.jsx
│       │   ├── DashboardSidebar.jsx
│       │   ├── FeaturedJobs.jsx
│       │   ├── Footer.jsx
│       │   ├── HeroSection.jsx
│       │   ├── HowItWorks.jsx
│       │   ├── InternshipSection.jsx
│       │   ├── JobCard.jsx
│       │   ├── JobModal.jsx
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── StatusBadge.jsx
│       │   ├── Toast.jsx
│       │   └── WhyChooseUs.jsx
│       ├── context/
│       │   ├── AppContext.jsx      # Shared jobs, applications, saved jobs & toasts
│       │   └── AuthContext.jsx     # Auth session, login, register, logout & profile
│       ├── pages/
│       │   ├── AboutPage.jsx
│       │   ├── ForgotPasswordPage.jsx
│       │   ├── Home.jsx
│       │   ├── HomePage.jsx
│       │   ├── JobsPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── NotFoundPage.jsx
│       │   ├── RecruiterDashboard.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── RegisterRecruiterPage.jsx
│       │   ├── RegisterStudentPage.jsx
│       │   └── StudentDashboard.jsx
│       ├── styles/
│       │   ├── auth.css
│       │   ├── dashboard.css
│       │   ├── global.css
│       │   ├── home.css
│       │   ├── jobs.css
│       │   └── navbar.css
│       ├── App.jsx
│       └── main.jsx
├── .gitignore
└── README.md
```

---

## 🔑 Demo Accounts

Use these pre-seeded accounts (or register your own account on `/register`):

| Role | Email | Password |
| :--- | :--- | :--- |
| **Student** | `student@careerconnect.in` | `password123` |
| **Recruiter** | `recruiter@careerconnect.in` | `password123` |

---

## 🗺️ Application Routes

### Public Routes
| Path | Description |
| :--- | :--- |
| `/` | Home page with search, featured jobs, internships, benefits & CTA |
| `/jobs` | Full job listing & filter page |
| `/internships` | Internship-filtered listing page |
| `/about` | About CareerConnect & architecture overview |
| `/login` | Student / Recruiter login |
| `/register` | Unified registration (`?role=student` or `?role=recruiter`) |
| `/register/student` | Direct Student registration |
| `/register/recruiter` | Direct Recruiter registration |
| `/forgot-password` | Demo password reset request |

### Student Protected Routes
`/student/dashboard` • `/student/profile` • `/student/jobs` • `/student/applications` • `/student/saved-jobs`

### Recruiter Protected Routes
`/recruiter/dashboard` • `/recruiter/profile` • `/recruiter/post-job` • `/recruiter/manage-jobs` • `/recruiter/applications`

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ (tested with v24.x)
- npm v9+

### 1. Clone the repository
```bash
git clone https://github.com/priyanshupal3110-ai/FSD_PROJECT_SEM-III-CSE--26.git
cd FSD_PROJECT_SEM-III-CSE--26
```

### 2. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173** in your browser.

To build for production:
```bash
npm run build
```

### 3. Run the Backend Scaffold (Optional in Parts 1–5)
```bash
cd backend
npm install
copy .env.example .env    # On macOS/Linux: cp .env.example .env
npm run dev
```
Verify the health endpoint at **http://localhost:5000/api/health**.

---

## ☁️ GitHub Pages Deployment

Deployment is automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
1. Every push to `main` installs frontend dependencies (`npm ci`), builds with `GITHUB_PAGES=true` (setting Vite `base` to `/FSD_PROJECT_SEM-III-CSE--26/`), copies `dist/index.html` to `dist/404.html` for React Router SPA refresh support, and deploys to GitHub Pages.
2. Live URL: **https://priyanshupal3110-ai.github.io/FSD_PROJECT_SEM-III-CSE--26/**

---

## ✅ Testing Checklist

1. Home page loads all sections, navbar links work, and mobile menu toggles cleanly.
2. Hero search filters the 6 featured job cards; empty search shows a reset button.
3. Student registers on `/register?role=student` and lands on `/student/dashboard`.
4. Recruiter registers on `/register?role=recruiter` and lands on `/recruiter/dashboard`.
5. Recruiter posts a new job → immediately appears first on the Home Page & `/jobs`.
6. Student applies for the job → duplicate application is blocked; status starts as `Pending`.
7. Recruiter sees the application in **Applications**, previews the resume modal, and clicks **Shortlist**.
8. Student opens **My Applications** → sees `Shortlisted`.
9. Logging out blocks access to protected dashboards and redirects to `/login`.
10. Refreshing the browser preserves the demo session, jobs, saved jobs, and applications.

---

## 🔧 Troubleshooting

- **Old sample data still appearing?** Clear browser `localStorage` for the site (`DevTools → Application → Local Storage → Clear`) and reload.
- **Login says no account found?** Verify the **Student / Recruiter** role tab matches the account type you registered.
- **Asset paths broken on a forked GitHub Pages repo?** Update the `base` path in `frontend/vite.config.js` to match your repository name.

---

## 🛣️ Roadmap (Parts 6–10)
- Connect MongoDB Atlas via Mongoose (`backend/config/db.js`).
- Implement `bcryptjs` hashing and JWT login/register endpoints (`/api/auth`).
- Replace `localStorage` state in `AppContext` / `AuthContext` with live Express REST API calls.
- Add real PDF resume upload and storage via Multer / cloud storage.

---

## 👤 Author
**Priyanshu Pal** — SEM-III CSE-26  
GitHub: [@priyanshupal3110-ai](https://github.com/priyanshupal3110-ai)
