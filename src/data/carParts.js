export const CAR_PARTS = [
  { id:1,  name:'Body Shell & Chassis',         color:'#FF8C00', desc:'The main shell appears — your supercar build has started!' },
  { id:2,  name:'Front Bumper & Air Intake',    color:'#38bdf8', desc:'A sharp racing nose and cool air intakes snap into place.' },
  { id:3,  name:'Rear Bumper & Diffuser',       color:'#a855f7', desc:'The rear diffuser is fitted for race-car style airflow.' },
  { id:4,  name:'Front Left Tyre',              color:'#facc15', desc:'First wheel unlocked. Grip mode activated!' },
  { id:5,  name:'Front Right Tyre',             color:'#facc15', desc:'The front end is rolling now.' },
  { id:6,  name:'Rear Left Tyre',               color:'#facc15', desc:'Big rear tyre fitted for power and traction.' },
  { id:7,  name:'Rear Right Tyre',              color:'#facc15', desc:'All four wheels are on. Looking fast already!' },
  { id:8,  name:'Bonnet / Front Hood',          color:'#fb7185', desc:'The bonnet locks down with a race-ready finish.' },
  { id:9,  name:'Driver Door',                  color:'#34d399', desc:'Driver door unlocked. Time to jump in!' },
  { id:10, name:'Passenger Door',               color:'#34d399', desc:'Passenger door fitted. Bring a teammate for the ride.' },
  { id:11, name:'Windshield Glass',             color:'#7dd3fc', desc:'Crystal-clear windscreen fitted for full speed vision.' },
  { id:12, name:'Roof Panel',                   color:'#f97316', desc:'Roof panel attached. The shape is complete.' },
  { id:13, name:'Rear Engine Window',           color:'#7dd3fc', desc:'The engine bay window is in. Peek at the power!' },
  { id:14, name:'LED Headlights',               color:'#fde047', desc:'Headlights switched on. Night racing unlocked!' },
  { id:15, name:'LED Taillights',               color:'#ef4444', desc:'Bright rear lights fitted. Everybody can see you win.' },
  { id:16, name:'Side Skirts',                  color:'#22c55e', desc:'Side skirts added for a low, flashy race look.' },
  { id:17, name:'Active Rear Spoiler',          color:'#c084fc', desc:'Spoiler fitted. Downforce bonus unlocked!' },
  { id:18, name:'Carbon Side Mirrors',          color:'#94a3b8', desc:'Sleek mirrors installed for the final details.' },
  { id:19, name:'Titanium Exhaust System',      color:'#e5e7eb', desc:'Exhaust installed. It sounds like a rocket!' },
  { id:20, name:'Super Engine',                 color:'#ef4444', desc:'The engine roars to life. Full power!' },
];

export const GARAGE_CARS = [
  { id: 'storm',   name: 'Storm Lambo',      emoji: '🏎️', color: '#FF8C00', badge: 'Speed Beast' },
  { id: 'neon',    name: 'Neon Racer',       emoji: '🚗', color: '#38bdf8', badge: 'Glow Ride' },
  { id: 'rocket',  name: 'Rocket GT',        emoji: '🚀', color: '#ef4444', badge: 'Turbo King' },
  { id: 'jungle',  name: 'Jungle Buggy',     emoji: '🛻', color: '#22c55e', badge: 'Mud Master' },
  { id: 'gold',    name: 'Golden Champion',  emoji: '🏆', color: '#facc15', badge: 'Boss Car' },
  { id: 'shadow',  name: 'Shadow Drift',     emoji: '🌙', color: '#a855f7', badge: 'Night Legend' },
  { id: 'aqua',    name: 'Aqua Cruiser',     emoji: '🌊', color: '#06b6d4', badge: 'Ocean Speed' },
  { id: 'fire',    name: 'Fireball Muscle',  emoji: '🔥', color: '#f97316', badge: 'Burnout Hero' },
];

/** Built quicker: every 5 correct answers = 1 car part unlocked. */
export const CORRECT_PER_PART = 5;
export const PARTS_PER_CAR = CAR_PARTS.length;
export const CORRECT_PER_CAR = CORRECT_PER_PART * PARTS_PER_CAR;

export function getGarageProgress(totalCorrect) {
  const correct = Math.max(0, totalCorrect || 0);
  const completedCars = Math.floor(correct / CORRECT_PER_CAR);
  const currentCarNumber = completedCars + 1;
  const correctIntoCurrentCar = correct % CORRECT_PER_CAR;
  const partsUnlocked = Math.min(PARTS_PER_CAR, Math.floor(correctIntoCurrentCar / CORRECT_PER_PART));
  const currentCar = GARAGE_CARS[completedCars % GARAGE_CARS.length];
  const toNextPart = CORRECT_PER_PART - (correctIntoCurrentCar % CORRECT_PER_PART || 0);

  return {
    totalCorrect: correct,
    completedCars,
    currentCarNumber,
    correctIntoCurrentCar,
    partsUnlocked,
    currentCar,
    percent: Math.round((partsUnlocked / PARTS_PER_CAR) * 100),
    toNextPart: partsUnlocked >= PARTS_PER_CAR ? 0 : toNextPart,
    correctPerCar: CORRECT_PER_CAR,
  };
}

export function getPartsUnlocked(totalCorrect) {
  return getGarageProgress(totalCorrect).partsUnlocked;
}

export function getCorrectToNextPart(totalCorrect) {
  return getGarageProgress(totalCorrect).toNextPart;
}
