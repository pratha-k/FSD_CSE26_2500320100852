import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CalendarClock, ArrowRight, CheckCircle2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function InternshipSection({
  internships = [],
  onApply,
  onView,
  hasApplied,
}) {
  return (
    <section id="internships" className="section section-soft">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Kickstart Your Career</span>
            <h2 className="section-title">Explore Internship Opportunities</h2>
            <p className="section-subtitle">
              Gain real-world industry experience with paid internships and mentorship-driven
              teams.
            </p>
          </div>
          <Link to="/internships" className="btn btn-primary">
            View All Internships
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="internship-grid">
          {internships.slice(0, 3).map((internship) => {
            const applied = hasApplied?.(internship.id) || false;
            return (
              <article key={internship.id} className="internship-card">
                <div className="internship-card-top">
                  <div>
                    <h3>{internship.title}</h3>
                    <p className="internship-company">{internship.company}</p>
                  </div>
                  <StatusBadge status="Internship" />
                </div>

                <div className="internship-details">
                  <div className="internship-detail-item">
                    <MapPin size={15} />
                    <span>{internship.location}</span>
                  </div>
                  <div className="internship-detail-item">
                    <CalendarClock size={15} />
                    <span>{internship.duration || '3 - 6 Months'}</span>
                  </div>
                </div>

                <div className="internship-footer">
                  <div>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.74rem',
                        color: 'var(--text-muted)',
                        fontWeight: 600,
                      }}
                    >
                      Stipend
                    </span>
                    <span className="internship-stipend">{internship.salary}</span>
                  </div>

                  <div style={{ display: 'flex', gap: 8 }}>
                    {onView && (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => onView(internship)}
                      >
                        Details
                      </button>
                    )}
                    <button
                      type="button"
                      className={`btn ${applied ? 'btn-success' : 'btn-primary'} btn-sm`}
                      onClick={() => onApply(internship)}
                      disabled={applied}
                    >
                      {applied ? (
                        <>
                          <CheckCircle2 size={15} />
                          Applied
                        </>
                      ) : (
                        'Apply Now'
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
