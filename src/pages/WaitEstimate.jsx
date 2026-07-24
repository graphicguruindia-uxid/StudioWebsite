import { useState } from 'react';
import { waitTimes } from '../data/services';

export default function WaitEstimate() {
  const today = new Date().getDay();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const currentDay = dayNames[today];
  const [selectedDay, setSelectedDay] = useState(currentDay);

  const data = waitTimes.find(w => w.day === selectedDay) || waitTimes[0];
  const now = new Date().getHours();
  const currentPeriod = now < 12 ? 'morning' : now < 17 ? 'afternoon' : 'evening';

  const getBarWidth = (minutes) => {
    const max = Math.max(...waitTimes.map(w => Math.max(w.morning, w.afternoon, w.evening)));
    return (minutes / max) * 100;
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Wait Estimate</h1>
        <p>Know before you go</p>
      </div>

      <div className="wait-current glass">
        <div className="wait-current-time">
          <span className="wait-current-label">Current Wait</span>
          <span className="wait-current-value">
            ~{data[currentPeriod]} min
          </span>
        </div>
        {data[currentPeriod] > 20 && (
          <p className="wait-current-tip">Peak time! Book ahead to skip the wait.</p>
        )}
        {data[currentPeriod] <= 10 && (
          <p className="wait-current-tip" style={{color: 'var(--color-success)'}}>Great time to walk in!</p>
        )}
      </div>

      <div className="wait-days">
        {waitTimes.map(w => (
          <button
            key={w.day}
            className={'wait-day-btn' + (w.day === selectedDay ? ' active' : '') + (w.day === currentDay ? ' today' : '')}
            onClick={() => setSelectedDay(w.day)}
          >
            <span className="wait-day-label">{w.day}</span>
            {w.day === currentDay && <span className="wait-day-badge">Today</span>}
          </button>
        ))}
      </div>

      <div className="wait-chart">
        <h3>{selectedDay}'s Wait Times</h3>
        {[
          { label: 'Morning', key: 'morning', icon: '☀', time: '9a - 12p' },
          { label: 'Afternoon', key: 'afternoon', icon: '☁', time: '12p - 5p' },
          { label: 'Evening', key: 'evening', icon: '☂', time: '5p - 7p' },
        ].map(period => (
          <div
            key={period.key}
            className={'wait-bar-row' + (period.key === currentPeriod ? ' current' : '')}
          >
            <div className="wait-bar-info">
              <span className="wait-bar-icon">{period.icon}</span>
              <div>
                <span className="wait-bar-label">{period.label}</span>
                <span className="wait-bar-time">{period.time}</span>
              </div>
              <span className="wait-bar-minutes">{data[period.key]} min</span>
            </div>
            <div className="wait-bar-track">
              <div
                className="wait-bar-fill"
                style={{
                  width: getBarWidth(data[period.key]) + '%',
                  background: period.key === currentPeriod
                    ? 'linear-gradient(90deg, var(--color-accent), var(--color-accent-light))'
                    : 'var(--color-surface-light)',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="wait-note">
        <p>Wait times are estimates based on historical data and may vary.</p>
      </div>
    </div>
  );
}
