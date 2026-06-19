import { additionQuestions } from './additionQuestions';
import { subtractionQuestions } from './subtractionQuestions';
import { multiplicationQuestions } from './multiplicationQuestions';
import { divisionQuestions } from './divisionQuestions';
import { percentageQuestions } from './percentageQuestions';
import { averageQuestions } from './averageQuestions';
import { moneyMathsQuestions } from './moneyMathsQuestions';
import { tradeMathsQuestions } from './tradeMathsQuestions';
import { electricalQuestions } from './electricalQuestions';
import { generateCurriculumQuestions } from '../../services/curriculumQuizGenerator';
import { getTopicsForYear, getYearLevel, TOPICS } from '../curriculumMaths';

export const ALL_QUESTIONS = [
  ...additionQuestions,
  ...subtractionQuestions,
  ...multiplicationQuestions,
  ...divisionQuestions,
  ...percentageQuestions,
  ...averageQuestions,
  ...moneyMathsQuestions,
  ...tradeMathsQuestions,
  ...electricalQuestions,
];

const STRAND_TOPIC_IDS = {
  number: ['counting', 'placeValue', 'addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals', 'percentages', 'integers', 'ratios'],
  measurement: ['money', 'time', 'measurement', 'pythagoras'],
  space: ['geometry'],
  statistics: ['data'],
  probability: ['chance'],
};

export const CATEGORIES = [
  { id: 'mixed', label: 'Mixed Race', emoji: 'Mix', color: '#00C2FF' },
  { id: 'number', label: 'Number', emoji: '123', color: '#22C55E' },
  { id: 'measurement', label: 'Measurement', emoji: 'cm', color: '#F59E0B' },
  { id: 'space', label: 'Space', emoji: '2D', color: '#A855F7' },
  { id: 'statistics', label: 'Data', emoji: 'Bar', color: '#38BDF8' },
  { id: 'probability', label: 'Chance', emoji: '?', color: '#F43F5E' },
  ...TOPICS.map(topic => ({
    id: topic.id,
    label: topic.label,
    emoji: topic.strand.slice(0, 3),
    color: topic.strand === 'Number'
      ? '#16A34A'
      : topic.strand === 'Algebra'
        ? '#9333EA'
        : topic.strand === 'Measurement'
          ? '#EA580C'
          : '#0284C7',
  })),
];

export const DIFFICULTY_ORDER = ['easy', 'medium', 'hard', 'adult', 'trade'];

function fisherYates(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getDifficultyFromLevel(level, schoolYear = null) {
  if (schoolYear !== null && schoolYear !== undefined) {
    return getYearLevel(schoolYear).label;
  }
  if (level <= 2) return 'early primary';
  if (level <= 5) return 'primary';
  if (level <= 9) return 'upper primary';
  return 'junior secondary';
}

export function getLevelFromXP(xp) {
  return Math.max(1, Math.floor((xp || 0) / 2500) + 1);
}

export function getXPForNextLevel(xp) {
  const level = getLevelFromXP(xp || 0);
  return level * 2500;
}

const seenIds = new Set();
function getSeenIds() {
  return new Set(seenIds);
}

function markSeen(ids) {
  ids.forEach(id => seenIds.add(id));
  while (seenIds.size > 200) seenIds.delete(seenIds.values().next().value);
}

export function getQuestionsForCategory(categoryId, playerLevel, count = 15, schoolYear = 2) {
  const allowedTopicIds = new Set(getTopicsForYear(schoolYear).map(topic => topic.id));
  const categoryTopicIds = STRAND_TOPIC_IDS[categoryId];
  const generatedCategory = categoryTopicIds ? 'mixed' : categoryId;

  let generated = generateCurriculumQuestions({
    year: schoolYear,
    categoryId: generatedCategory,
    count: count * 2,
  }).filter(q => {
    if (!allowedTopicIds.has(q.topicId)) return false;
    return categoryTopicIds ? categoryTopicIds.includes(q.topicId) : true;
  });

  if (generated.length < count && categoryId !== 'mixed') {
    generated = [
      ...generated,
      ...generateCurriculumQuestions({ year: schoolYear, categoryId: 'mixed', count }),
    ];
  }

  if (generated.length > 0) {
    const seen = getSeenIds();
    const fresh = generated.filter(q => !seen.has(q.id));
    const stale = generated.filter(q => seen.has(q.id));
    const selected = [...fisherYates(fresh), ...fisherYates(stale)].slice(0, count);
    markSeen(selected.map(q => q.id));
    return selected.map(q => ({ ...q, options: fisherYates(q.options) }));
  }

  const maxDifficulty = getDifficultyFromLevel(playerLevel);
  const diffIndex = DIFFICULTY_ORDER.indexOf(maxDifficulty);
  const allowedDifficulties = DIFFICULTY_ORDER.slice(0, diffIndex + 1);
  const pool = categoryId === 'mixed'
    ? ALL_QUESTIONS.filter(q => allowedDifficulties.includes(q.difficulty))
    : ALL_QUESTIONS.filter(q => q.category === categoryId && allowedDifficulties.includes(q.difficulty));

  const selected = fisherYates(pool).slice(0, Math.min(count, pool.length));
  return selected.map(q => ({ ...q, options: fisherYates([...q.options]) }));
}

export {
  additionQuestions,
  subtractionQuestions,
  multiplicationQuestions,
  divisionQuestions,
  percentageQuestions,
  averageQuestions,
  moneyMathsQuestions,
  tradeMathsQuestions,
  electricalQuestions,
};
