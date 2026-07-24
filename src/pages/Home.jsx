import { Link } from 'react-router-dom';
import { services } from '../data/services';
import './Home.css';

export default function Home() {
  const popular = services.filter(s => s.popular);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <span className="hero-badge">Premium Studio</span>
          <h1>Where Art<br />Meets Hair</h1>
          <p>Expert styling in a space crafted for your best look.</p>
          <Link to="/booking" className="btn-primary">Book Your Visit</Link>
        </div>
      </section>

      <section className="home-section">
        <div className="section-title">
          <h2>Popular Services</h2>
          <Link to="/services">See all</Link>
        </div>
        <div className="service-strip">
          {popular.map(s => (
            <div key={s.id} className="service-chip">
              <span className="service-chip-name">{s.name}</span>
              <span className="service-chip-price">$${s.price}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2 className="home-section-title">The Studio Experience</h2>
        <div className="features-grid">
          <Link to="/style-advisor" className="feature-card">
            <span className="feature-icon">✨</span>
            <span className="feature-title">Style Advisor</span>
            <span className="feature-desc">Find your perfect look</span>
          </Link>
          <Link to="/loyalty" className="feature-card">
            <span className="feature-icon">♡</span>
            <span className="feature-title">Loyalty Card</span>
            <span className="feature-desc">Earn rewards on every visit</span>
          </Link>
          <Link to="/wait-estimate" className="feature-card">
            <span className="feature-icon">⏱</span>
            <span className="feature-title">Wait Estimate</span>
            <span className="feature-desc">Know before you go</span>
          </Link>
          <div className="feature-card">
            <span className="feature-icon">☆</span>
            <span className="feature-title">Gift Cards</span>
            <span className="feature-desc">Coming soon</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="review-card">
          <div className="review-stars">★★★★★</div>
          <p className="review-text">"Best salon experience I've ever had. Maya understood exactly what I wanted."</p>
          <span className="review-author">— Sarah K.</span>
        </div>
      </section>
    </div>
  );
}
