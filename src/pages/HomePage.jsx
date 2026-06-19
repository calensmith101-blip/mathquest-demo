import React from 'react';
import { getLevelFromXP, getXPForNextLevel, getDifficultyFromLevel } from '../data/questions/index';
import { getYearLevel } from '../data/curriculumMaths';

export function HomePage({ profile, onNavigate }) {
  const level = getLevelFromXP(profile.xp || 0);
  const xpIntoLevel = (profile.xp || 0) % 2500;
  const xpProgress = (xpIntoLevel / 2500) * 100;
  const recentQuiz = profile.quizHistory?.[0];
  const totalCorrect = profile.totalCorrect || 0;
  const yearLevel = getYearLevel(profile.schoolYear);
  const difficulty = getDifficultyFromLevel(level, profile.schoolYear);

  return (
    <div className="home-page home-page--party">
      <section className="kid-hero">
        <div className="kid-hero__confetti">RACE - LEARN - LEVEL UP</div>
        <div className="kid-hero__avatar">
          {profile.avatarType === 'image' && profile.avatarImage
            ? <img src={profile.avatarImage} alt={profile.name} />
            : <span>{profile.avatar || '*'}</span>}
        </div>
        <div className="kid-hero__text">
          <p className="kid-hero__eyebrow">MathQuest Racing</p>
          <h1>Ready, {profile.name}?</h1>
          <p>Answer 15 school-level maths questions, race three AI drivers, and earn XP for every strong finish.</p>
        </div>
        <button className="kid-hero__play" onClick={() => onNavigate('quizzes')}>Race</button>
      </section>

      <div className="home-xp-card">
        <div className="home-xp-card__top">
          <span>Level {level}</span>
          <strong>{profile.xp || 0} XP</strong>
        </div>
        <div className="home-xp-bar home-xp-bar--big">
          <div className="home-xp-bar__fill" style={{ width: `${xpProgress}%` }} />
        </div>
        <p className="home-xp-label">
          {xpIntoLevel} / {getXPForNextLevel(profile.xp || 0)} XP - {difficulty} - {yearLevel.label}
        </p>
      </div>

      <div className="mission-strip">
        <div className="mission-chip">15 questions</div>
        <div className="mission-chip">3 AI racers</div>
        <div className="mission-chip">Explain buttons</div>
      </div>

      <div className="home-race-card">
        <div>
          <span className="home-race-card__kicker">Next race</span>
          <h2>Mixed Maths Grand Prix</h2>
          <p>Questions are selected from the Australian Curriculum areas available for age {profile.age || 7} and {yearLevel.label}.</p>
        </div>
        <button onClick={() => onNavigate('quizzes')}>Start</button>
      </div>

      <div className="home-actions home-actions--arcade">
        <button className="home-action-btn home-action-btn--primary" onClick={() => onNavigate('quizzes')}>
          <span className="home-action-btn__emoji">GO</span>
          <span className="home-action-btn__label">Start Race</span>
        </button>
        <button className="home-action-btn home-action-btn--orange" onClick={() => onNavigate('challenges')}>
          <span className="home-action-btn__emoji">TOP</span>
          <span className="home-action-btn__label">Leaderboard</span>
        </button>
        <button className="home-action-btn home-action-btn--green" onClick={() => onNavigate('garage')}>
          <span className="home-action-btn__emoji">CAR</span>
          <span className="home-action-btn__label">Race HQ</span>
        </button>
      </div>

      {recentQuiz && (
        <div className="home-recent home-recent--fun">
          <h3 className="home-section-title">Last Race</h3>
          <div className="home-recent-card">
            <div className="home-recent-card__left">
              <span className="home-recent-card__cat">{recentQuiz.category}</span>
              <span className="home-recent-card__date">{new Date(recentQuiz.date).toLocaleDateString()}</span>
            </div>
            <div className="home-recent-card__right">
              <span className="home-recent-card__score">{recentQuiz.correct}/{recentQuiz.total}</span>
              <span className="home-recent-card__xp">+{recentQuiz.xpEarned} XP</span>
            </div>
          </div>
        </div>
      )}

      <div className="home-stats home-stats--pop">
        <div className="home-stat"><span className="home-stat__value">{profile.quizHistory?.length || 0}</span><span className="home-stat__label">Races</span></div>
        <div className="home-stat"><span className="home-stat__value">{totalCorrect}</span><span className="home-stat__label">Correct</span></div>
        <div className="home-stat"><span className="home-stat__value">{profile.schoolYear ?? 2}</span><span className="home-stat__label">Year</span></div>
      </div>
    </div>
  );
}

export default HomePage;
