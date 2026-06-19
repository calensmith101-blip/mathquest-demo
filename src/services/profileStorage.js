const STORAGE_KEY = 'mathquest_profiles';
const ACTIVE_PROFILE_KEY = 'mathquest_active_profile';
let demoProfiles = null;
let demoActiveProfileIndex = 0;

const DEFAULT_AVATARS = [
  '🦁', '🐯', '🦊', '🐼', '🐸', '🦄', '🐲', '🦅',
  '🐬', '🦋', '🐙', '🦀', '🌟', '🔥', '⚡', '🎯',
];

function createDefaultProfile(index) {
  return {
    id: index,
    name: `Player ${index + 1}`,
    age: 7,
    schoolYear: 2,
    avatar: DEFAULT_AVATARS[index] || '🌟',
    avatarType: 'emoji',
    avatarImage: null,
    xp: 0,
    level: 1,
    totalCorrect: 0,
    quizHistory: [],
    categoryProgress: {
      addition:       { attempts: 0, correct: 0 },
      subtraction:    { attempts: 0, correct: 0 },
      multiplication: { attempts: 0, correct: 0 },
      division:       { attempts: 0, correct: 0 },
      percentages:    { attempts: 0, correct: 0 },
      averages:       { attempts: 0, correct: 0 },
      money:          { attempts: 0, correct: 0 },
      counting:       { attempts: 0, correct: 0 },
      placeValue:     { attempts: 0, correct: 0 },
      fractions:      { attempts: 0, correct: 0 },
      decimals:       { attempts: 0, correct: 0 },
      time:           { attempts: 0, correct: 0 },
      measurement:    { attempts: 0, correct: 0 },
      geometry:       { attempts: 0, correct: 0 },
      patterns:       { attempts: 0, correct: 0 },
      data:           { attempts: 0, correct: 0 },
      chance:         { attempts: 0, correct: 0 },
      integers:       { attempts: 0, correct: 0 },
      ratios:         { attempts: 0, correct: 0 },
      linear:         { attempts: 0, correct: 0 },
      pythagoras:     { attempts: 0, correct: 0 },
      trade:          { attempts: 0, correct: 0 },
      mixed:          { attempts: 0, correct: 0 },
    },
    unlockedChallenges: [],
    createdAt: new Date().toISOString(),
    isEmpty: index > 0,
  };
}

export function loadProfiles() {
  if (!demoProfiles) demoProfiles = [0, 1, 2, 3].map(createDefaultProfile);
  return demoProfiles.map(profile => ({
    ...profile,
    categoryProgress: { ...profile.categoryProgress },
    quizHistory: [...(profile.quizHistory || [])],
  }));
}

export function saveProfiles(profiles) {
  demoProfiles = profiles.map(profile => ({
    ...profile,
    categoryProgress: { ...profile.categoryProgress },
    quizHistory: [...(profile.quizHistory || [])],
  }));
  return true;
}

export function getActiveProfileIndex() {
  return demoActiveProfileIndex;
}

export function setActiveProfileIndex(index) {
  demoActiveProfileIndex = Math.max(0, Math.min(3, Number(index) || 0));
}

export function resetAllProfiles() {
  demoProfiles = [0, 1, 2, 3].map(createDefaultProfile);
  demoActiveProfileIndex = 0;
  return loadProfiles();
}

export function updateProfile(index, updates) {
  const profiles = loadProfiles();
  profiles[index] = { ...profiles[index], ...updates };
  saveProfiles(profiles);
  return profiles;
}

export function addQuizResult(profileIndex, result) {
  const profiles = loadProfiles();
  const profile = profiles[profileIndex];

  const entry = {
    id: Date.now(),
    category: result.category,
    score: result.score,
    total: result.total,
    correct: result.correct,
    timeTaken: result.timeTaken,
    date: new Date().toISOString(),
    xpEarned: result.xpEarned || 0,
  };

  const history = [entry, ...(profile.quizHistory || [])].slice(0, 10);

  const catProg = { ...profile.categoryProgress };
  const cat = result.category;
  if (catProg[cat]) {
    catProg[cat] = {
      attempts: (catProg[cat].attempts || 0) + result.total,
      correct:  (catProg[cat].correct  || 0) + result.correct,
    };
  }

  const newXP    = (profile.xp || 0) + (result.xpEarned || 0);
  // 2500 XP per level
  const newLevel = Math.floor(newXP / 2500) + 1;
  const newTotalCorrect = (profile.totalCorrect || 0) + (result.correct || 0);

  profiles[profileIndex] = {
    ...profile,
    xp: newXP,
    level: newLevel,
    totalCorrect: newTotalCorrect,
    quizHistory: history,
    categoryProgress: catProg,
    isEmpty: false,
  };

  saveProfiles(profiles);
  return profiles[profileIndex];
}

export function resetProfileProgress(profileIndex) {
  const profiles = loadProfiles();
  const existing = profiles[profileIndex];
  profiles[profileIndex] = {
    ...createDefaultProfile(profileIndex),
    id: profileIndex,
    name: existing.name,
    age: existing.age,
    schoolYear: existing.schoolYear,
    avatar: existing.avatar,
    avatarType: existing.avatarType,
    avatarImage: existing.avatarImage,
    isEmpty: false,
  };
  saveProfiles(profiles);
  return profiles;
}

export { DEFAULT_AVATARS };

export default {
  loadProfiles, saveProfiles, getActiveProfileIndex, setActiveProfileIndex,
  updateProfile, addQuizResult, resetProfileProgress, resetAllProfiles, DEFAULT_AVATARS,
};
