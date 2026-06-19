import { getQuestionsForCategory, getDifficultyFromLevel } from '../data/questions/index';
import { getYearFromProfile } from '../data/curriculumMaths';

const QUESTIONS_PER_QUIZ = 15;
const XP_PER_CORRECT = 50;
const XP_BONUS_PERFECT = 100;
const XP_BONUS_TIME_THRESHOLD = 30;
const XP_SPEED_BONUS = 25;

export function startQuiz(categoryId, profileOrLevel) {
  const profile = typeof profileOrLevel === 'object' ? profileOrLevel : { level: profileOrLevel };
  const schoolYear = getYearFromProfile(profile);
  const questions = getQuestionsForCategory(categoryId, profile.level || 1, QUESTIONS_PER_QUIZ, schoolYear);
  return {
    id: Date.now(),
    categoryId,
    playerLevel: profile.level || 1,
    schoolYear,
    difficulty: getDifficultyFromLevel(profile.level || 1, schoolYear),
    questions,
    currentIndex: 0,
    answers: [],
    startTime: Date.now(),
    questionStartTime: Date.now(),
    isComplete: false,
  };
}

export function answerQuestion(quiz, selectedAnswer) {
  const question = quiz.questions[quiz.currentIndex];
  if (!question) return quiz;

  const timeTaken = Math.round((Date.now() - quiz.questionStartTime) / 1000);

  // Support both numeric and string answers.
  // Using String comparison works for numbers ('230'==='230') and strings ('Brown'==='Brown').
  const correct =
    selectedAnswer !== null &&
    selectedAnswer !== undefined &&
    String(selectedAnswer) === String(question.answer);

  const answers = [
    ...quiz.answers,
    {
      questionId: question.id,
      question: question.question,
      selectedAnswer,
      correctAnswer: question.answer,
      correct,
      timeTaken,
      explanation: question.explanation,
      examples: question.examples || [],
      topicLabel: question.topicLabel,
      strand: question.strand,
    },
  ];

  const nextIndex  = quiz.currentIndex + 1;
  const isComplete = nextIndex >= quiz.questions.length;

  return {
    ...quiz,
    answers,
    currentIndex: nextIndex,
    questionStartTime: Date.now(),
    isComplete,
    endTime: isComplete ? Date.now() : undefined,
  };
}

export function skipQuestion(quiz) {
  return answerQuestion(quiz, null);
}

export function calculateResults(quiz) {
  const { answers, questions, startTime, endTime, categoryId } = quiz;
  const correct  = answers.filter(a => a.correct).length;
  const total    = questions.length;
  const score    = Math.round((correct / total) * 100);
  const totalTime = Math.round(((endTime || Date.now()) - startTime) / 1000);
  const avgTime  = Math.round(totalTime / total);

  let xpEarned = correct * XP_PER_CORRECT;
  if (correct === total)  xpEarned += XP_BONUS_PERFECT;
  if (avgTime <= XP_BONUS_TIME_THRESHOLD) xpEarned += XP_SPEED_BONUS;

  const multipliers = { easy: 1, medium: 1.2, hard: 1.5, adult: 1.8, trade: 2.0 };
  xpEarned = Math.round(xpEarned * (multipliers[quiz.difficulty] || 1));

  return {
    category: categoryId,
    score,
    total,
    correct,
    timeTaken: totalTime,
    avgTimePerQuestion: avgTime,
    xpEarned,
    answers,
    isPerfect: correct === total,
    grade: getGrade(score),
  };
}

function getGrade(score) {
  if (score >= 90) return { label: 'A+', emoji: '⭐', message: 'Outstanding!' };
  if (score >= 80) return { label: 'A',  emoji: '🌟', message: 'Excellent work!' };
  if (score >= 70) return { label: 'B',  emoji: '✅', message: 'Great job!' };
  if (score >= 60) return { label: 'C',  emoji: '👍', message: 'Good effort!' };
  if (score >= 50) return { label: 'D',  emoji: '📚', message: 'Keep practising!' };
  return               { label: 'F',  emoji: '💪', message: "Don't give up, try again!" };
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default {
  startQuiz, answerQuestion, skipQuestion, calculateResults, formatTime,
  QUESTIONS_PER_QUIZ, XP_PER_CORRECT,
};
