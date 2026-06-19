import React from 'react';
import { LamborghiniSVG } from './LamborghiniSVG';
import { CAR_PARTS } from '../data/carParts';

export function PrizePopup({ newParts, totalUnlocked, onClose }) {
  const complete = totalUnlocked >= CAR_PARTS.length;
  return (
    <div className="prize-overlay">
      <div className="prize-modal">
        <div className="prize-modal__trophy">🏆</div>
        <h2 className="prize-modal__title">
          {newParts.length > 1 ? `${newParts.length} Car Parts Unlocked!` : 'Car Part Unlocked!'}
        </h2>
        <p className="prize-modal__sub">Your Lamborghini Huracán is taking shape!</p>

        {newParts.map(p => (
          <div key={p.id} className="prize-modal__part">
            <div className="prize-modal__part-dot" style={{ background: p.color }} />
            <div>
              <div className="prize-modal__part-name">{p.name}</div>
              <div className="prize-modal__part-desc">{p.desc}</div>
            </div>
          </div>
        ))}

        <div className="prize-modal__progress">
          <div className="prize-modal__progress-fill"
            style={{ width: `${(totalUnlocked / CAR_PARTS.length) * 100}%` }} />
        </div>
        <p className="prize-modal__count">{totalUnlocked} / {CAR_PARTS.length} parts built</p>

        <LamborghiniSVG partsUnlocked={totalUnlocked} />

        {complete && (
          <div className="prize-modal__complete">
            🏎️ LAMBORGHINI COMPLETE! 5.2L V10 — 640hp — 0–100 in 2.9s! 🏁
          </div>
        )}

        <button className="prize-modal__btn" onClick={onClose}>
          {complete ? 'Amazing! 🎉' : "Let's go! 🎉"}
        </button>
      </div>
    </div>
  );
}

export default PrizePopup;
