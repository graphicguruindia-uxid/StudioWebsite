import { useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../data/services';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'hair', label: 'Hair' },
  { id: 'color', label: 'Color' },
  { id: 'treatment', label: 'Treatment' },
  { id: 'consult', label: 'Consult' },
];

export default function Services() {
  const [active, setActive] = useState('all');

  const filtered = active === 'all'
    ? services
    : services.filter(s => s.category === active);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Our Services</h1>
        <p>Premium care for every hair type</p>
      </div>

      <div className="services-categories">
        {categories.map(c => (
          <button
            key={c.id}
            className={'service-cat' + (active === c.id ? ' active' : '')}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="services-list">
        {filtered.map(s => (
          <Link to={'/booking?service=' + s.id} key={s.id} className="service-item">
            <div className="service-item-body">
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <div className="service-item-meta">
                <span className="tag">{s.duration} min</span>
                {s.popular && <span className="tag" style={{background: 'rgba(212, 168, 75, 0.12)', color: 'var(--color-gold)'}}>Popular</span>}
              </div>
            </div>
            <div className="service-item-price">${s.price}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
