import React from 'react';
import { getLevelFromXP } from '../data/questions/index';
import { getYearLevel } from '../data/curriculumMaths';

const RACER_THEMES = [
  { id: 'spark', name: 'Spark Sprint', color: '#facc15', unlockAt: 0 },
  { id: 'wave', name: 'Wave Runner', color: '#38bdf8', unlockAt: 25 },
  { id: 'nova', name: 'Nova Drift', color: '#a855f7', unlockAt: 60 },
  { id: 'flare', name: 'Flare GT', color: '#fb7185', unlockAt: 110 },
  { id: 'matrix', name: 'Matrix Bolt', color: '#34d399', unlockAt: 175 },
  { id: 'comet', name: 'Comet XR', color: '#f97316', unlockAt: 250 },
];

function getAccuracy(profile) {
  const history = profile.quizHistory || [];
  const totals = history.reduce((acc, race) => ({
    correct: acc.correct + (race.correct || 0),
    total: acc.total + (race.total || 0),
  }), { correct: 0, total: 0 });
  return totals.total ? Math.round((totals.correct / totals.total) * 100) : 0;
}

function getBestRace(profile) {
  return [...(profile.quizHistory || [])].sort((a, b) => {
    if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
    return (a.timeTaken || 9999) - (b.timeTaken || 9999);
  })[0];
}

export function GaragePage({ profile }) {
  const level = getLevelFromXP(profile.xp || 0);
  const yearLevel = getYearLevel(profile.schoolYear);
  const races = profile.quizHistory || [];
  const totalCorrect = profile.totalCorrect || 0;
  const accuracy = getAccuracy(profile);
  const bestRace = getBestRace(profile);
  const currentTheme = [...RACER_THEMES].reverse().find(theme => totalCorrect >= theme.unlockAt) || RACER_THEMES[0];
  const nextTheme = RACER_THEMES.find(theme => totalCorrect < theme.unlockAt);

  return (
    <div className="garage-page race-hq">
      <section className="race-hq__hero" style={{ '--racer-color': currentTheme.color }}>
        <div>
          <p className="race-hq__eyebrow">Race HQ</p>
          <h2 className="garage-page__title">{currentTheme.name}</h2>
          <p className="garage-page__sub">
            Track race form, choose a car theme, and keep the maths matched to {yearLevel.label}.
          </p>
        </div>
        <div className="race-hq__car" aria-hidden="true">
          <span>YOU</span>
        </div>
      </section>

      <div className="garage-stats garage-stats--flashy">
        <div className="garage-stat">
          <span className="garage-stat__value">{races.length}</span>
          <span className="garage-stat__label">Races</span>
        </div>
        <div className="garage-stat">
          <span className="garage-stat__value">{accuracy}%</span>
          <span className="garage-stat__label">Accuracy</span>
        </div>
        <div className="garage-stat">
          <span className="garage-stat__value">{totalCorrect}</span>
          <span className="garage-stat__label">Correct</span>
        </div>
        <div className="garage-stat">
          <span className="garage-stat__value">Lv {level}</span>
          <span className="garage-stat__label">{yearLevel.label}</span>
        </div>
      </div>

      <section className="race-panel">
        <div className="race-panel__header">
          <h3>Best race</h3>
          <span>{bestRace ? `${bestRace.score}%` : 'No race yet'}</span>
        </div>
        {bestRace ? (
          <div className="race-best">
            <strong>{bestRace.correct}/{bestRace.total}</strong>
            <span>{bestRace.category} - {bestRace.timeTaken}s - +{bestRace.xpEarned} XP</span>
          </div>
        ) : (
          <p className="race-empty">Start a 15-question race to set your first HQ record.</p>
        )}
      </section>

      <section className="race-panel">
        <div className="race-panel__header">
          <h3>Car themes</h3>
          <span>{nextTheme ? `${nextTheme.unlockAt - totalCorrect} correct to next` : 'All unlocked'}</span>
        </div>
        <div className="racer-theme-grid">
          {RACER_THEMES.map(theme => {
            const unlocked = totalCorrect >= theme.unlockAt;
            return (
              <div
                key={theme.id}
                className={`racer-theme${unlocked ? ' racer-theme--unlocked' : ' racer-theme--locked'}`}
                style={{ '--racer-color': theme.color }}
              >
                <div className="racer-theme__car">CAR</div>
                <strong>{theme.name}</strong>
                <span>{unlocked ? 'Ready' : `${theme.unlockAt} correct`}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="race-panel">
        <div className="race-panel__header">
          <h3>Recent race log</h3>
          <span>{races.length} saved</span>
        </div>
        {races.length === 0 ? (
          <p className="race-empty">Race results will appear here after each quiz.</p>
        ) : (
          <div className="race-log">
            {races.slice(0, 8).map(race => (
              <div className="race-log__row" key={race.id}>
                <div>
                  <strong>{race.category}</strong>
                  <span>{new Date(race.date).toLocaleDateString()}</span>
                </div>
                <div>
                  <strong>{race.correct}/{race.total}</strong>
                  <span>{race.score}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default GaragePage;
