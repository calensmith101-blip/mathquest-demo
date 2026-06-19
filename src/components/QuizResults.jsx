import React, { useMemo, useState } from 'react';
import { formatTime } from '../services/quizEngine';

const AI_RACERS = [
  { id: 'nova', name: 'Nova', car: 'NEON' },
  { id: 'dash', name: 'Dash', car: 'BOLT' },
  { id: 'pixel', name: 'Pixel', car: 'ZAP' },
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function buildRace(results, profile) {
  const playerPoints = results.correct * 100 + Math.max(0, 180 - results.timeTaken);
  const aiScores = AI_RACERS.map((racer, index) => {
    const offset = [80, -60, -140][index];
    const wobble = ((results.timeTaken + index * 37) % 70) - 35;
    return {
      ...racer,
      points: clamp(playerPoints + offset + wobble, 120, results.total * 100 + 180),
      correct: clamp(results.correct + [0, -1, -2][index], 3, results.total),
      isPlayer: false,
    };
  });

  const racers = [
    {
      id: 'player',
      name: profile?.name || 'You',
      car: 'YOU',
      points: playerPoints,
      correct: results.correct,
      isPlayer: true,
    },
    ...aiScores,
  ].sort((a, b) => b.points - a.points);

  return racers.map((racer, index) => ({
    ...racer,
    place: index + 1,
    finish: [96, 84, 72, 60][index],
  }));
}

export function QuizResults({ results, profile, onPlayAgain, onHome }) {
  const [showExplanations, setShowExplanations] = useState(false);
  const racers = useMemo(() => buildRace(results, profile), [results, profile]);
  const player = racers.find(racer => racer.isPlayer);
  const { score, correct, total, timeTaken, xpEarned, grade, answers, isPerfect } = results;
  const raceMessage = player.place === 1
    ? 'You took first place!'
    : `You finished ${player.place}${player.place === 2 ? 'nd' : player.place === 3 ? 'rd' : 'th'} - chase them down next race.`;

  return (
    <div className="quiz-results quiz-results--race">
      <div className="race-results__header">
        <p className="race-results__eyebrow">Race complete</p>
        <h2>{raceMessage}</h2>
        <p>{grade.message} {isPerfect ? 'Perfect run.' : 'Keep building speed.'}</p>
      </div>

      <div className="race-track-results">
        {racers.map(racer => (
          <div key={racer.id} className={`race-lane${racer.isPlayer ? ' race-lane--player' : ''}`}>
            <div className="race-lane__label">
              <strong>{racer.place}. {racer.name}</strong>
              <span>{racer.points} pts</span>
            </div>
            <div className="race-lane__road">
              <span className="race-lane__car" style={{ left: `${racer.finish}%` }}>{racer.car}</span>
              <span className="race-lane__flag">FINISH</span>
            </div>
          </div>
        ))}
      </div>

      <div className="quiz-results__stats">
        <div className="quiz-results__stat">
          <span className="quiz-results__stat-value">{correct}/{total}</span>
          <span className="quiz-results__stat-label">Correct</span>
        </div>
        <div className="quiz-results__stat">
          <span className="quiz-results__stat-value">{score}%</span>
          <span className="quiz-results__stat-label">Score</span>
        </div>
        <div className="quiz-results__stat">
          <span className="quiz-results__stat-value">{formatTime(timeTaken)}</span>
          <span className="quiz-results__stat-label">Time</span>
        </div>
        <div className="quiz-results__stat quiz-results__stat--xp">
          <span className="quiz-results__stat-value">+{xpEarned}</span>
          <span className="quiz-results__stat-label">XP</span>
        </div>
      </div>

      <button
        className="quiz-results__toggle-btn"
        onClick={() => setShowExplanations(!showExplanations)}
      >
        {showExplanations ? 'Hide' : 'Show'} answer review ({total})
      </button>

      {showExplanations && (
        <div className="quiz-results__review">
          {answers.map((ans, idx) => (
            <div
              key={ans.questionId || idx}
              className={`answer-card${ans.correct ? ' answer-card--correct' : ' answer-card--wrong'}`}
            >
              <div className="answer-card__header">
                <span className="answer-card__num">Q{idx + 1}</span>
                <span className="answer-card__result">{ans.correct ? 'Correct' : 'Try again'}</span>
                <span className="answer-card__time">{ans.timeTaken}s</span>
              </div>
              <p className="answer-card__question">{ans.question}</p>
              {!ans.correct && (
                <div className="answer-card__answers">
                  <span className="answer-card__your-answer">Your answer: {ans.selectedAnswer ?? 'Skipped'}</span>
                  <span className="answer-card__correct-answer">Correct: {ans.correctAnswer}</span>
                </div>
              )}
              <div className="answer-card__explanation">
                <span className="answer-card__explanation-label">How to work it out:</span>
                <p>{ans.explanation}</p>
                {ans.examples?.map((example, exampleIndex) => (
                  <p key={exampleIndex} className="answer-card__example">{example}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="quiz-results__actions">
        <button className="quiz-results__play-again" onClick={onPlayAgain}>Race again</button>
        <button className="quiz-results__home" onClick={onHome}>Choose race</button>
      </div>
    </div>
  );
}

export default QuizResults;
