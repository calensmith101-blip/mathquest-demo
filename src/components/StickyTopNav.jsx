import React from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', badge: 'HQ' },
  { id: 'mathsworld', label: 'Maths World', badge: 'MAP' },
  { id: 'quizzes', label: 'Race', badge: 'GO' },
  { id: 'challenges', label: 'Leaderboard', badge: 'TOP' },
  { id: 'garage', label: 'Race HQ', badge: 'CAR' },
  { id: 'profile', label: 'Profile', badge: 'ID' },
  { id: 'settings', label: 'Settings', badge: 'SET' },
];

export function StickyTopNav({ activePage, onNavigate }) {
  return (
    <nav className="sticky-nav" role="navigation" aria-label="Main navigation">
      <div className="sticky-nav__inner">
        {NAV_ITEMS.map(item => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              className={`sticky-tab${isActive ? ' sticky-tab--active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
            >
              <span className="sticky-tab__emoji" aria-hidden="true">{item.badge}</span>
              <span className="sticky-tab__label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default StickyTopNav;
