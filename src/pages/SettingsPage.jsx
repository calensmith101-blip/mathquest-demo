import React, { useState } from 'react';
import { getGarageProgress } from '../data/carParts';

function formatTime(seconds = 0) {
  const s = Math.max(0, Math.round(seconds || 0));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}m ${secs}s`;
}

function getPlayerStats(profile) {
  const history = profile?.quizHistory || [];
  const played = history.length;
  const won = history.filter(q => (q.correct || 0) >= Math.ceil((q.total || 10) * 0.7)).length;
  const lost = played - won;
  const totalCorrect = history.reduce((sum, q) => sum + (q.correct || 0), 0);
  const totalQuestions = history.reduce((sum, q) => sum + (q.total || 0), 0);
  const avgPercent = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const avgCorrect = played ? (totalCorrect / played).toFixed(1) : '0.0';
  const totalTime = history.reduce((sum, q) => sum + (q.timeTaken || 0), 0);
  const avgTime = played ? Math.round(totalTime / played) : 0;
  const best = history.reduce((max, q) => Math.max(max, q.score || 0), 0);
  const garage = getGarageProgress(profile?.totalCorrect || 0);

  return { played, won, lost, totalCorrect, totalQuestions, avgPercent, avgCorrect, totalTime, avgTime, best, garage };
}

export function SettingsPage({ profile, onClearAll }) {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const stats = getPlayerStats(profile);

  function handleClearAll() {
    onClearAll();
    setShowClearConfirm(false);
  }

  return (
    <div className="settings-page">
      <h2 className="settings-title">⚙️ Settings</h2>

      <div className="settings-section settings-section--stats">
        <h3 className="settings-section-title">📊 Player Tally</h3>
        <div className="settings-tally-grid">
          <div className="settings-tally-card"><strong>{stats.played}</strong><span>Quizzes Played</span></div>
          <div className="settings-tally-card settings-tally-card--win"><strong>{stats.won}</strong><span>Won</span></div>
          <div className="settings-tally-card settings-tally-card--lost"><strong>{stats.lost}</strong><span>Lost</span></div>
          <div className="settings-tally-card"><strong>{stats.avgPercent}%</strong><span>Average Score</span></div>
          <div className="settings-tally-card"><strong>{stats.avgCorrect}/10</strong><span>Average Correct</span></div>
          <div className="settings-tally-card"><strong>{formatTime(stats.avgTime)}</strong><span>Average Time</span></div>
          <div className="settings-tally-card"><strong>{stats.best}</strong><span>Best Score</span></div>
          <div className="settings-tally-card"><strong>{stats.garage.completedCars}</strong><span>Cars Collected</span></div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-section-title">About MathQuest</h3>
        <div className="settings-info-card">
          <p><strong>Version:</strong> 2.1 fun garage update</p>
          <p><strong>Questions:</strong> 300+ across maths, money, trade and electrical</p>
          <p><strong>Profiles:</strong> 4 demo slots, reset on refresh</p>
          <p><strong>XP per level:</strong> 2,500</p>
          <p><strong>Garage:</strong> Build a part every 5 correct answers and collect cars forever.</p>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-section-title">Level & Difficulty</h3>
        <div className="settings-info-card">
          <p>Difficulty unlocks by level:</p>
          <ul className="settings-levels">
            <li>🟢 <strong>Easy</strong> — early levels</li>
            <li>🟡 <strong>Medium</strong> — as XP grows</li>
            <li>🟠 <strong>Hard</strong> — stronger players</li>
            <li>🔴 <strong>Adult</strong> — advanced maths</li>
            <li>⚫ <strong>Trade</strong> — practical job maths</li>
          </ul>
          <p className="settings-note">Every 2,500 XP earns you 1 level.</p>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-section-title">Data</h3>
        <p className="settings-note">
          Demo mode is session-only. Progress and profile edits are not saved.
        </p>
        {!showClearConfirm ? (
          <button
            className="settings-danger-btn"
            onClick={() => setShowClearConfirm(true)}
          >
            🗑️ Reset All Profiles
          </button>
        ) : (
          <div className="settings-confirm">
            <p>⚠️ This will delete ALL profiles and progress. Are you absolutely sure?</p>
            <div className="settings-confirm-btns">
              <button className="settings-confirm-yes" onClick={handleClearAll}>
                Yes, delete everything
              </button>
              <button className="settings-confirm-no" onClick={() => setShowClearConfirm(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SettingsPage;
