# MathQuest PWA v2.0

Fun maths quizzes for all levels — built as a Progressive Web App.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── main.jsx                    # React entry point
├── App.jsx                     # Root component + routing
├── App.css                     # Global styles / theme
├── data/
│   └── questions/
│       ├── additionQuestions.js
│       ├── subtractionQuestions.js
│       ├── multiplicationQuestions.js
│       ├── divisionQuestions.js
│       ├── percentageQuestions.js
│       ├── averageQuestions.js
│       ├── moneyMathsQuestions.js
│       ├── tradeMathsQuestions.js
│       └── index.js            # Aggregator + utility functions
├── services/
│   ├── profileStorage.js       # demo-only in-memory profile management
│   └── quizEngine.js           # Quiz logic + XP calculation
├── components/
│   ├── StickyTopNav.jsx        # Sticky tab navigation
│   ├── ProfileSelector.jsx     # 4-slot profile picker
│   ├── ProfileEditor.jsx       # Edit name/avatar/photo
│   └── QuizResults.jsx         # Results + answer explanations
└── pages/
    ├── HomePage.jsx
    ├── MathsWorldPage.jsx
    ├── QuizPage.jsx
    ├── ChallengesPage.jsx
    ├── ProfilePage.jsx
    └── SettingsPage.jsx
```

## Features

- **300+ questions** across 8 categories (Addition, Subtraction, Multiplication, Division, Percentages, Averages, Money Maths, Trade Maths)
- **5 difficulty levels**: Easy → Medium → Hard → Adult → Trade
- **Level system**: Every 2500 XP = 1 level; higher levels unlock harder difficulties
- **4 local profiles** with custom name, emoji avatar, or photo
- **XP & streaks**: Speed bonuses, perfect quiz bonuses, difficulty multipliers
- **Quiz review**: See explanations for every question after each quiz
- **PWA**: Installable on iOS/Android/desktop, works offline

## Difficulty Unlock by Level

| Level | Unlocked Difficulty |
|-------|-------------------|
| 1–2   | Easy              |
| 3–5   | Medium            |
| 6–9   | Hard              |
| 10–14 | Adult             |
| 15+   | Trade             |

## PWA Icons

Place your app icons in `public/icons/`:
- `icon-192.png` (192×192)
- `icon-512.png` (512×512)

You can generate these from any square image using https://realfavicongenerator.net
