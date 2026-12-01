// Word problems for Problem Pathfinder, Kindergarten through Grade 12. Every template builds a fresh
// story each time with new names and numbers.
//
// A problem: { theme, text, ask, a, unit, hints: [], steps: [] }
//   text  the story (html)       ask   the question (html)
//   a     the answer as text ("12", "3/4", "1123.6"); any equal value is accepted
//   unit  shown beside the answer box ("apples", "$", "minutes")
//   hints step-by-step nudges, revealed one at a time
//   steps the worked solution shown after answering

import { randInt, pick, shuffle } from './kit.js';
import { fracText, frS, fr, gcd, lcm, simp } from './mathlib.js';

const NAMES = ['Mia', 'Leo', 'Ava', 'Noah', 'Zoe', 'Mateo', 'Priya', 'Jamal', 'Lena', 'Omar', 'Sofia', 'Kai', 'Aisha', 'Diego', 'Hana', 'Eli', 'Nia', 'Ravi', 'Ivy', 'Malik', 'Elena', 'Theo', 'Amara', 'Jonah', 'Yuki', 'Caleb', 'Rosa', 'Arjun', 'Lucy', 'Femi'];
const two = () => { const [a, b] = shuffle(NAMES); return [a, b]; };
const r2 = n => +(+n).toFixed(6);
const money = n => `$${(+n).toFixed(2)}`;
const c = n => n.toLocaleString('en-US');
const P = (theme, text, ask, a, unit, hints, steps) => ({ theme, text, ask, a: String(a), unit, hints, steps });

export const TEMPLATES = {};
const add = (grades, gen) => grades.forEach(g => (TEMPLATES[g] ||= []).push(gen));

/* ── Kindergarten ── */

add([0], () => {
  const n = pick(NAMES), a = randInt(1, 5), b = randInt(1, 10 - a), f = pick(['🍎 apples', '🐚 shells', '⭐ stickers', '🧸 toys']);
  const [e, w] = f.split(' ');
  return P('Counting on', `${n} has ${a} ${w} ${e.repeat(a)}. A friend gives ${n} ${b} more ${e.repeat(b)}.`, `How many ${w} does ${n} have now?`, a + b, w,
    [`Start with ${a}.`, `Count on ${b} more.`], [`${a} + ${b} = ${a + b}`, `${n} has ${a + b} ${w}.`]);
});
add([0], () => {
  const a = randInt(3, 10), b = randInt(1, a - 1), [w, e, v] = pick([['birds', '🐦', 'fly away'], ['frogs', '🐸', 'hop away'], ['ducks', '🦆', 'swim away'], ['bees', '🐝', 'buzz away']]);
  return P('Taking away', `There are ${a} ${w} on a log. ${e.repeat(a)}<br>Then ${b} ${b === 1 ? `${w.slice(0, -1)} ${v.replace('fly', 'flies').replace('hop', 'hops').replace('swim', 'swims').replace('buzz', 'buzzes')}` : `${w} ${v}`}.`, `How many ${w} are left?`, a - b, w,
    [`Start with ${a}.`, `Take away ${b}.`], [`${a} − ${b} = ${a - b}`, `${a - b} ${w} are left.`]);
});
add([0], () => {
  const n = pick(NAMES), a = randInt(1, 5), b = randInt(1, 5);
  return P('Putting together', `${n} has ${a} red cars 🚗 and ${b} blue cars 🚙.`, 'How many cars are there in all?', a + b, 'cars',
    ['Put the red cars and blue cars together.', `Count all of them: ${a} and ${b}.`], [`${a} + ${b} = ${a + b}`]);
});
add([0, 1], () => {
  const [x, y] = two(); const a = randInt(2, 7), b = randInt(a + 1, 10);
  return P('Comparing', `${x} has ${a} stickers. ${y} has ${b} stickers.`, `How many more stickers does ${y} have than ${x}?`, b - a, 'stickers',
    ['Line the stickers up and compare.', `Count up from ${a} to ${b}.`], [`${b} − ${a} = ${b - a}`, `${y} has ${b - a} more.`]);
});

/* ── Grade 1 ── */

add([1], () => {
  const n = pick(NAMES), a = randInt(3, 8), b = randInt(2, 6), d = randInt(1, 5);
  return P('Beach walk', `${n} finds ${a} shells on the beach. Then ${n} finds ${b} more. On the way home, ${n} finds ${d} more.`, 'How many shells does ' + n + ' have?', a + b + d, 'shells',
    ['There are three groups of shells to add.', `First add ${a} + ${b}.`], [`${a} + ${b} = ${a + b}`, `${a + b} + ${d} = ${a + b + d}`]);
});
add([1], () => {
  const a = randInt(11, 20), b = randInt(3, 9);
  return P('Party balloons', `There were ${a} balloons at the party. 🎈 ${b} of them popped.`, 'How many balloons are left?', a - b, 'balloons',
    ['Popped balloons are taken away.', `Find ${a} − ${b}.`], [`${a} − ${b} = ${a - b}`]);
});
add([1, 2], () => {
  const n = pick(NAMES), have = randInt(4, 11), want = randInt(have + 2, 20);
  return P('Card collection', `${n} has ${have} trading cards. ${n} wants to have ${want} cards.`, `How many more cards does ${n} need?`, want - have, 'cards',
    [`What do you add to ${have} to make ${want}?`, `${have} + ? = ${want}`], [`${want} − ${have} = ${want - have}`, `${n} needs ${want - have} more cards.`]);
});
add([1], () => {
  const a = randInt(2, 7), b = randInt(2, 7), d = randInt(1, 6);
  return P('Crayon box', `A box has ${a} red crayons, ${b} blue crayons and ${d} green crayons.`, 'How many crayons are in the box?', a + b + d, 'crayons',
    ['Add two colors first, then the third.', 'Look for numbers that make 10 to add faster.'], [`${a} + ${b} + ${d} = ${a + b + d}`]);
});

/* ── Grade 2 ── */

add([2], () => {
  const n = pick(NAMES), a = randInt(25, 55), b = randInt(12, 35), d = randInt(10, a + b - 10);
  return P('Marble game', `${n} had ${a} marbles. ${n} won ${b} more in a game, then gave ${d} to a friend.`, `How many marbles does ${n} have now?`, a + b - d, 'marbles',
    ['There are two steps: winning adds, giving away subtracts.', `First find ${a} + ${b}.`], [`${a} + ${b} = ${a + b}`, `${a + b} − ${d} = ${a + b - d}`]);
});
add([2, 3], () => {
  const n = pick(NAMES), p = randInt(3, 9) * 5, e = randInt(2, 8) * 5;
  return P('School store', `${n} buys a pencil for ${p}¢ and an eraser for ${e}¢. ${n} pays with one dollar (100¢).`, 'How much change does ' + n + ' get?', 100 - p - e, '¢',
    ['First find the total cost.', `Then subtract the total from 100¢.`], [`${p}¢ + ${e}¢ = ${p + e}¢`, `100¢ − ${p + e}¢ = ${100 - p - e}¢`]);
});
add([2], () => {
  const a = randInt(45, 95), b = randInt(12, a - 15), d = randInt(5, a - b - 5);
  return P('Craft rope', `A rope is ${a} cm long. Lucy cuts off ${b} cm for a bracelet and ${d} cm for a key chain.`, 'How long is the rope now?', a - b - d, 'cm',
    ['Two pieces are cut off. Subtract both.', `Find ${a} − ${b} first.`], [`${a} − ${b} = ${a - b}`, `${a - b} − ${d} = ${a - b - d} cm`]);
});
add([2], () => {
  const g = randInt(2, 5), e = pick([2, 5, 10]);
  return P('Packing boxes', `There are ${g} boxes. Each box has ${e} crayons.`, 'How many crayons are there in all?', g * e, 'crayons',
    [`Add ${e} again and again, once for each box.`, `${Array(g).fill(e).join(' + ')}`], [`${Array(g).fill(e).join(' + ')} = ${g * e}`]);
});
add([2], () => {
  const a = randInt(20, 45), m = randInt(8, 25);
  return P('Can drive', `Class A collected ${a} cans for the food drive. Class B collected ${m} more cans than Class A.`, 'How many cans did the two classes collect together?', a + a + m, 'cans',
    ['First find how many cans Class B collected.', `Class B: ${a} + ${m}. Then add both classes.`], [`Class B: ${a} + ${m} = ${a + m}`, `Together: ${a} + ${a + m} = ${2 * a + m}`]);
});

/* ── Grade 3 ── */

add([3], () => {
  const p = randInt(3, 6), k = pick([6, 8, 10]), l = randInt(2, 7);
  return P('Juice boxes', `The coach buys ${p} packs of juice boxes with ${k} in each pack, plus ${l} loose juice boxes.`, 'How many juice boxes are there?', p * k + l, 'juice boxes',
    ['Multiply to find the juice boxes in the packs.', `${p} × ${k}, then add the loose ones.`], [`${p} × ${k} = ${p * k}`, `${p * k} + ${l} = ${p * k + l}`]);
});
add([3], () => {
  const f = randInt(3, 9), e = randInt(3, 9), n = pick(NAMES);
  return P('Sharing stickers', `${n} has ${f * e} stickers to share equally among ${f} friends.`, 'How many stickers does each friend get?', e, 'stickers',
    ['Sharing equally means dividing.', `${f * e} ÷ ${f} = ?`], [`${f * e} ÷ ${f} = ${e}`, `Each friend gets ${e}.`]);
});
add([3, 4], () => {
  const n = pick(NAMES), q = randInt(2, 6), pr = randInt(2, 6), pay = pick([20, 30, 40, 50].filter(x => x > q * pr));
  return P('Notebook shopping', `${n} buys ${q} notebooks that cost $${pr} each and pays with a $${pay} bill.`, 'How much change does ' + n + ' get?', pay - q * pr, '$',
    ['First find the cost of all the notebooks.', `${q} × $${pr}, then subtract from $${pay}.`], [`${q} × $${pr} = $${q * pr}`, `$${pay} − $${q * pr} = $${pay - q * pr}`]);
});
add([3], () => {
  const l = randInt(4, 9), w = randInt(3, 7), s = randInt(2, 4);
  return P('Garden plot', `A garden is ${l} meters long and ${w} meters wide. Each square meter needs ${s} seed packets.`, 'How many seed packets are needed?', l * w * s, 'packets',
    ['First find the area of the garden.', `Area = ${l} × ${w}. Then multiply by ${s}.`], [`Area: ${l} × ${w} = ${l * w} square meters`, `${l * w} × ${s} = ${l * w * s} packets`]);
});
add([3, 4], () => {
  const sh = randInt(2, 4), sm = pick([0, 15, 20, 30, 40]), dur = randInt(4, 11) * 5;
  const em = sm + dur, eh = sh + Math.floor(em / 60), emm = em % 60;
  return P('Soccer practice', `Practice starts at ${sh}:${String(sm).padStart(2, '0')} and ends at ${eh}:${String(emm).padStart(2, '0')}.`, 'How many minutes long is practice?', dur, 'minutes',
    ['Count up to the next hour first, if you need to.', 'Then count the minutes after the hour.'], [`From ${sh}:${String(sm).padStart(2, '0')} to ${eh}:${String(emm).padStart(2, '0')} is ${dur} minutes.`]);
});
add([3], () => {
  const d = pick([2, 3, 4, 6]), k = randInt(3, 8);
  return P('Walking to school', `There are ${d * k} students in a class. ${fr(1, d)} of them walk to school.`, 'How many students walk?', k, 'students',
    [`${fr(1, d)} means split into ${d} equal groups.`, `${d * k} ÷ ${d} = ?`], [`${d * k} ÷ ${d} = ${k}`, `${k} students walk.`]);
});

/* ── Grade 4 ── */

add([4], () => {
  const r = randInt(12, 28), s = randInt(14, 32), t = randInt(50, r * s - 20);
  return P('Movie theater', `A theater has ${r} rows with ${s} seats in each row. ${c(t)} seats are taken.`, 'How many seats are empty?', r * s - t, 'seats',
    ['First find the total number of seats.', `${r} × ${s}, then subtract the taken seats.`], [`${r} × ${s} = ${c(r * s)} seats`, `${c(r * s)} − ${c(t)} = ${c(r * s - t)} empty`]);
});
add([4, 5], () => {
  const cap = pick([24, 30, 36, 40, 45]), n = randInt(cap * 2 + 1, cap * 6 - 1);
  const buses = Math.ceil(n / cap);
  return P('Field trip', `${n} students are going on a field trip. Each bus holds ${cap} students.`, 'How many buses are needed so everyone can go?', buses, 'buses',
    [`Divide ${n} by ${cap}.`, 'If there is a remainder, those students still need a seat.'], [`${n} ÷ ${cap} = ${Math.floor(n / cap)} R${n % cap}`, n % cap ? `The ${n % cap} leftover students need one more bus: ${buses} buses.` : `${buses} buses.`]);
});
add([4], () => {
  const d = pick([6, 8, 10, 12]), a = randInt(1, d / 2), b = randInt(1, d - a - 1), n = pick(NAMES);
  return P('Running log', `${n} ran ${fr(a, d)} of a mile in the morning and ${fr(b, d)} of a mile after school.`, 'How far did ' + n + ' run in all? (Write a fraction.)', fracText(a + b, d), 'mile',
    ['The denominators are the same.', 'Add the numerators and keep the denominator.'], [`${fr(a, d)} + ${fr(b, d)} = ${fr(a + b, d)}${gcd(a + b, d) > 1 ? ` = ${frS(a + b, d)}` : ''} mile`]);
});
add([4], () => {
  const ft = randInt(2, 7), inch = randInt(1, 11);
  return P('Measuring', `A shelf is ${ft} feet ${inch} inches long. (1 foot = 12 inches.)`, 'How long is the shelf in inches?', ft * 12 + inch, 'inches',
    ['Change the feet to inches first.', `${ft} × 12, then add ${inch}.`], [`${ft} × 12 = ${ft * 12} inches`, `${ft * 12} + ${inch} = ${ft * 12 + inch} inches`]);
});
add([4], () => {
  const [x, y] = two(), a = randInt(5, 15), m = randInt(3, 6);
  return P('Stamp collections', `${x} has ${a} stamps. ${y} has ${m} times as many stamps as ${x}.`, 'How many stamps do they have together?', a + a * m, 'stamps',
    [`"${m} times as many" means multiply.`, `${y}: ${a} × ${m}. Then add ${x}'s stamps.`], [`${y}: ${a} × ${m} = ${a * m}`, `Together: ${a} + ${a * m} = ${a + a * m}`]);
});
add([4, 5], () => {
  const l = randInt(10, 25), w = randInt(4, l - 2);
  return P('Fencing a pen', `A rectangular dog pen has a perimeter of ${2 * (l + w)} feet. Its length is ${l} feet.`, 'How wide is the pen?', w, 'feet',
    ['Perimeter = 2 × length + 2 × width.', `Subtract both lengths from the perimeter, then halve what's left.`], [`${2 * (l + w)} − 2 × ${l} = ${2 * w}`, `${2 * w} ÷ 2 = ${w} feet`]);
});

/* ── Grade 5 ── */

add([5], () => {
  const n = pick(NAMES), q = randInt(2, 4), s = randInt(350, 795) / 100, d = randInt(120, 260) / 100;
  const tot = r2(q * s + d), pay = tot < 20 ? 20 : 50;
  return P('Lunch run', `${n} buys ${q} sandwiches for ${money(s)} each and a drink for ${money(d)}, and pays with a $${pay} bill.`, 'How much change, in dollars?', r2(pay - tot), '$',
    ['Find the cost of the sandwiches, then add the drink.', `Subtract the total from $${pay}.`], [`${q} × ${money(s)} = ${money(q * s)}`, `${money(q * s)} + ${money(d)} = ${money(tot)}`, `$${pay} − ${money(tot)} = ${money(pay - tot)}`]);
});
add([5], () => {
  const [a, b] = pick([[3, 4], [2, 3], [5, 6], [7, 8], [4, 5]]), [x, y] = pick([[1, 3], [1, 2], [1, 4], [1, 6]]);
  if (x / y >= a / b) return TEMPLATES[5][0]();
  const L = lcm(b, y), n = a * (L / b) - x * (L / y);
  return P('Pizza night', `There was ${fr(a, b)} of a pizza left. Jonah ate ${fr(x, y)} of a whole pizza.`, 'How much of the pizza is left now? (Write a fraction.)', fracText(n, L), 'pizza',
    ['Rewrite both fractions with a common denominator.', `Use ${L} as the common denominator.`], [`${fr(a, b)} = ${fr(a * (L / b), L)} and ${fr(x, y)} = ${fr(x * (L / y), L)}`, `${fr(a * (L / b), L)} − ${fr(x * (L / y), L)} = ${frS(n, L)}`]);
});
add([5], () => {
  const l = randInt(6, 15), w = randInt(3, 8), h = randInt(3, 8), have = randInt(10, l * w * h - 10);
  return P('Cube box', `A box is ${l} cm long, ${w} cm wide and ${h} cm tall. Ivy has already put ${have} one-centimeter cubes inside.`, 'How many more cubes will fill the box?', l * w * h - have, 'cubes',
    ['Find the volume: length × width × height.', 'Subtract the cubes already inside.'], [`${l} × ${w} × ${h} = ${l * w * h} cubes fill the box`, `${l * w * h} − ${have} = ${l * w * h - have}`]);
});
add([5, 6], () => {
  const p = randInt(3, 9), k = pick([3, 4, 6, 8]);
  return P('Pizza slices', `Each of ${p} pizzas is cut into slices that are ${fr(1, k)} of a pizza.`, 'How many slices are there?', p * k, 'slices',
    [`How many ${fr(1, k)} pieces fit in one pizza?`, `${p} ÷ ${fr(1, k)} = ${p} × ${k}`], [`Each pizza has ${k} slices.`, `${p} × ${k} = ${p * k} slices`]);
});
add([5], () => {
  const km = pick([1.5, 2.5, 3.2, 4.5, 1.8]), days = randInt(3, 7), n = pick(NAMES);
  return P('Training run', `${n} runs ${km} km every day for ${days} days. (1 km = 1,000 m.)`, 'How many meters does ' + n + ' run in all?', r2(km * days * 1000), 'm',
    ['Find the total kilometers first.', 'Multiply by 1,000 to change km to m.'], [`${km} × ${days} = ${r2(km * days)} km`, `${r2(km * days)} × 1,000 = ${c(r2(km * days * 1000))} m`]);
});
add([5, 6], () => {
  const [a, b] = pick([[2, 3], [3, 4], [1, 2], [3, 5]]), [x, y] = pick([[3, 4], [1, 2], [2, 3], [1, 3]]);
  return P('Baking', `A recipe needs ${fr(x, y)} cup of sugar. Amara makes ${fr(a, b)} of the recipe.`, 'How many cups of sugar does she need? (Write a fraction.)', fracText(a * x, b * y), 'cup',
    [`"${fr(a, b)} of" means multiply.`, 'Multiply the numerators, then the denominators.'], [`${fr(a, b)} × ${fr(x, y)} = ${fr(a * x, b * y)}${gcd(a * x, b * y) > 1 ? ` = ${frS(a * x, b * y)}` : ''} cup`]);
});

/* ── Grade 6 ── */

add([6], () => {
  const lb = pick([4, 5, 8, 10]), u = randInt(2, 6), n = randInt(3, 15);
  return P('Farmers market', `${lb} pounds of apples cost $${lb * u}.`, `At the same price, how much do ${n} pounds cost?`, n * u, '$',
    ['Find the unit rate: the price of 1 pound.', `$${lb * u} ÷ ${lb}, then multiply by ${n}.`], [`$${lb * u} ÷ ${lb} = $${u} per pound`, `${n} × $${u} = $${n * u}`]);
});
add([6], () => {
  const q = pick([20, 25, 40, 50]), p = pick([70, 75, 80, 85, 90, 95].filter(x => (q * x) % 100 === 0));
  return P('Test day', `A test has ${q} questions. Ravi got ${p}% of them right.`, 'How many questions did Ravi get wrong?', q - (q * p) / 100, 'questions',
    [`${p}% right means ${100 - p}% wrong.`, `Find ${p}% of ${q} and subtract, or find ${100 - p}% of ${q}.`], [`${p}% of ${q} = ${(q * p) / 100} right`, `${q} − ${(q * p) / 100} = ${q - (q * p) / 100} wrong`]);
});
add([6, 7], () => {
  const [a, b] = pick([[3, 5], [2, 3], [4, 5], [3, 4], [5, 7]]), k = randInt(3, 8);
  return P('Club members', `The ratio of boys to girls in a club is ${a} : ${b}. There are ${(a + b) * k} members.`, 'How many girls are in the club?', b * k, 'girls',
    [`Each "group" has ${a} boys and ${b} girls, so ${a + b} members.`, `How many groups of ${a + b} fit in ${(a + b) * k}?`], [`${(a + b) * k} ÷ ${a + b} = ${k} groups`, `${k} × ${b} = ${b * k} girls`]);
});
add([6], () => {
  const b = randInt(2, 8) * 2, h = randInt(3, 12), pr = randInt(2, 9);
  return P('Sail fabric', `A triangular sail has a base of ${b} m and a height of ${h} m. Fabric costs $${pr} per square meter.`, 'How much does the fabric cost?', (b * h / 2) * pr, '$',
    ['Area of a triangle = ½ × base × height.', `Multiply the area by $${pr}.`], [`½ × ${b} × ${h} = ${b * h / 2} m²`, `${b * h / 2} × $${pr} = $${(b * h / 2) * pr}`]);
});
add([6, 7], () => {
  const t = randInt(4, 6), x = randInt(6, 25), fee = randInt(2, 9);
  return P('Concert tickets', `${t} concert tickets plus a $${fee} service fee cost $${t * x + fee} in all.`, 'How much is one ticket?', x, '$',
    [`Write an equation: ${t}x + ${fee} = ${t * x + fee}.`, `Subtract the fee, then divide by ${t}.`], [`${t}x = ${t * x + fee} − ${fee} = ${t * x}`, `x = ${t * x} ÷ ${t} = $${x}`]);
});
add([6], () => {
  const m = randInt(72, 92), d = shuffle([-6, -2, 3, 5, 0, 4, -4, 1]).slice(0, 3);
  const s = d.reduce((a, b) => a + b, 0), scores = [...d.map(x => m + x), m - s];
  return P('Quiz scores', `Elena's quiz scores are ${scores.join(', ')}.`, 'What is her mean (average) score?', m, 'points',
    ['Add all the scores.', `Divide the total by ${scores.length}.`], [`${scores.join(' + ')} = ${m * 4}`, `${m * 4} ÷ 4 = ${m}`]);
});

/* ── Grade 7 ── */

add([7], () => {
  const meal = randInt(4, 12) * 10, tax = pick([5, 8, 10]), tip = pick([15, 20]);
  const total = r2(meal * (1 + tax / 100) + meal * tip / 100);
  return P('Dinner bill', `A family's dinner costs ${money(meal)}. Sales tax is ${tax}%, and they leave a ${tip}% tip on the price before tax.`, 'What is the total they pay, in dollars?', total, '$',
    [`Find the tax: ${tax}% of ${money(meal)}.`, `Find the tip: ${tip}% of ${money(meal)}. Add all three.`], [`Tax: ${money(meal * tax / 100)}`, `Tip: ${money(meal * tip / 100)}`, `${money(meal)} + ${money(meal * tax / 100)} + ${money(meal * tip / 100)} = ${money(total)}`]);
});
add([7], () => {
  const sc = pick([10, 20, 25, 50]), cm = randInt(12, 98) / 10;
  return P('Road trip map', `On a map, 1 cm stands for ${sc} km. Two cities are ${cm} cm apart on the map.`, 'How far apart are the cities, in km?', r2(cm * sc), 'km',
    ['Each centimeter on the map is ' + sc + ' km.', `Multiply ${cm} by ${sc}.`], [`${cm} × ${sc} = ${r2(cm * sc)} km`]);
});
add([7], () => {
  const t = -randInt(3, 15), up = randInt(8, 25), down = randInt(4, 20);
  const f = t + up - down;
  return P('Cold morning', `At sunrise it was ${t < 0 ? '−' : ''}${Math.abs(t)}°F. By noon the temperature rose ${up}°. By night it fell ${down}°.`, 'What was the temperature at night?', f, '°F',
    ['Rising adds; falling subtracts.', `${t < 0 ? '−' : ''}${Math.abs(t)} + ${up}, then − ${down}.`], [`${t < 0 ? '−' : ''}${Math.abs(t)} + ${up} = ${t + up}`, `${t + up} − ${down} = ${f < 0 ? '−' : ''}${Math.abs(f)}°F`]);
});
add([7, 8], () => {
  const base = pick([35, 45, 50, 60, 75]), rate = pick([25, 30, 40, 55]), h = randInt(2, 6);
  return P('Plumber bill', `A plumber charges a $${base} visit fee plus $${rate} per hour. The bill came to $${base + rate * h}.`, 'How many hours did the plumber work?', h, 'hours',
    [`Equation: ${base} + ${rate}h = ${base + rate * h}.`, `Subtract ${base}, then divide by ${rate}.`], [`${rate}h = ${base + rate * h} − ${base} = ${rate * h}`, `h = ${rate * h} ÷ ${rate} = ${h} hours`]);
});
add([7], () => {
  const d = pick([0.5, 0.6, 0.7, 0.8]), turns = pick([50, 100, 200]);
  const dist = Math.round(3.14 * d * turns);
  return P('Bike wheel', `A bike wheel has a diameter of ${d} m. It turns ${turns} times. Use π ≈ 3.14.`, 'How far does the bike travel, to the nearest meter?', dist, 'm',
    ['One turn covers the circumference: π × diameter.', `Multiply the circumference by ${turns}.`], [`C = 3.14 × ${d} = ${r2(3.14 * d)} m`, `${r2(3.14 * d)} × ${turns} = ${r2(3.14 * d * turns)} ≈ ${dist} m`]);
});
add([7], () => {
  const r = randInt(2, 6), b = randInt(2, 8), t = r + b;
  return P('Marble draw', `A bag has ${r} red and ${b} blue marbles. Kai picks a marble, puts it back, and picks again.`, 'What is the probability both picks are red? (Write a fraction.)', fracText(r * r, t * t), '',
    [`P(red) on one pick is ${fr(r, t)}.`, 'The picks are independent, so multiply.'], [`${fr(r, t)} × ${fr(r, t)} = ${fr(r * r, t * t)}${gcd(r * r, t * t) > 1 ? ` = ${frS(r * r, t * t)}` : ''}`]);
});
add([7, 8], () => {
  const p = pick([200, 400, 500, 800, 1000, 1500]), rate = pick([2, 3, 4, 5, 6]), y = randInt(2, 6);
  return P('Savings account', `Sofia puts $${c(p)} in a savings account that earns ${rate}% simple interest per year.`, `How much interest does she earn in ${y} years?`, (p * rate * y) / 100, '$',
    ['Simple interest = principal × rate × time.', `${c(p)} × ${rate / 100} × ${y}`], [`$${c(p)} × ${rate / 100} = $${(p * rate) / 100} per year`, `$${(p * rate) / 100} × ${y} = $${(p * rate * y) / 100}`]);
});

/* ── Grade 8 ── */

add([8], () => {
  const fee = pick([20, 25, 30, 50]), m = pick([12, 15, 18, 20, 25]), months = randInt(4, 12);
  return P('Gym membership', `A gym charges a $${fee} sign-up fee and $${m} per month.`, `After how many months will the total cost be $${fee + m * months}?`, months, 'months',
    [`Cost = ${fee} + ${m}m.`, `Solve ${fee} + ${m}m = ${fee + m * months}.`], [`${m}m = ${fee + m * months} − ${fee} = ${m * months}`, `m = ${months} months`]);
});
add([8, 9], () => {
  const a = pick([8, 10, 12]), k = pick([4, 5, 6]), adults = randInt(10, 40), kids = randInt(10, 40);
  return P('School play', `Adult tickets cost $${a} and child tickets cost $${k}. ${adults + kids} tickets were sold for $${c(a * adults + k * kids)}.`, 'How many adult tickets were sold?', adults, 'tickets',
    [`Let x = adult tickets, so ${adults + kids} − x are child tickets.`, `${a}x + ${k}(${adults + kids} − x) = ${a * adults + k * kids}`], [`${a}x + ${k * (adults + kids)} − ${k}x = ${a * adults + k * kids}`, `${a - k}x = ${a * adults + k * kids - k * (adults + kids)}`, `x = ${adults}`]);
});
add([8], () => {
  const [a, b, h] = pick([[5, 12, 13], [6, 8, 10], [9, 12, 15], [8, 15, 17]]);
  return P('Ladder', `A ${h}-foot ladder leans against a wall. Its foot is ${a} feet from the wall.`, 'How high up the wall does the ladder reach?', b, 'feet',
    ['The ladder is the hypotenuse of a right triangle.', `${a}² + h² = ${h}²`], [`h² = ${h * h} − ${a * a} = ${b * b}`, `h = √${b * b} = ${b} feet`]);
});
add([8], () => {
  const t1 = randInt(1, 3), v = pick([45, 50, 55, 60, 65]), t2 = t1 + randInt(2, 4);
  return P('Highway trip', `After ${t1} hour${t1 > 1 ? 's' : ''}, a car has gone ${t1 * v} miles. After ${t2} hours it has gone ${t2 * v} miles.`, 'What is its speed in miles per hour (the slope)?', v, 'mph',
    ['Slope = change in distance ÷ change in time.', `(${t2 * v} − ${t1 * v}) ÷ (${t2} − ${t1})`], [`${t2 * v - t1 * v} ÷ ${t2 - t1} = ${v} mph`]);
});
add([8, 9], () => {
  const s = pick([25, 50, 100]), h = randInt(3, 7);
  return P('Bacteria lab', `A lab sample starts with ${s} bacteria. The number doubles every hour.`, `How many bacteria are there after ${h} hours?`, s * 2 ** h, 'bacteria',
    ['Doubling each hour means multiply by 2 each hour.', `${s} × 2<sup>${h}</sup>`], [`2<sup>${h}</sup> = ${2 ** h}`, `${s} × ${2 ** h} = ${c(s * 2 ** h)}`]);
});
add([8, 10], () => {
  const r = randInt(2, 5), h = randInt(4, 12);
  const v = Math.round(3.14 * r * r * h);
  return P('Water tank', `A cylindrical tank has a radius of ${r} ft and a height of ${h} ft. Use π ≈ 3.14.`, 'What is its volume, to the nearest cubic foot?', v, 'ft³',
    ['V = πr²h.', `3.14 × ${r}² × ${h}`], [`${r}² = ${r * r}`, `3.14 × ${r * r} × ${h} = ${r2(3.14 * r * r * h)} ≈ ${v} ft³`]);
});

/* ── Grade 9 · Algebra 1 ── */

add([9], () => {
  const lo = pick([8, 9, 10]), hi = lo + pick([4, 5, 6]), tot = pick([20, 30, 40]);
  const x = randInt(Math.ceil(tot * 0.2), Math.floor(tot * 0.8)); // pounds of cheap coffee
  const avg = (lo * x + hi * (tot - x)) / tot;
  if (Math.abs(avg * 100 - Math.round(avg * 100)) > 1e-6) return TEMPLATES[9][1]();
  return P('Coffee blend', `A café mixes coffee worth $${lo}/lb with coffee worth $${hi}/lb to make ${tot} lb of a blend worth $${avg.toFixed(2)}/lb.`, `How many pounds of the $${lo} coffee are used?`, x, 'lb',
    [`Let x = pounds at $${lo}; then ${tot} − x pounds at $${hi}.`, `${lo}x + ${hi}(${tot} − x) = ${avg.toFixed(2)} × ${tot}`], [`${lo}x + ${hi * tot} − ${hi}x = ${r2(avg * tot)}`, `−${hi - lo}x = ${r2(avg * tot - hi * tot)}`, `x = ${x} lb`]);
});
add([9], () => {
  const n = randInt(15, 60), sum = 3 * n + 3;
  return P('Consecutive numbers', 'Three consecutive integers add up to ' + sum + '.', 'What is the largest of the three?', n + 2, '',
    ['Call them n, n + 1 and n + 2.', `n + (n + 1) + (n + 2) = ${sum}, so 3n + 3 = ${sum}.`], [`3n = ${sum - 3}, n = ${n}`, `The numbers are ${n}, ${n + 1}, ${n + 2}. Largest: ${n + 2}.`]);
});
add([9], () => {
  const v = 16 * randInt(2, 6);
  return P('Rocket launch', `A model rocket's height in feet after t seconds is h = −16t² + ${v}t.`, 'After how many seconds does it land (h = 0 again)?', v / 16, 'seconds',
    ['Set h = 0 and factor out t.', `t(−16t + ${v}) = 0`], [`t = 0 (launch) or −16t + ${v} = 0`, `t = ${v} ÷ 16 = ${v / 16} seconds`]);
});
add([9, 10], () => {
  const w = randInt(4, 12), d = randInt(2, 6);
  return P('Patio plan', `A rectangular patio is ${d} m longer than it is wide. Its area is ${w * (w + d)} m².`, 'How wide is the patio?', w, 'm',
    [`Let the width be w. Then w(w + ${d}) = ${w * (w + d)}.`, `Rewrite as w² + ${d}w − ${w * (w + d)} = 0 and factor.`], [`(w − ${w})(w + ${w + d}) = 0`, `Width can't be negative, so w = ${w} m.`]);
});
add([9], () => {
  const base = pick([25, 30, 35, 40]), per = pick([0.05, 0.1, 0.2, 0.25]), budget = base + randInt(8, 30);
  const max = Math.floor(r2((budget - base) / per));
  return P('Phone plan', `A phone plan costs $${base} per month plus ${money(per)} per text. Diego can spend at most $${budget}.`, 'What is the greatest number of texts he can send?', max, 'texts',
    [`Inequality: ${base} + ${per}t ≤ ${budget}.`, `Subtract ${base}, then divide by ${per}.`], [`${per}t ≤ ${budget - base}`, `t ≤ ${r2((budget - base) / per)}, so at most ${max} texts.`]);
});
add([9, 10], () => {
  const [a, b] = pick([[3, 6], [4, 12], [2, 3], [6, 12], [3, 4], [10, 15]]);
  const t = (a * b) / (a + b);
  return P('Filling the pool', `Pipe A can fill a pool in ${a} hours. Pipe B can fill it in ${b} hours.`, 'Working together, how many hours do they take? (A fraction is fine.)', fracText(a * b, a + b), 'hours',
    [`Each hour, A fills ${fr(1, a)} of the pool and B fills ${fr(1, b)}.`, `Together they fill ${fr(1, a)} + ${fr(1, b)} per hour. Flip it to get the time.`], [`${fr(1, a)} + ${fr(1, b)} = ${frS(a + b, a * b)} per hour`, `Time = ${frS(a * b, a + b)}${Number.isInteger(t) ? '' : ` ≈ ${t.toFixed(2)}`} hours`]);
});

/* ── Grade 10 · Geometry ── */

add([10], () => {
  const p = pick([4, 5, 6]), s = pick([3, 4, 5, 6].filter(x => x !== p)), k = randInt(3, 7);
  return P('Shadow height', `A ${p}-foot post casts a ${s}-foot shadow. At the same time, a tree casts a ${s * k}-foot shadow.`, 'How tall is the tree?', p * k, 'feet',
    ['The sun makes similar triangles: height ÷ shadow is the same for both.', `${fr(p, s)} = ${fr('h', s * k)}`], [`h = ${p} × ${s * k} ÷ ${s} = ${p * k} feet`]);
});
add([10], () => {
  const [a, b, h] = pick([[9, 12, 15], [6, 8, 10], [5, 12, 13], [12, 16, 20], [8, 15, 17]]), n = pick(NAMES);
  return P('Hiking', `${n} hikes ${a} km north, then ${b} km east.`, 'How far is ' + n + ' from the start in a straight line?', h, 'km',
    ['The path makes a right triangle.', `d² = ${a}² + ${b}²`], [`d² = ${a * a} + ${b * b} = ${h * h}`, `d = ${h} km`]);
});
add([10], () => {
  const n = pick([5, 6, 8, 9, 10, 12, 15, 18]), ang = 180 - 360 / n;
  return P('Tile design', `A tile is a regular polygon. Each of its interior angles measures ${ang}°.`, 'How many sides does it have?', n, 'sides',
    [`Each exterior angle is 180° − ${ang}° = ${180 - ang}°.`, 'Exterior angles of any polygon add up to 360°.'], [`360 ÷ ${180 - ang} = ${n} sides`]);
});
add([10], () => {
  const h = randInt(3, 12) * 2;
  return P('Wheelchair ramp', `A straight ramp rises at a 30° angle and is ${h} feet long.`, 'How high does the ramp rise?', h / 2, 'feet',
    ['sin 30° = opposite ÷ hypotenuse = ½.', `height = ${h} × sin 30°`], [`${h} × ½ = ${h / 2} feet`]);
});
add([10], () => {
  const w = pick([4, 6, 8, 10]), l = randInt(8, 16);
  const area = Math.round(l * w + 0.5 * 3.14 * (w / 2) ** 2);
  return P('Rug design', `A rug is a ${l} ft by ${w} ft rectangle with a half circle on one ${w}-foot end. Use π ≈ 3.14.`, 'What is its area, to the nearest square foot?', area, 'ft²',
    [`Rectangle: ${l} × ${w}. Half circle: ½πr² with r = ${w / 2}.`, 'Add the two areas.'], [`Rectangle: ${l * w} ft²`, `Half circle: ½ × 3.14 × ${w / 2}² = ${r2(0.5 * 3.14 * (w / 2) ** 2)} ft²`, `Total ≈ ${area} ft²`]);
});

/* ── Grade 11 · Algebra 2 ── */

add([11], () => {
  const p = pick([1000, 2000, 2500, 5000]), r = pick([3, 4, 5, 6]), y = pick([2, 3]);
  const A = Math.round(p * (1 + r / 100) ** y * 100) / 100;
  return P('Compound interest', `Hana invests $${c(p)} at ${r}% interest compounded once a year.`, `How much is in the account after ${y} years, to the nearest cent?`, A, '$',
    ['A = P(1 + r)<sup>t</sup>.', `${c(p)} × ${1 + r / 100}<sup>${y}</sup>`], [`${1 + r / 100}<sup>${y}</sup> = ${r2((1 + r / 100) ** y)}`, `${c(p)} × ${r2((1 + r / 100) ** y)} = ${money(A)}`]);
});
add([11], () => {
  const f = pick([2, 3]), every = pick([2, 3, 4, 5]), k = f === 2 ? randInt(3, 6) : randInt(2, 4);
  return P('Growing culture', `A culture ${f === 2 ? 'doubles' : 'triples'} every ${every} hours.`, `How many hours until it is ${f ** k} times its starting size?`, every * k, 'hours',
    [`${f ** k} = ${f}<sup>n</sup>. Find n.`, `Each ${f === 2 ? 'doubling' : 'tripling'} takes ${every} hours.`], [`${f}<sup>${k}</sup> = ${f ** k}, so n = ${k}`, `${k} × ${every} = ${every * k} hours`]);
});
add([11], () => {
  const a = pick([2, 4, 5, 10]), p = randInt(8, 30), b = 2 * a * p;
  return P('Best price', `A shop's weekly revenue is R = −${a}p² + ${b}p dollars, where p is the price in dollars.`, 'What price gives the most revenue?', p, '$',
    ['The maximum of a downward parabola is at its vertex.', 'p = −b ÷ (2a)'], [`p = −${b} ÷ (2 × −${a}) = ${p}`, `A price of $${p} maximizes revenue.`]);
});
add([11], () => {
  const a = randInt(12, 30), d = randInt(1, 4), n = randInt(10, 25);
  const S = (n * (2 * a + (n - 1) * d)) / 2;
  return P('Stadium seats', `The first row of a section has ${a} seats, and each row after has ${d} more seat${d > 1 ? 's' : ''} than the row before. There are ${n} rows.`, 'How many seats are in the section?', S, 'seats',
    [`Last row: ${a} + (${n} − 1) × ${d}.`, 'Sum = rows × (first + last) ÷ 2.'], [`Last row: ${a + (n - 1) * d} seats`, `${n} × (${a} + ${a + (n - 1) * d}) ÷ 2 = ${c(S)}`]);
});
add([11], () => {
  const [num, den] = pick([[2, 3], [1, 2], [3, 4]]), k = pick([3, 4]), h0 = den ** k * randInt(1, 3);
  const h = (h0 * num ** k) / den ** k;
  return P('Bouncing ball', `A ball is dropped from ${h0} ft. Each bounce reaches ${fr(num, den)} of the previous height.`, `How high does it rise after bounce ${k}?`, h, 'ft',
    [`Multiply by ${fr(num, den)} once per bounce.`, `${h0} × (${fr(num, den)})<sup>${k}</sup>`], [`(${fr(num, den)})<sup>${k}</sup> = ${fr(num ** k, den ** k)}`, `${h0} × ${fr(num ** k, den ** k)} = ${h} ft`]);
});
add([11], () => {
  const s1 = pick([40, 45, 50, 60, 72]), t1 = pick([2, 3, 4, 5, 6]), s2 = pick([30, 36, 40, 48, 60, 80, 90, 120].filter(x => x !== s1 && (s1 * t1) % x === 0));
  if (!s2) return TEMPLATES[11][0]();
  return P('Travel time', `The time for a trip varies inversely with speed. At ${s1} mph the trip takes ${t1} hours.`, `How many hours does it take at ${s2} mph?`, (s1 * t1) / s2, 'hours',
    ['Inverse variation: speed × time stays the same.', `${s1} × ${t1} = ${s1 * t1}`], [`time = ${s1 * t1} ÷ ${s2} = ${(s1 * t1) / s2} hours`]);
});

/* ── Grade 12 · Precalculus, Calculus, Statistics ── */

add([12], () => {
  const F = pick([200, 400, 600, 800, 1000, 1200]);
  return P('River pasture', `A farmer has ${c(F)} m of fence to enclose a rectangle beside a river. No fence is needed along the river.`, 'What is the largest area she can enclose?', (F * F) / 8, 'm²',
    [`Sides: x, x and ${F} − 2x. Area A = x(${F} − 2x).`, `Set A′ = ${F} − 4x = 0.`], [`x = ${F / 4} m, the long side = ${F / 2} m`, `A = ${F / 4} × ${F / 2} = ${c((F * F) / 8)} m²`]);
});
add([12], () => {
  const a = randInt(1, 3), b = randInt(3, 9), cc = randInt(1, 12), t = randInt(1, 5);
  const v = 3 * a * t * t - 2 * b * t + cc;
  return P('Particle motion', `A particle's position is s(t) = ${a === 1 ? '' : a}t³ − ${b}t² + ${cc}t meters after t seconds.`, `What is its velocity at t = ${t}?`, v, 'm/s',
    ['Velocity is the derivative of position.', `s′(t) = ${3 * a}t² − ${2 * b}t + ${cc}`], [`s′(${t}) = ${3 * a}(${t * t}) − ${2 * b}(${t}) + ${cc}`, `= ${v} m/s`]);
});
add([12], () => {
  const hl = pick([3, 5, 8, 10, 12]), n = randInt(2, 5), m0 = 2 ** n * randInt(2, 8);
  return P('Half-life', `A substance has a half-life of ${hl} years. A sample starts at ${m0} g.`, `How much is left after ${hl * n} years?`, m0 / 2 ** n, 'g',
    [`${hl * n} years is ${n} half-lives.`, `Halve ${m0} ${n} times.`], [`${m0} × (½)<sup>${n}</sup> = ${m0} ÷ ${2 ** n} = ${m0 / 2 ** n} g`]);
});
add([12], () => {
  const n = randInt(7, 15), r = pick([2, 3]);
  let p = 1; for (let i = 0; i < r; i++) p *= n - i;
  return P('Club officers', `A club with ${n} members chooses a president, a vice president${r === 3 ? ' and a treasurer' : ''}. No one holds two jobs.`, 'How many different ways can they be chosen?', p, 'ways',
    ['Order matters, because the jobs are different.', `${n} choices for president, then ${n - 1} for VP${r === 3 ? `, then ${n - 2}` : ''}.`], [`${Array.from({ length: r }, (_, i) => n - i).join(' × ')} = ${c(p)}`]);
});
add([12], () => {
  const n = pick([3, 4, 5]), k = randInt(1, n - 1);
  let C = 1; for (let i = 0; i < k; i++) C = (C * (n - i)) / (i + 1);
  return P('Coin flips', `A fair coin is flipped ${n} times.`, `What is the probability of exactly ${k} heads? (Write a fraction.)`, fracText(C, 2 ** n), '',
    [`There are 2<sup>${n}</sup> = ${2 ** n} equally likely outcomes.`, `Count the ways to choose which ${k} flips are heads: C(${n}, ${k}).`], [`C(${n}, ${k}) = ${C}`, `${fr(C, 2 ** n)}${gcd(C, 2 ** n) > 1 ? ` = ${frS(C, 2 ** n)}` : ''}`]);
});
add([12], () => {
  const m = randInt(1, 4), b = randInt(0, 6), T = randInt(2, 6);
  return P('Distance from speed', `A cart's velocity is v(t) = ${m === 1 ? '' : m}t${b ? ` + ${b}` : ''} m/s.`, `How far does it travel from t = 0 to t = ${T} seconds?`, (m * T * T) / 2 + b * T, 'm',
    ['Distance is the integral of velocity.', `∫₀<sup>${T}</sup> (${m === 1 ? '' : m}t${b ? ` + ${b}` : ''}) dt`], [`Antiderivative: ${m === 1 ? '' : fr(m, 2)}t²${b ? ` + ${b}t` : ''}`, `At ${T}: ${(m * T * T) / 2 + b * T} m`]);
});
add([12], () => {
  const d = pick([4, 5, 10]), win = pick([10, 20, 15]), lose = pick([1, 2, 3]);
  const ev = r2(win / d - (lose * (d - 1)) / d);
  return P('Carnival game', `A carnival game costs nothing to play. You win $${win} with probability ${fr(1, d)}; otherwise you lose $${lose}.`, 'What is the expected value of one play, in dollars?', ev, '$',
    ['Expected value = Σ (value × probability).', `${win} × ${fr(1, d)} + (−${lose}) × ${fr(d - 1, d)}`], [`${r2(win / d)} − ${r2((lose * (d - 1)) / d)} = ${ev}`, ev >= 0 ? 'On average you gain that much per play.' : 'On average you lose that much per play.']);
});

export const problemsFor = g => TEMPLATES[g] || [];
export const makeProblem = g => pick(problemsFor(g))();

// Typed answers may include $, ¢, commas or a trailing unit word.
export const cleanAnswer = s => String(s).replace(/[$¢,]/g, '').replace(/\s*[a-zA-Z°²³%]+\.?$/, '').trim();
