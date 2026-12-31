import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state" style={{ maxWidth: 560, margin: '40px auto' }}>
          <Compass size={50} color="var(--secondary)" />
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginTop: 12 }}>404</h1>
          <h3>Page Not Found</h3>
          <p>The page you are looking for doesn&apos;t exist or has been moved.</p>
          <Link to="/" className="btn btn-primary">
            <Home size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
