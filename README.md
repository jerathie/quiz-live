# Quiz Live

A live team quiz for the classroom. Students answer on their phones, and the game runs on your laptop and the projector.

- **public/index.html**: the phone page (students open it from the QR code).
- **public/host.html**: your app (library, editor, stage). The same file is in `dist/Quiz Live.html`.
- **src/worker.js**: the game server. Each running game gets one temporary room, which is deleted when the game ends (or after 14 hours at the latest).

Your quizzes are **never** stored on Cloudflare. They live in a folder on your laptop (or in the browser).

## Deploy once (about 5 minutes)

You need Node.js (the LTS version from nodejs.org) on your laptop.

1. Unzip this folder and open a terminal inside it.
2. `npm install`
3. `npx wrangler login` opens your browser so you can sign in to Cloudflare.
4. `npx wrangler deploy`

At the end Wrangler prints your address, e.g. `https://quiz-live.<your-subdomain>.workers.dev`.
This runs on the free Workers plan.

## Use it

- Open `https://quiz-live.<your-subdomain>.workers.dev/host.html` in **Chrome or Edge**.
  - To install it as a desktop app, click the install icon in the address bar. It then opens in its own window and also works offline for editing.
  - Alternatively, open `dist/Quiz Live.html` directly and enter the server address under ⚙ Settings.
- On the library page, click **"Save quizzes in a folder instead…"** and pick a folder. Every quiz is then a `.json` file there.
- **Import** accepts Quiz Live JSON and Quiz Board files or sets. Each Quiz Board category becomes a round.
- **Copy format guide** (in the editor) gives you a text you can paste into Claude to generate a quiz as JSON.

Stage keys: Space/→ = next (or pause/resume the timer while a question is open) · + = 10 more seconds · A = play/pause audio · F = full screen.

## Demo mode

Every quiz has a **Demo** button: the game runs entirely in the page with simulated students, and a phone preview on the right lets you play along. No server, no internet needed — ideal for trying a quiz or a new version before class.

## Question types

Questions: multiple choice / true–false / multi-select, typed answer, gap fill ([typed] and {dropdown} gaps), error hunt (tap the mistake), number, put in order, match pairs, tap the image.
Creative: open answer (you judge), best argument (write + class vote), sketch (with class vote), poll / word cloud (no points).
Team tasks: vocab race (Quizlet-Live style: a whole card set in one task, answers spread across the team's phones), team list, relay, live task with roles.
Round styles: classic, think (no speed bonus), double, consensus (teams must agree), buzzer (first to buzz answers out loud), wager (bet points before each question).
Scoreboard after every question or only at the end of each round (Setup → Scoreboard).
Editor: “Import Quizlet set…” (paste a Quizlet export → vocab race / match / multiple choice / typed questions) and “Copy to…” (copy a question into another quiz or round).
Extras per question (“More options”): jigsaw clues (each team member gets a different clue) and “uncover the picture gradually”.

## Updating later

Replace the files and run `npx wrangler deploy` again. `npm run dev` starts a local test server at http://localhost:8787.

## Your quiz folder
In the library click **Save quizzes in a folder on this laptop…** (Chrome or Edge) and pick e.g. your Quiz Live folder. A `Quiz Library` folder is created inside it (unless the folder you pick already contains quiz files).
Every quiz file (`.json`) you put into that folder appears in the library — switching back to the browser window reloads it (or click ↻).
The browser asks once per session for permission to use the folder.

## Results for grading
After every game the results are saved automatically (Library → **Results**, last 40 games) and can be downloaded on the end screen (**⇩ Results**).
The file opens in Excel: name, team, **% correct** (rounded down; no speed bonus, partial credit counts, no answer = 0), optionally a grade column (Englisch 7/8, 9/10, Sek II; Kunst Sek I, Sek II — choose under Results), game points, and % per question.
Polls and class-vote questions (sketch, best argument) and buzzer rounds are listed but not counted in the %.

## Staff code (only colleagues can host games)
Set a code once:  `npx.cmd wrangler secret put STAFF_CODE`  (type the code when asked, e.g. a word your colleagues know).
Then `npx.cmd wrangler deploy`. Teachers are asked for the code the first time they open a lobby (it is remembered in their browser; also under Settings).
Students never need it. To remove it: `npx.cmd wrangler secret delete STAFF_CODE`.

## Tool shelf
`https://quiz-live.<you>.workers.dev/tools/` lists all your tools. Edit the list at the top of `public/tools/index.html` (name, text, links).
HTML-only tools (like Quiz Board) can be put into `public/tools/` and linked as `name.html`. Games with several files get their own folder (e.g. `public/tools/empty-shelf/`) and are linked as `empty-shelf/`. To update a game, replace its folder with the new version and deploy again.
