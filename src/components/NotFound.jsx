import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 160, paddingBottom: 120, textAlign: 'center' }}>
      <div className="container">
        <h1>Page not found</h1>
        <p style={{ margin: '16px 0 32px' }}>The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="hero-btn hero-btn-primary">Back to home</Link>
      </div>
    </section>
  );
}
