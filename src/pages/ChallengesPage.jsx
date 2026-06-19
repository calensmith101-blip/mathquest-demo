import React from 'react';
import { getLevelFromXP } from '../data/questions/index';

const AI_RIVALS = [
  { id: 'nova', name: 'Nova', style: 'Fast starter', base: 1180 },
  { id: 'dash', name: 'Dash', style: 'Steady racer', base: 1030 },
  { id: 'pixel', name: 'Pixel', style: 'Late charger', base: 920 },
];

const GOALS = [
  { id: 'firstRace', title: 'First lap', desc: 'Complete any 15-question race.', xp: 100, done: p => (p.quizHistory?.length || 0) >= 1 },
  { id: 'accuracy60', title: 'Clean corners', desc: 'Reach 60% or better in a race.', xp: 150, done: p => (p.quizHistory || []).some(r => r.score >= 60) },
  { id: 'accuracy80', title: 'Turbo thinking', desc: 'Reach 80% or better in a race.', xp: 250, done: p => (p.quizHistory || []).some(r => r.score >= 80) },
  { id: 'perfectRace', title: 'Perfect lap', desc: 'Get 15 out of 15 in one race.', xp: 500, done: p => (p.quizHistory || []).some(r => r.correct === r.total && r.total >= 15) },
  { id: 'fiveRaces', title: 'Race regular', desc: 'Complete 5 races.', xp: 250, done: p => (p.quizHistory?.length || 0) >= 5 },
  { id: 'hundredCorrect', title: 'Century club', desc: 'Answer 100 questions correctly.', xp: 400, done: p => (p.totalCorrect || 0) >= 100 },
];

function getPlayerScore(profile) {
  const history = profile.quizHistory || [];
  const recent = history.slice(0, 5);
  const racePoints = recent.reduce((sum, race) => sum + (race.correct || 0) * 100 + Math.max(0, 180 - (race.timeTaken || 180)), 0);
  return racePoints + (profile.xp || 0);
}

function buildLeaderboard(profile) {
  const playerScore = getPlayerScore(profile);
  const level = getLevelFromXP(profile.xp || 0);
  const aiRows = AI_RIVALS.map((rival, index) => ({
    ...rival,
    score: rival.base + level * 120 + index * 35,
    isPlayer: false,
  }));

  return [
    { id: 'player', name: profile.name || 'You', style: 'Human racer', score: playerScore, isPlayer: true },
    ...aiRows,
  ].sort((a, b) => b.score - a.score).map((row, index) => ({ ...row, place: index + 1 }));
}

export function ChallengesPage({ profile }) {
  const leaderboard = buildLeaderboard(profile);
  const completedGoals = GOALS.filter(goal => goal.done(profile)).length;

  return (
    <div className="challenges-page leaderboard-page">
      <div className="challenges-header">
        <h2 className="challenges-title">Leaderboard</h2>
        <p className="challenges-subtitle">
          Race against AI rivals and collect maths goals as your results improve.
        </p>
      </div>

      <section className="leaderboard-panel">
        <div className="race-panel__header">
          <h3>Season standings</h3>
          <span>{completedGoals}/{GOALS.length} goals</span>
        </div>
        <div className="leaderboard-list">
          {leaderboard.map(row => (
            <div key={row.id} className={`leaderboard-row${row.isPlayer ? ' leaderboard-row--player' : ''}`}>
              <span className="leaderboard-row__place">{row.place}</span>
              <div>
                <strong>{row.name}</strong>
                <span>{row.style}</span>
              </div>
              <strong>{row.score}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="leaderboard-panel">
        <div className="race-panel__header">
          <h3>Race goals</h3>
          <span>Bonus targets</span>
        </div>
        <div className="challenges-list">
          {GOALS.map(goal => {
            const done = goal.done(profile);
            return (
              <div key={goal.id} className={`challenge-card${done ? ' challenge-card--done' : ''}`}>
                <div className="challenge-card__icon">{done ? 'OK' : 'GO'}</div>
                <div className="challenge-card__content">
                  <h3 className="challenge-card__title">{goal.title}</h3>
                  <p className="challenge-card__desc">{goal.desc}</p>
                </div>
                <div className="challenge-card__reward">
                  <span className="challenge-card__xp">+{goal.xp}</span>
                  <span className="challenge-card__xp-label">XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default ChallengesPage;
