import React, { useRef } from 'react';
import { getLevelFromXP } from '../data/questions/index';

export function ProfileSelector({ profiles, activeIndex, onSelect, onEdit }) {
  const holdTimers = useRef({});

  function handlePointerDown(e, idx) {
    holdTimers.current[idx] = setTimeout(() => {
      onEdit(idx);
    }, 600); // 600ms long-press
  }

  function handlePointerUp(e, idx) {
    clearTimeout(holdTimers.current[idx]);
  }

  function handlePointerLeave(e, idx) {
    clearTimeout(holdTimers.current[idx]);
  }

  function handleClick(idx) {
    // Short tap = select
    onSelect(idx);
  }

  return (
    <div className="profile-selector">
      <p className="profile-selector__hint">
        Tap to select • Hold to edit
      </p>
      <div className="profile-selector__grid">
        {profiles.map((profile, idx) => {
          const isActive = idx === activeIndex;
          const level = getLevelFromXP(profile.xp || 0);
          return (
            <button
              key={idx}
              className={`profile-card${isActive ? ' profile-card--active' : ''}${profile.isEmpty ? ' profile-card--empty' : ''}`}
              onClick={() => handleClick(idx)}
              onPointerDown={(e) => handlePointerDown(e, idx)}
              onPointerUp={(e) => handlePointerUp(e, idx)}
              onPointerLeave={(e) => handlePointerLeave(e, idx)}
              aria-label={`${profile.isEmpty ? 'Empty profile slot' : profile.name}, level ${level}${isActive ? ', selected' : ''}`}
            >
              <div className="profile-card__avatar">
                {profile.avatarType === 'image' && profile.avatarImage ? (
                  <img
                    src={profile.avatarImage}
                    alt={profile.name}
                    className="profile-card__avatar-img"
                  />
                ) : (
                  <span className="profile-card__avatar-emoji">
                    {profile.isEmpty ? '➕' : profile.avatar}
                  </span>
                )}
                {isActive && (
                  <span className="profile-card__active-dot" aria-hidden="true" />
                )}
              </div>
              {!profile.isEmpty && (
                <>
                  <span className="profile-card__name">{profile.name}</span>
                  <span className="profile-card__level">Lv {level}</span>
                  <div className="profile-card__xp-bar">
                    <div
                      className="profile-card__xp-fill"
                      style={{
                        width: `${Math.min(100, ((profile.xp % 2500) / 2500) * 100)}%`
                      }}
                    />
                  </div>
                </>
              )}
              {profile.isEmpty && (
                <span className="profile-card__name profile-card__name--empty">
                  Empty
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ProfileSelector;
