import React from 'react';
import { Search, ShieldCheck, Zap, TrendingUp } from 'lucide-react';

const BENEFITS = [
  {
    icon: Search,
    title: 'Easy Job Search',
    description: 'Find suitable jobs and internships easily with fast title and location filters.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Opportunities',
    description: 'Explore genuine career opportunities posted by trusted companies and recruiters.',
  },
  {
    icon: Zap,
    title: 'Simple Application Process',
    description: 'Apply for jobs with a few clicks using your saved profile and resume.',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Connect with opportunities that help develop your skills and long-term career.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="section-header centered">
          <span className="section-eyebrow">Our Advantage</span>
          <h2 className="section-title">Why Choose CareerConnect?</h2>
          <p className="section-subtitle">
            Everything students and fresh graduates need to move confidently from campus to
            career.
          </p>
        </div>

        <div className="features-grid">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="feature-card">
                <div className="feature-icon">
                  <Icon size={24} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
