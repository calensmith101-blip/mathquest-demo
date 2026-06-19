export const YEAR_LEVELS = [
  { id: 'foundation', label: 'Foundation', minAge: 5, maxAge: 6, year: 0 },
  { id: 'year1', label: 'Year 1', minAge: 6, maxAge: 7, year: 1 },
  { id: 'year2', label: 'Year 2', minAge: 7, maxAge: 8, year: 2 },
  { id: 'year3', label: 'Year 3', minAge: 8, maxAge: 9, year: 3 },
  { id: 'year4', label: 'Year 4', minAge: 9, maxAge: 10, year: 4 },
  { id: 'year5', label: 'Year 5', minAge: 10, maxAge: 11, year: 5 },
  { id: 'year6', label: 'Year 6', minAge: 11, maxAge: 12, year: 6 },
  { id: 'year7', label: 'Year 7', minAge: 12, maxAge: 13, year: 7 },
  { id: 'year8', label: 'Year 8', minAge: 13, maxAge: 14, year: 8 },
  { id: 'year9', label: 'Year 9', minAge: 14, maxAge: 15, year: 9 },
  { id: 'year10', label: 'Year 10', minAge: 15, maxAge: 16, year: 10 },
];

export const CURRICULUM_NOTE =
  'Aligned to Australian Curriculum Mathematics v9 expectations for Foundation to Year 10: number, algebra, measurement, space, statistics and probability.';

export const TOPICS = [
  { id: 'counting', label: 'Counting', minYear: 0, strand: 'Number' },
  { id: 'placeValue', label: 'Place value', minYear: 1, strand: 'Number' },
  { id: 'addition', label: 'Addition', minYear: 0, strand: 'Number' },
  { id: 'subtraction', label: 'Subtraction', minYear: 0, strand: 'Number' },
  { id: 'multiplication', label: 'Multiplication facts', minYear: 2, strand: 'Number' },
  { id: 'division', label: 'Division and sharing', minYear: 2, strand: 'Number' },
  { id: 'fractions', label: 'Fractions', minYear: 1, strand: 'Number' },
  { id: 'decimals', label: 'Decimals', minYear: 4, strand: 'Number' },
  { id: 'percentages', label: 'Percentages', minYear: 6, strand: 'Number' },
  { id: 'money', label: 'Money', minYear: 2, strand: 'Measurement' },
  { id: 'time', label: 'Time', minYear: 1, strand: 'Measurement' },
  { id: 'measurement', label: 'Measurement', minYear: 1, strand: 'Measurement' },
  { id: 'geometry', label: 'Shapes and angles', minYear: 0, strand: 'Space' },
  { id: 'patterns', label: 'Patterns and algebra', minYear: 1, strand: 'Algebra' },
  { id: 'data', label: 'Data and graphs', minYear: 2, strand: 'Statistics' },
  { id: 'chance', label: 'Chance', minYear: 3, strand: 'Probability' },
  { id: 'integers', label: 'Integers', minYear: 7, strand: 'Number' },
  { id: 'ratios', label: 'Ratios and rates', minYear: 7, strand: 'Number' },
  { id: 'linear', label: 'Linear algebra', minYear: 7, strand: 'Algebra' },
  { id: 'pythagoras', label: 'Pythagoras', minYear: 8, strand: 'Measurement' },
];

export function getYearFromProfile(profile = {}) {
  if (Number.isFinite(Number(profile.schoolYear))) {
    return Math.max(0, Math.min(10, Number(profile.schoolYear)));
  }
  if (Number.isFinite(Number(profile.age))) {
    return Math.max(0, Math.min(10, Number(profile.age) - 5));
  }
  return 2;
}

export function getYearLevel(year) {
  return YEAR_LEVELS.find(level => level.year === getYearFromProfile({ schoolYear: year })) || YEAR_LEVELS[2];
}

export function getTopicsForYear(year) {
  const cappedYear = getYearFromProfile({ schoolYear: year });
  return TOPICS.filter(topic => topic.minYear <= cappedYear);
}

export function getCategoryForTopic(topicId) {
  return TOPICS.find(topic => topic.id === topicId);
}
