import React, { useEffect, useState } from 'react';
import { startQuiz, answerQuestion, calculateResults, formatTime } from '../services/quizEngine';
import { QuizResults } from '../components/QuizResults';
import { CATEGORIES } from '../data/questions/index';
import { CURRICULUM_NOTE, getTopicsForYear, getYearLevel } from '../data/curriculumMaths';

export function QuizPage({ profile, onQuizComplete, onBack }) {
  const [phase, setPhase] = useState('select');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [results, setResults] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const interval = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(interval);
  }, [phase]);

  function handleCategorySelect(cat) {
    const nextQuiz = startQuiz(cat.id, profile);
    setSelectedCategory(cat);
    setQuiz(nextQuiz);
    setElapsed(0);
    setShowHelp(false);
    setPhase('playing');
  }

  function handleAnswer(selectedAnswer) {
    const updated = answerQuestion(quiz, selectedAnswer);
    setQuiz(updated);
    setShowHelp(false);

    if (updated.isComplete) {
      const nextResults = calculateResults(updated);
      setResults(nextResults);
      setPhase('results');
      onQuizComplete(nextResults);
    }
  }

  function handlePlayAgain() {
    if (selectedCategory) handleCategorySelect(selectedCategory);
  }

  if (phase === 'results') {
    return (
      <QuizResults
        results={results}
        profile={profile}
        onPlayAgain={handlePlayAgain}
        onHome={() => setPhase('select')}
      />
    );
  }

  if (phase === 'playing' && quiz) {
    const currentQuestion = quiz.questions[quiz.currentIndex];
    const progress = (quiz.currentIndex / quiz.questions.length) * 100;
    const hasHelp = currentQuestion?.explanation || currentQuestion?.examples?.length > 0;

    if (!currentQuestion) {
      return (
        <div className="quiz-page" key="quiz-empty">
          <button className="quiz-header__back" onClick={() => setPhase('select')}>Back</button>
          <div className="quiz-question">
            <h2 className="quiz-question__text">No questions are ready for this level yet.</h2>
            <p>Try Mixed Race or update the profile school year.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="quiz-page quiz-page--race" key="quiz-playing">
        <div className="quiz-header">
          <button className="quiz-header__back" onClick={() => setPhase('select')}>Back</button>
          <div className="quiz-header__info">
            <span className="quiz-header__category">{selectedCategory?.label}</span>
            <span className="quiz-header__progress">{quiz.currentIndex + 1} / {quiz.questions.length}</span>
          </div>
          <div className="quiz-header__timer">{formatTime(elapsed)}</div>
        </div>

        <div className="race-mini">
          <div className="race-mini__track">
            <span className="race-mini__car race-mini__car--player" style={{ left: `${Math.max(4, progress)}%` }}>YOU</span>
          </div>
          <div className="race-mini__track">
            <span className="race-mini__car race-mini__car--ai" style={{ left: `${Math.max(4, progress - 8)}%` }}>AI</span>
          </div>
        </div>

        <div className="quiz-progress">
          <div className="quiz-progress__fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="quiz-question">
          <div className="quiz-question__meta">
            <span>{currentQuestion.difficulty}</span>
            <span>{currentQuestion.strand} - {currentQuestion.topicLabel}</span>
          </div>
          <h2 className="quiz-question__text">{currentQuestion.question}</h2>
          {hasHelp && (
            <button className="quiz-help-btn" onClick={() => setShowHelp(!showHelp)}>
              {showHelp ? 'Hide help' : 'Explain this'}
            </button>
          )}
        </div>

        {showHelp && (
          <div className="quiz-help">
            <strong>How this works</strong>
            <p>{currentQuestion.explanation}</p>
            {currentQuestion.examples?.length > 0 && (
              <div className="quiz-help__examples">
                {currentQuestion.examples.map((example, index) => <span key={index}>{example}</span>)}
              </div>
            )}
          </div>
        )}

        <div className="quiz-options" key={quiz.currentIndex}>
          {currentQuestion.options.map((option, idx) => (
            <button
              key={`${option}-${idx}`}
              className="quiz-option"
              onClick={() => handleAnswer(option)}
            >
              <span className="quiz-option__letter">{String.fromCharCode(65 + idx)}</span>
              <span className="quiz-option__value">{option}</span>
            </button>
          ))}
        </div>

        <button className="quiz-skip" onClick={() => handleAnswer(null)}>Skip Question</button>
      </div>
    );
  }

  const yearLevel = getYearLevel(profile.schoolYear);
  const availableTopicIds = new Set(getTopicsForYear(profile.schoolYear).map(topic => topic.id));
  const strandTopicIds = {
    number: ['counting', 'placeValue', 'addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals', 'percentages', 'integers', 'ratios'],
    measurement: ['money', 'time', 'measurement', 'pythagoras'],
    space: ['geometry'],
    statistics: ['data'],
    probability: ['chance'],
  };
  const visibleCategories = CATEGORIES.filter(cat => {
    if (cat.id === 'mixed') return true;
    if (availableTopicIds.has(cat.id)) return true;
    if (strandTopicIds[cat.id]) return strandTopicIds[cat.id].some(topicId => availableTopicIds.has(topicId));
    return false;
  });

  return (
    <div className="quiz-select quiz-select--race" key="quiz-select">
      <div className="quiz-select__header">
        <h2 className="quiz-select__title">Choose a 15-question race</h2>
        <p className="quiz-select__subtitle">
          {yearLevel.label} - age {profile.age || 7} - built for Australian school maths
        </p>
        <p className="quiz-select__note">{CURRICULUM_NOTE}</p>
      </div>
      <div className="quiz-select__grid">
        {visibleCategories.map(cat => (
          <button
            key={cat.id}
            className="quiz-category-card"
            style={{ '--cat-color': cat.color }}
            onClick={() => handleCategorySelect(cat)}
          >
            <span className="quiz-category-card__emoji">{cat.emoji}</span>
            <span className="quiz-category-card__label">{cat.label}</span>
            {profile.categoryProgress?.[cat.id] && (
              <span className="quiz-category-card__attempts">
                {profile.categoryProgress[cat.id].attempts || 0} attempts
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuizPage;
