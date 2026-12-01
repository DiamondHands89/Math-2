# Problem Pathfinder

Every word problem is a trail. Find your way to the answer.

A learning game from **Diamond Hands Development**, playable in any browser on phone, tablet or desktop, and
listed under **Learning** in Diamond Hub.

Multi-step word problems for every grade. Each expedition is five story problems (shopping trips, field
trips, science labs, business plans) built fresh every time with new names and numbers, from adding shells in
Kindergarten to optimization, half-lives and expected value in Grade 12.

- Up to three **trail hints** per problem break it into steps.
- Two tries per problem. A first try with no hints earns full trail points; hints and second tries earn less.
- Every problem ends with a **worked solution**.
- Five expeditions reach a summit. The field journal keeps your last 40 solved problems.

Problems come from `js/problems.js` (88 templates across K–12). Answers accept whole numbers, decimals, fractions
and negatives, with or without $ signs and units.

## Run it

```
python3 -m http.server 8000      # then open http://localhost:8000
```

Any static file server works. Opening `index.html` straight from disk won't work, because browsers block
JavaScript modules on `file://` URLs. There is no build step.

## Deploy on GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root. The `.nojekyll` file is already in place. The game then
lives at `https://diamondhands89.github.io/Math-2/`, which is the address Diamond Hub links to.

## Classroom Credits

Problem Pathfinder is a Diamond Hands learning game for **Math**. Every finished round earns Classroom Credits; the most
a round can earn grows exponentially with the grade the player picks (K–5: 1–10, middle school: 18–54, high school:
94–503). A round under 50% correct earns nothing. An expedition (five problems) is a full round; trail points, not just right answers, set the credits.

- Opened from Diamond Hub, the game knows the student and the hub's address, and tags each round with the student.
- If the game and the hub share a site (both on `diamondhands89.github.io`), the hub reads the rounds directly.
  Otherwise the **Send to Diamond Hub** button on the home screen carries them over in a link.
- Teachers see the credits in Diamond Classroom, under the rules they set for their class (daily or weekly,
  minimum minutes, cap, minimum grade, and only courses aligned with Math).

`js/classroom.js` is shared, unchanged, with Diamond Hub and the other learning games; `js/kit.js` and
`css/kit.css` are shared by the games. Update every copy together.

## Files

```
index.html        screens: trail map, expedition, camp (results), field journal
css/style.css     look
js/main.js        the game
js/problems.js    the word problem templates
js/mathlib.js     shared math helpers (fractions, answer checking)
js/classroom.js   Classroom Credits (shared with Diamond Hub)
js/kit.js         shared game helpers: grade picker, sound, confetti, storage
css/kit.css       shared styles for the grade picker and Classroom Credits card
icon.svg          favicon
```
