import { getTopicsForYear, getCategoryForTopic } from '../data/curriculumMaths';

const TOPIC_BUILDERS = {
  counting,
  placeValue,
  addition,
  subtraction,
  multiplication,
  division,
  fractions,
  decimals,
  percentages,
  money,
  time,
  measurement,
  geometry,
  patterns,
  data,
  chance,
  integers,
  ratios,
  linear,
  pythagoras,
};

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(items) {
  return items[rand(0, items.length - 1)];
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeOptions(answer, distractors) {
  const unique = [answer, ...distractors].filter((item, index, arr) => arr.indexOf(item) === index);
  while (unique.length < 4) unique.push(String(Number(answer) + rand(-9, 9)));
  return shuffle(unique.slice(0, 4));
}

function question(id, topicId, year, prompt, answer, distractors, explanation, examples = []) {
  const topic = getCategoryForTopic(topicId);
  return {
    id,
    category: topicId,
    topicId,
    topicLabel: topic?.label || topicId,
    strand: topic?.strand || 'Maths',
    difficulty: year <= 2 ? 'early' : year <= 6 ? 'primary' : 'secondary',
    question: prompt,
    answer: String(answer),
    options: makeOptions(String(answer), distractors.map(String)),
    explanation,
    examples,
  };
}

function limitForYear(year) {
  if (year <= 0) return 10;
  if (year <= 1) return 20;
  if (year <= 2) return 50;
  if (year <= 4) return 200;
  if (year <= 6) return 1000;
  return 2000;
}

function counting(id, year) {
  const start = rand(0, Math.min(90, limitForYear(year) - 10));
  const step = year <= 1 ? 1 : pick([2, 5, 10]);
  const answer = start + step * 3;
  return question(id, 'counting', year, `What number comes next? ${start}, ${start + step}, ${start + step * 2}, ___`, answer, [answer + step, answer - step, answer + 1], 'Look at the jump between each number, then make the same jump one more time.', [`2, 4, 6, ___ counts by 2s, so the answer is 8.`]);
}

function placeValue(id, year) {
  const max = limitForYear(year);
  const n = rand(11, max);
  const place = year <= 2 ? 10 : pick([10, 100]);
  const answer = Math.floor((n % (place * 10)) / place);
  return question(id, 'placeValue', year, `In ${n}, what digit is in the ${place === 10 ? 'tens' : 'hundreds'} place?`, answer, [answer + 1, Math.max(0, answer - 1), rand(0, 9)], 'Each place in a number has a value. Read from right to left: ones, tens, hundreds, thousands.', ['In 347, the tens digit is 4 because it means 4 tens.']);
}

function addition(id, year) {
  const max = limitForYear(year);
  const a = rand(1, Math.max(5, Math.floor(max / 2)));
  const b = rand(1, Math.max(5, Math.floor(max / 2)));
  const answer = a + b;
  return question(id, 'addition', year, `${a} + ${b} = ?`, answer, [answer + 1, answer - 1, answer + 10], 'Add by joining groups. You can count on from the bigger number or split numbers into tens and ones.', ['28 + 14 = 28 + 10 + 4 = 42.']);
}

function subtraction(id, year) {
  const max = limitForYear(year);
  const answer = rand(1, Math.max(5, Math.floor(max / 2)));
  const b = rand(1, Math.max(5, Math.floor(max / 2)));
  const a = answer + b;
  return question(id, 'subtraction', year, `${a} - ${b} = ?`, answer, [answer + 1, answer - 1, answer + 10], 'Subtraction asks how many are left or what the difference is.', ['53 - 20 = 33 because removing 2 tens leaves 3 tens and 3 ones.']);
}

function multiplication(id, year) {
  const maxFactor = year <= 3 ? 5 : year <= 6 ? 12 : 15;
  const a = rand(2, maxFactor);
  const b = rand(2, maxFactor);
  const answer = a * b;
  return question(id, 'multiplication', year, `${a} x ${b} = ?`, answer, [answer + a, answer - b, answer + 2], 'Multiplication is equal groups. Think of it as repeated addition or use known times-table facts.', ['6 x 4 means 6 groups of 4, so 4 + 4 + 4 + 4 + 4 + 4 = 24.']);
}

function division(id, year) {
  const divisor = rand(2, year <= 3 ? 5 : 12);
  const answer = rand(2, year <= 4 ? 8 : 15);
  const total = divisor * answer;
  return question(id, 'division', year, `${total} divided by ${divisor} = ?`, answer, [answer + 1, answer - 1, answer + divisor], 'Division shares a total into equal groups. It is the opposite of multiplication.', ['24 divided by 6 is 4 because 6 x 4 = 24.']);
}

function fractions(id, year) {
  const denominators = year <= 3 ? [2, 4] : [2, 3, 4, 5, 8, 10];
  const denominator = pick(denominators);
  const numerator = rand(1, denominator - 1);
  const total = denominator * rand(2, year <= 3 ? 5 : 12);
  const answer = (total / denominator) * numerator;
  return question(id, 'fractions', year, `What is ${numerator}/${denominator} of ${total}?`, answer, [answer + numerator, answer - numerator, total / denominator], 'A fraction is an equal part of a whole. Divide by the bottom number, then multiply by the top number.', ['3/4 of 20: 20 divided by 4 is 5, then 5 x 3 = 15.']);
}

function decimals(id, year) {
  const a = rand(11, 99) / 10;
  const b = rand(1, 20) / 10;
  const answer = (a + b).toFixed(1);
  return question(id, 'decimals', year, `${a.toFixed(1)} + ${b.toFixed(1)} = ?`, answer, [(Number(answer) + 0.1).toFixed(1), (Number(answer) - 0.1).toFixed(1), (Number(answer) + 1).toFixed(1)], 'Line up the decimal points, then add tenths with tenths and ones with ones.', ['2.4 + 1.3 = 3.7.']);
}

function percentages(id, year) {
  const percent = pick([10, 20, 25, 50, 75]);
  const amount = rand(2, 20) * 10;
  const answer = amount * percent / 100;
  return question(id, 'percentages', year, `What is ${percent}% of ${amount}?`, answer, [answer + 5, answer - 5, amount - answer], 'Percent means out of 100. Use common facts: 50% is half, 25% is a quarter, 10% is one tenth.', ['25% of 80 is one quarter of 80, which is 20.']);
}

function money(id, year) {
  const dollars = rand(2, year <= 3 ? 20 : 80);
  const cents = pick([5, 10, 20, 25, 50, 75, 90]);
  const paid = dollars + 5;
  const price = dollars + cents / 100;
  const answer = (paid - price).toFixed(2);
  return question(id, 'money', year, `An item costs $${price.toFixed(2)}. You pay $${paid}. What change do you get?`, `$${answer}`, [`$${(Number(answer) + 1).toFixed(2)}`, `$${Math.max(0, Number(answer) - 1).toFixed(2)}`, `$${(paid - dollars).toFixed(2)}`], 'Subtract the price from the amount paid. Work with dollars and cents carefully.', ['$10.00 - $7.50 = $2.50.']);
}

function time(id, year) {
  const start = rand(1, 10);
  const add = pick([15, 30, 45, 60, 90]);
  const hour = start + Math.floor(add / 60);
  const minute = add % 60;
  const answer = `${hour}:${String(minute).padStart(2, '0')}`;
  return question(id, 'time', year, `It is ${start}:00. What time is it ${add} minutes later?`, answer, [`${hour + 1}:${String(minute).padStart(2, '0')}`, `${hour}:30`, `${start}:${String(add).padStart(2, '0')}`], 'Count forward in hours and minutes. 60 minutes makes 1 hour.', ['2:00 plus 90 minutes is 3:30.']);
}

function measurement(id, year) {
  const metres = rand(1, 9);
  const answer = metres * 100;
  return question(id, 'measurement', year, `${metres} metres equals how many centimetres?`, answer, [answer + 10, answer - 10, metres * 10], 'There are 100 centimetres in 1 metre, so multiply metres by 100.', ['3 m = 300 cm.']);
}

function geometry(id, year) {
  const shapes = [
    ['triangle', 3], ['square', 4], ['pentagon', 5], ['hexagon', 6], ['octagon', 8],
  ];
  const [shape, answer] = pick(year <= 2 ? shapes.slice(0, 2) : shapes);
  return question(id, 'geometry', year, `How many sides does a ${shape} have?`, answer, [answer + 1, answer - 1, answer + 2], 'Count each straight edge around the outside of the shape.', ['A square has 4 sides and 4 corners.']);
}

function patterns(id, year) {
  const start = rand(1, 12);
  const rule = pick(year <= 3 ? [2, 3, 5] : [3, 4, 6, 10]);
  const answer = start + rule * 4;
  return question(id, 'patterns', year, `Complete the pattern: ${start}, ${start + rule}, ${start + rule * 2}, ${start + rule * 3}, ___`, answer, [answer + rule, answer - rule, answer + 1], 'Find the rule by comparing neighbouring numbers, then apply it again.', ['5, 8, 11, ___ adds 3 each time, so the answer is 14.']);
}

function data(id, year) {
  const values = [rand(1, 9), rand(1, 9), rand(1, 9), rand(1, 9)];
  const answer = Math.max(...values);
  return question(id, 'data', year, `Scores were ${values.join(', ')}. What was the highest score?`, answer, [Math.min(...values), values[0] + values[1], answer - 1], 'Data questions often ask you to read, compare or summarise numbers. Highest means the greatest value.', ['From 3, 9, 5, 2, the highest value is 9.']);
}

function chance(id, year) {
  return question(id, 'chance', year, 'A fair coin is tossed. Which result is impossible?', 'Landing on 7', ['Heads', 'Tails', 'Heads or tails'], 'Chance compares possible outcomes. A coin can land heads or tails, but it cannot land on a number.', ['Rolling a 9 on a normal six-sided dice is impossible.']);
}

function integers(id, year) {
  const a = rand(-12, 12);
  const b = rand(-8, 8);
  const answer = a + b;
  return question(id, 'integers', year, `${a} + ${b} = ?`, answer, [answer + 1, answer - 1, -answer], 'Integers include negative numbers. Move right on a number line for positive values and left for negative values.', ['-3 + 5 = 2 because you move 5 steps right from -3.']);
}

function ratios(id, year) {
  const a = rand(2, 6);
  const b = rand(2, 6);
  const scale = rand(2, 5);
  return question(id, 'ratios', year, `A recipe uses ${a} cups flour for ${b} cups milk. If flour is ${a * scale} cups, how much milk is needed?`, b * scale, [b * scale + 1, b * scale - 1, a * scale], 'Ratios scale both parts by the same multiplier.', [`If 2:3 is doubled, it becomes 4:6.`]);
}

function linear(id, year) {
  const x = rand(2, 12);
  const a = rand(2, 6);
  const b = rand(1, 12);
  const total = a * x + b;
  return question(id, 'linear', year, `Solve: ${a}x + ${b} = ${total}`, x, [x + 1, x - 1, total - b], 'Undo the operations in reverse order: subtract the added number, then divide by the number next to x.', [`3x + 4 = 19, so 3x = 15 and x = 5.`]);
}

function pythagoras(id, year) {
  const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
  const [a, b, c] = pick(triples);
  return question(id, 'pythagoras', year, `A right triangle has shorter sides ${a} and ${b}. What is the longest side?`, c, [c + 1, c - 1, a + b], 'For right triangles, a squared plus b squared equals c squared. The longest side is c.', ['For sides 3 and 4: 3^2 + 4^2 = 9 + 16 = 25, so c = 5.']);
}

export function generateCurriculumQuestions({ year, categoryId = 'mixed', count = 15 }) {
  const topics = getTopicsForYear(year);
  const filteredTopics = categoryId === 'mixed'
    ? topics
    : topics.filter(topic => topic.id === categoryId || topic.strand.toLowerCase() === categoryId);
  const usableTopics = filteredTopics.length ? filteredTopics : topics;

  return Array.from({ length: count }, (_, index) => {
    const topic = usableTopics[index % usableTopics.length];
    const builder = TOPIC_BUILDERS[topic.id] || addition;
    return builder(`generated-${Date.now()}-${index}-${topic.id}`, year);
  }).sort(() => Math.random() - 0.5);
}
