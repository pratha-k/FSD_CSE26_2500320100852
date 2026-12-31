import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Building2 } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="section" style={{ paddingTop: 24 }}>
      <div className="container">
        <div className="cta-banner">
          <div>
            <h2>Ready to Start Your Career Journey?</h2>
            <p>
              Join CareerConnect and discover opportunities that match your skills and goals.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/register/student" className="btn cta-btn-white btn-lg">
              <GraduationCap size={18} />
              Join as Student
            </Link>
            <Link to="/register/recruiter" className="btn cta-btn-outline btn-lg">
              <Building2 size={18} />
              Join as Recruiter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
