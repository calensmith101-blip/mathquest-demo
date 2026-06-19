import React, { useState } from 'react';
import { CATEGORIES } from '../data/questions/index';

const TOPICS = [
  {
    id: 'addition',
    emoji: '➕',
    label: 'Addition',
    color: '#4CAF50',
    tips: [
      'Count on from the larger number',
      'Break numbers into tens and ones',
      'Look for pairs that make 10',
      'Use number bonds to help',
    ],
    example: '48 + 36: Think 48 + 30 = 78, then 78 + 6 = 84',
  },
  {
    id: 'subtraction',
    emoji: '➖',
    label: 'Subtraction',
    color: '#2196F3',
    tips: [
      'Count up from the smaller to the larger number',
      'Round and adjust: 75 - 39 → 75 - 40 + 1',
      'Break the number being subtracted into parts',
      'Use a number line in your head',
    ],
    example: '92 - 48: Think 92 - 50 = 42, then +2 = 44',
  },
  {
    id: 'multiplication',
    emoji: '✖️',
    label: 'Multiplication',
    color: '#9C27B0',
    tips: [
      'Break numbers apart: 24 × 8 = 20×8 + 4×8',
      'Multiply by 10 then halve for ×5',
      'Double and double again for ×4',
      'Times tables are the foundation — learn them!',
    ],
    example: '36 × 7: 30×7 = 210, 6×7 = 42, total = 252',
  },
  {
    id: 'division',
    emoji: '➗',
    label: 'Division',
    color: '#FF9800',
    tips: [
      'Think of the multiplication fact that matches',
      'Divide large numbers in parts',
      'Division is the opposite of multiplication',
      'Estimate first, then adjust',
    ],
    example: '144 ÷ 12: Think 12 × ? = 144 → 12 × 12 = 144',
  },
  {
    id: 'percentages',
    emoji: '💯',
    label: 'Percentages',
    color: '#F44336',
    tips: [
      '10% = divide by 10',
      '5% = half of 10%',
      '25% = divide by 4',
      '50% = divide by 2',
      'GST (10%): multiply by 1.1 to add, divide by 11 to find included GST',
    ],
    example: '30% of $150: 10% = $15, × 3 = $45',
  },
  {
    id: 'averages',
    emoji: '📊',
    label: 'Averages',
    color: '#00BCD4',
    tips: [
      'Add all values together',
      'Divide by how many values there are',
      'Always check: is your answer reasonable?',
      'Mean (average) ≠ median (middle value)',
    ],
    example: 'Average of 6, 7, 8, 5, 9 = (6+7+8+5+9)÷5 = 35÷5 = 7',
  },
  {
    id: 'trade',
    emoji: '🔧',
    label: 'Trade Maths',
    color: '#795548',
    tips: [
      'Area = length × width (m²)',
      'Volume = length × width × height (m³)',
      'Always add a waste allowance (typically 10–15%)',
      'Convert mm to m: divide by 1000',
      'GST = 10% on top, or ÷11 to find included GST',
    ],
    example: 'Floor area 4m × 5m = 20m². Flooring at $32/m² = $640',
  },
];

export function MathsWorldPage({ onNavigate }) {
  const [selectedTopic, setSelectedTopic] = useState(null);

  if (selectedTopic) {
    const topic = TOPICS.find(t => t.id === selectedTopic);
    return (
      <div className="maths-world-page">
        <button className="maths-world__back" onClick={() => setSelectedTopic(null)}>
          ← Back
        </button>
        <div className="topic-detail" style={{ '--topic-color': topic.color }}>
          <div className="topic-detail__header">
            <span className="topic-detail__emoji">{topic.emoji}</span>
            <h2 className="topic-detail__title">{topic.label}</h2>
          </div>

          <div className="topic-detail__card">
            <h3 className="topic-detail__subtitle">📌 Key Tips</h3>
            <ul className="topic-detail__tips">
              {topic.tips.map((tip, idx) => (
                <li key={idx} className="topic-detail__tip">
                  <span className="topic-detail__tip-num">{idx + 1}</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="topic-detail__card topic-detail__card--example">
            <h3 className="topic-detail__subtitle">🧮 Example</h3>
            <p className="topic-detail__example">{topic.example}</p>
          </div>

          <button
            className="topic-detail__quiz-btn"
            onClick={() => onNavigate('quizzes')}
          >
            📝 Practice {topic.label} Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="maths-world-page">
      <div className="maths-world__header">
        <h2 className="maths-world__title">🌍 Maths World</h2>
        <p className="maths-world__subtitle">
          Explore tips and tricks for each topic
        </p>
      </div>

      <div className="maths-world__grid">
        {TOPICS.map((topic) => (
          <button
            key={topic.id}
            className="maths-world__topic-card"
            style={{ '--topic-color': topic.color }}
            onClick={() => setSelectedTopic(topic.id)}
          >
            <span className="maths-world__topic-emoji">{topic.emoji}</span>
            <span className="maths-world__topic-label">{topic.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default MathsWorldPage;
