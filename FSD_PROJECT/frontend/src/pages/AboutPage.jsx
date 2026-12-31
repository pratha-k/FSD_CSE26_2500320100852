import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Users, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <h1>About CareerConnect</h1>
          <p>
            A modern MERN-stack job and internship portal built to help students launch their
            careers and help recruiters connect with promising campus talent.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-two-col">
            <div className="about-card">
              <div className="feature-icon">
                <Target size={24} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To make entry-level hiring transparent, accessible, and efficient for every college
                student. CareerConnect eliminates cluttered listings and gives applicants a clean
                dashboard to search, save, apply, and monitor their applications in one place.
              </p>
            </div>
            <div className="about-card">
              <div className="feature-icon">
                <Eye size={24} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted campus career hub where verified organizations post genuine
                internships and fresher jobs, review resumes effortlessly, and build diverse
                early-career teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Project Roadmap</span>
            <h2 className="section-title">How CareerConnect Is Built</h2>
            <p className="section-subtitle">
              Designed cleanly as a two-phase MERN project so students can learn frontend
              architecture first and plug in MongoDB, Express, and JWT in the next phase.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={24} />
              </div>
              <h3>Role-Based Portals</h3>
              <p>
                Dedicated Student and Recruiter dashboards with clear sidebars, metrics, and
                workflows tailored to each role.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <ShieldCheck size={24} />
              </div>
              <h3>Auth Ready for JWT</h3>
              <p>
                Complete validation for login and registration forms prepared for bcrypt hashing
                and JWT middleware integration.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Target size={24} />
              </div>
              <h3>Shared React Context</h3>
              <p>
                Instant updates across jobs, saved roles, and application statuses powered by
                React Context and localStorage demo persistence.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Eye size={24} />
              </div>
              <h3>Clean Express Scaffold</h3>
              <p>
                Structured backend folder containing Mongoose models, routes, controllers, and
                middleware ready for Parts 6–10.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/jobs" className="btn btn-primary btn-lg">
              Browse Open Jobs
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
