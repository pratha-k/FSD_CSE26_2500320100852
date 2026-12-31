import React from 'react';
import { UserPlus, Search, Send } from 'lucide-react';

const STEPS = [
  {
    number: '1',
    icon: UserPlus,
    title: 'Create Your Account',
    description:
      'Register as a student in under a minute, add your college details, and upload your resume.',
  },
  {
    number: '2',
    icon: Search,
    title: 'Find Your Dream Job',
    description:
      'Search verified jobs and paid internships filtered by role, skills, and preferred location.',
  },
  {
    number: '3',
    icon: Send,
    title: 'Apply and Track Your Application',
    description:
      'Submit applications in a few clicks and monitor shortlisted or pending updates in real time.',
  },
];

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header centered">
          <span className="section-eyebrow">Simple 3-Step Process</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Go from creating your profile to landing interviews in three straightforward steps.
          </p>
        </div>

        <div className="steps-grid">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="step-card">
                <div className="step-icon-wrap">
                  <Icon size={28} />
                  <span className="step-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
