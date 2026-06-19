import React, { useState, useEffect } from 'react';
import { StickyTopNav } from './components/StickyTopNav';
import { HomePage } from './pages/HomePage';
import { MathsWorldPage } from './pages/MathsWorldPage';
import { QuizPage } from './pages/QuizPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { GaragePage } from './pages/GaragePage';
import {
  loadProfiles,
  getActiveProfileIndex,
  setActiveProfileIndex,
  addQuizResult,
  resetAllProfiles,
} from './services/profileStorage';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [profiles, setProfiles] = useState(loadProfiles);
  const [activeProfileIndex, setActiveProfileIndexState] = useState(getActiveProfileIndex);

  const activeProfile = profiles[activeProfileIndex];

  useEffect(() => {
    setActiveProfileIndex(activeProfileIndex);
  }, [activeProfileIndex]);

  function handleNavigate(page) { setActivePage(page); }

  function handleQuizComplete(results) {
    addQuizResult(activeProfileIndex, results);
    const updatedProfiles = loadProfiles();
    setProfiles(updatedProfiles);
  }

  function handleProfileChange(updatedProfiles) { setProfiles([...updatedProfiles]); }

  function handleActiveChange(idx) {
    setActiveProfileIndexState(idx);
    setActiveProfileIndex(idx);
  }

  function handleClearAll() {
    const fresh = resetAllProfiles();
    setProfiles(fresh);
    setActiveProfileIndexState(0);
  }

  function renderPage() {
    const profile = activeProfile;
    switch (activePage) {
      case 'home':
        return <HomePage profile={profile} onNavigate={handleNavigate} />;
      case 'mathsworld':
        return <MathsWorldPage onNavigate={handleNavigate} />;
      case 'quizzes':
        return (
          <QuizPage
            profile={profile}
            onQuizComplete={handleQuizComplete}
            onBack={() => setActivePage('home')}
          />
        );
      case 'challenges':
        return <ChallengesPage profile={profile} />;
      case 'garage':
        return <GaragePage profile={profile} />;
      case 'profile':
        return (
          <ProfilePage
            profiles={profiles}
            activeIndex={activeProfileIndex}
            onProfileChange={handleProfileChange}
            onActiveChange={handleActiveChange}
          />
        );
      case 'settings':
        return <SettingsPage profile={profile} onClearAll={handleClearAll} />;
      default:
        return <HomePage profile={profile} onNavigate={handleNavigate} />;
    }
  }

  return (
    <div className="app">
      <StickyTopNav activePage={activePage} onNavigate={handleNavigate} />
      <main className="app__main">{renderPage()}</main>
    </div>
  );
}

export default App;
