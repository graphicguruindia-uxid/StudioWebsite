import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { services, stylists, timeSlots } from '../data/services';

export default function Booking() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preselect = params.get('service');

  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    if (preselect) {
      const found = services.find(s => s.id === preselect);
      if (found) {
        setSelectedService(found);
        setStep(1);
      }
    }
  }, [preselect]);

  const today = new Date();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });

  const dates = [];
  for (let i = 0; i < firstDay; i++) dates.push(null);
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month, i);
    dates.push(d <= today && d.toDateString() !== today.toDateString() ? null : i);
  }

  const handleBook = () => {
    if (selectedService && selectedDate && selectedTime) {
      navigate('/booking/confirm', {
        state: {
          service: selectedService,
          stylist: selectedStylist,
          date: selectedDate,
          time: selectedTime,
        },
      });
    }
  };

  const steps = ['Service', 'Stylist', 'Date', 'Time'];

  return (
    <div className="booking-page">
      <div className="booking-header">
        <button className="booking-back" onClick={() => step > 0 ? setStep(s => s - 1) : navigate(-1)}>
          {'←'}
        </button>
        <h1>Book Appointment</h1>
      </div>

      <div className="booking-progress">
        {steps.map((s, i) => (
          <div key={s} className={'progress-step' + (i <= step ? ' done' : '') + (i === step ? ' current' : '')}>
            <span className="progress-dot" />
            <span className="progress-label">{s}</span>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="booking-step fade-in">
          <h2>Choose a Service</h2>
          <div className="booking-services">
            {services.map(s => (
              <button
                key={s.id}
                className={'service-option' + (selectedService?.id === s.id ? ' selected' : '')}
                onClick={() => { setSelectedService(s); setStep(1); }}
              >
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.duration} min</p>
                </div>
                <span className="service-option-price">${s.price}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="booking-step fade-in">
          <h2>Choose a Stylist</h2>
          <p className="booking-subtitle">Optional — we'll assign the best available</p>
          <div className="booking-stylists">
            <button
              className={'stylist-option' + (!selectedStylist ? ' selected' : '')}
              onClick={() => { setSelectedStylist(null); setStep(2); }}
            >
              <div className="stylist-avatar">☀</div>
              <div>
                <h3>Any Stylist</h3>
                <p>Best available</p>
              </div>
            </button>
            {stylists.map(st => (
              <button
                key={st.id}
                className={'stylist-option' + (selectedStylist?.id === st.id ? ' selected' : '')}
                onClick={() => { setSelectedStylist(st); setStep(2); }}
              >
                <div className="stylist-avatar">{st.image}</div>
                <div style={{flex: 1}}>
                  <h3>{st.name}</h3>
                  <p>{st.role}</p>
                </div>
                <div className="stylist-rating">
                  <span>{'★'} {st.rating}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="booking-step fade-in">
          <h2>Pick a Date</h2>
          <div className="calendar-nav">
            <button onClick={() => {
              if (month > today.getMonth() || year > today.getFullYear()) {
                if (month === 0) { setMonth(11); setYear(y => y - 1); }
                else setMonth(m => m - 1);
              }
            }}>{'←'}</button>
            <span>{monthName} {year}</span>
            <button onClick={() => {
              if (month === 11) { setMonth(0); setYear(y => y + 1); }
              else setMonth(m => m + 1);
            }}>{'→'}</button>
          </div>
          <div className="calendar-grid">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
              <span key={d} className="calendar-day-header">{d}</span>
            ))}
            {dates.map((d, i) => (
              <button
                key={i}
                disabled={!d}
                className={'calendar-day' + (d && selectedDate === d ? ' selected' : '')}
                onClick={() => { setSelectedDate(d); setStep(3); }}
              >
                {d || ''}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="booking-step fade-in">
          <h2>Pick a Time</h2>
          <div className="booking-times">
            {timeSlots.map(t => (
              <button
                key={t}
                className={'time-slot' + (selectedTime === t ? ' selected' : '')}
                onClick={() => setSelectedTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div style={{marginTop: '1.5rem'}}>
            <button
              className={'btn-primary' + (!selectedTime ? ' disabled' : '')}
              disabled={!selectedTime}
              onClick={handleBook}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
