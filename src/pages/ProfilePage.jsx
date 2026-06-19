import React, { useState } from 'react';
import { ProfileSelector } from '../components/ProfileSelector';
import { ProfileEditor } from '../components/ProfileEditor';
import { getLevelFromXP, getDifficultyFromLevel, CATEGORIES } from '../data/questions/index';
import { updateProfile, resetProfileProgress } from '../services/profileStorage';

export function ProfilePage({ profiles, activeIndex, onProfileChange, onActiveChange }) {
  const [editingIndex, setEditingIndex] = useState(null);

  const active = profiles[activeIndex];
  const level = getLevelFromXP(active.xp || 0);
  const difficulty = getDifficultyFromLevel(level);

  function handleSave(idx, updates) {
    const updatedProfiles = updateProfile(idx, updates);
    onProfileChange(updatedProfiles);
  }

  function handleReset(idx) {
    const updatedProfiles = resetProfileProgress(idx);
    onProfileChange(updatedProfiles);
  }

  function handleSelect(idx) {
    onActiveChange(idx);
  }

  return (
    <div className="profile-page">
      <h2 className="profile-page__title">Profiles</h2>

      <ProfileSelector
        profiles={profiles}
        activeIndex={activeIndex}
        onSelect={handleSelect}
        onEdit={setEditingIndex}
      />

      {/* Active profile detail */}
      {!active.isEmpty && (
        <div className="profile-detail">
          <div className="profile-detail__header">
            <div className="profile-detail__avatar">
              {active.avatarType === 'image' && active.avatarImage
                ? <img src={active.avatarImage} alt={active.name} />
                : <span>{active.avatar}</span>
              }
            </div>
            <div>
              <h3 className="profile-detail__name">{active.name}</h3>
              <p className="profile-detail__level">
                Level {level} · {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </p>
            </div>
            <button
              className="profile-detail__edit-btn"
              onClick={() => setEditingIndex(activeIndex)}
            >
              ✏️ Edit
            </button>
          </div>

          {/* XP progress */}
          <div className="profile-detail__xp">
            <div className="profile-detail__xp-row">
              <span>{active.xp || 0} XP</span>
              <span>Next level: {level * 500} XP</span>
            </div>
            <div className="profile-detail__xp-bar">
              <div
                className="profile-detail__xp-fill"
                style={{ width: `${Math.min(100, ((active.xp % 500) / 500) * 100)}%` }}
              />
            </div>
          </div>

          {/* Category progress */}
          <div className="profile-detail__cats">
            <h4 className="profile-detail__cats-title">Progress by Category</h4>
            {CATEGORIES.filter(c => c.id !== 'mixed').map(cat => {
              const prog = active.categoryProgress?.[cat.id];
              const pct = prog?.attempts
                ? Math.round((prog.correct / prog.attempts) * 100)
                : 0;
              return (
                <div key={cat.id} className="profile-detail__cat-row">
                  <span className="profile-detail__cat-name">
                    {cat.emoji} {cat.label}
                  </span>
                  <div className="profile-detail__cat-bar">
                    <div
                      className="profile-detail__cat-fill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cat.color
                      }}
                    />
                  </div>
                  <span className="profile-detail__cat-pct">{pct}%</span>
                </div>
              );
            })}
          </div>

          {/* Quiz history */}
          {active.quizHistory?.length > 0 && (
            <div className="profile-detail__history">
              <h4 className="profile-detail__history-title">Recent Quizzes</h4>
              {active.quizHistory.map((entry, idx) => (
                <div key={entry.id || idx} className="profile-detail__history-row">
                  <span className="profile-detail__history-cat">{entry.category}</span>
                  <span className="profile-detail__history-score">{entry.correct}/{entry.total}</span>
                  <span className="profile-detail__history-xp">+{entry.xpEarned} XP</span>
                  <span className="profile-detail__history-date">
                    {new Date(entry.date).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Editor modal */}
      {editingIndex !== null && (
        <ProfileEditor
          profile={profiles[editingIndex]}
          profileIndex={editingIndex}
          onSave={handleSave}
          onClose={() => setEditingIndex(null)}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default ProfilePage;
