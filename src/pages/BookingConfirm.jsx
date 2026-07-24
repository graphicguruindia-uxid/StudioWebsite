import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { services } from '../data/services';

export default function BookingConfirm() {
  const location = useLocation();
  const { service, stylist, date, time } = location.state || {};

  const [confirmed, setConfirmed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const formatDate = date
    ? new Date(new Date().getFullYear(), new Date().getMonth(), date)
        .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    : '';

  return (
    <div className="confirm-page">
      {showConfetti && (
        <div className="confetti-overlay">
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: Math.random() * 100 + '%',
                animationDelay: Math.random() * 2 + 's',
                animationDuration: (Math.random() * 2 + 1.5) + 's',
                backgroundColor: ['#C4956A', '#D4A84B', '#F5EDE8', '#7BB87B', '#D4A87C'][i % 5],
                width: (Math.random() * 6 + 4) + 'px',
                height: (Math.random() * 6 + 4) + 'px',
              }}
            />
          ))}
        </div>
      )}

      <div className="confirm-card">
        <div className="confirm-icon">{confirmed ? '✅' : '⏳'}</div>
        <h1>{confirmed ? "You're Booked!" : 'Review & Confirm'}</h1>
        <p className="confirm-subtitle">
          {confirmed
            ? "We can't wait to see you at the studio."
            : 'Please review your appointment details below.'}
        </p>

        <div className="confirm-details">
          {service && (
            <div className="confirm-detail">
              <span className="confirm-detail-label">Service</span>
              <span className="confirm-detail-value">{service.name}</span>
              <span className="confirm-detail-price">${service.price}</span>
            </div>
          )}
          {stylist && (
            <div className="confirm-detail">
              <span className="confirm-detail-label">Stylist</span>
              <span className="confirm-detail-value">{stylist.name}</span>
            </div>
          )}
          <div className="confirm-detail">
            <span className="confirm-detail-label">Date</span>
            <span className="confirm-detail-value">{formatDate}</span>
          </div>
          <div className="confirm-detail">
            <span className="confirm-detail-label">Time</span>
            <span className="confirm-detail-value">{time}</span>
          </div>
          {service && (
            <div className="confirm-detail">
              <span className="confirm-detail-label">Duration</span>
              <span className="confirm-detail-value">{service.duration} min</span>
            </div>
          )}
        </div>

        {!confirmed ? (
          <button className="btn-primary" onClick={handleConfirm}>
            Confirm Appointment
          </button>
        ) : (
          <Link to="/" className="btn-outline" style={{marginTop: '1rem'}}>
            Back to Home
          </Link>
        )}
      </div>
    </div>
  );
}
