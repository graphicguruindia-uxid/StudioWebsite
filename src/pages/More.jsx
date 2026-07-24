import { Link } from 'react-router-dom';

export default function More() {
  const items = [
    { path: '/style-advisor', icon: '✨', label: 'Style Advisor', desc: 'Find your perfect look' },
    { path: '/wait-estimate', icon: '⏱', label: 'Wait Estimate', desc: 'Live wait times' },
    { path: '/loyalty', icon: '♡', label: 'Loyalty Card', desc: 'Earn rewards' },
    { icon: '☆', label: 'Gift Cards', desc: 'Coming soon', soon: true },
    { icon: '⚙', label: 'Settings', desc: 'Preferences & notifications' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>More</h1>
        <p>Everything else</p>
      </div>
      <div className="more-list">
        {items.map(item => (
          item.path ? (
            <Link key={item.label} to={item.path} className="more-item">
              <span className="more-item-icon">{item.icon}</span>
              <div>
                <span className="more-item-label">{item.label}</span>
                <span className="more-item-desc">{item.desc}</span>
              </div>
              <span className="more-item-arrow">{'→'}</span>
            </Link>
          ) : (
            <div key={item.label} className="more-item" style={{opacity: item.soon ? 0.5 : 1}}>
              <span className="more-item-icon">{item.icon}</span>
              <div>
                <span className="more-item-label">{item.label}</span>
                <span className="more-item-desc">{item.desc}</span>
              </div>
              {item.soon && <span className="tag">Soon</span>}
            </div>
          )
        ))}
      </div>
    </div>
  );
}
