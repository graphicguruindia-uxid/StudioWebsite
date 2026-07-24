import { useState } from 'react';
import { loyaltyTiers } from '../data/services';

export default function LoyaltyCard() {
  const [stamps, setStamps] = useState(3);
  const totalSlots = 15;
  const filled = Math.min(stamps, totalSlots);

  const currentTier = [...loyaltyTiers].reverse().find(t => stamps >= t.stamps) || loyaltyTiers[0];
  const nextTier = [...loyaltyTiers].reverse().find(t => t.stamps > stamps);

  const handleAddStamp = () => {
    if (stamps < totalSlots) setStamps(s => s + 1);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Loyalty Card</h1>
        <p>Earn stamps with every visit</p>
      </div>

      <div className="loyalty-card">
        <div className="loyalty-card-header">
          <div>
            <h2>{currentTier.name}</h2>
            <p>{currentTier.benefit}</p>
          </div>
          <div className="loyalty-card-logo">{'♡'}</div>
        </div>
        <div className="loyalty-stamps">
          {Array.from({ length: totalSlots }).map((_, i) => (
            <div
              key={i}
              className={'loyalty-stamp' + (i < filled ? ' filled' : '')}
              style={{
                borderColor: i < filled ? currentTier.color : undefined,
                boxShadow: i < filled ? '0 0 12px ' + currentTier.color + '44' : undefined,
              }}
            >
              {i < filled ? '✦' : ''}
            </div>
          ))}
        </div>
        <div className="loyalty-progress">
          <div className="loyalty-progress-bar">
            <div className="loyalty-progress-fill" style={{width: (filled / totalSlots * 100) + '%'}} />
          </div>
          <span className="loyalty-progress-text">{filled}/{totalSlots}</span>
        </div>
      </div>

      {nextTier && (
        <div className="loyalty-next">
          <p>{nextTier.stamps - stamps} more visits to unlock <strong>{nextTier.name}</strong></p>
          <p className="loyalty-next-benefit">{nextTier.benefit}</p>
        </div>
      )}

      <div className="loyalty-tiers">
        <h3>All Tiers</h3>
        {loyaltyTiers.map(t => (
          <div key={t.stamps} className={'loyalty-tier' + (t.stamps <= stamps ? ' unlocked' : '')}>
            <div className="loyalty-tier-dot" style={{background: t.color}} />
            <div>
              <span className="loyalty-tier-name">{t.name}</span>
              <span className="loyalty-tier-benefit">{t.benefit}</span>
            </div>
            {t.stamps <= stamps && <span className="loyalty-tier-check">{'✓'}</span>}
          </div>
        ))}
      </div>

      <button className="btn-outline" onClick={handleAddStamp} style={{marginTop: '1rem'}}>
        + Add Test Stamp
      </button>
    </div>
  );
}
