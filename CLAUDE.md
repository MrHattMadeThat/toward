# Toward

A small personal movement app. Instead of "I should exercise", she picks goals she
actually wants (climb a V1, hike Mount Carleton comfortably...). Each time she opens it
she picks a goal that interests her today, a time (5/15/30 min), an effort
(gentle/steady/strong on screen; `gentle`/`moderate`/`strong` in the data; separate from time), where she is, and what gear is handy, and gets
a ready-made session. Five minutes is a complete session. Afterwards: "That's enough for
today" or "I feel like doing a little more" (+5 / +10, wording states the new day total).

## Principles (keep these when changing anything)
- No streaks, no guilt, no reminders in this feature, no body-shape talk.
- Every activity says honestly how it helps the goal; contributions, not promises.
- Stopping, swapping, switching goals and lowering effort are never framed as failing.
- The real thing (an `outing`: a gym visit, a hike) counts most and can be logged directly.
- Progress = self-rated checkpoints (Not yet / Getting there / Can do) + how sessions felt.

## Files
- `index.html`, `css/style.css`, `js/app.js`: plain HTML/CSS/JS, no build step.
- `data/library.js`: ALL goals and activities. Edit this to change exercises or add goals.
- `data/LIBRARY_FORMAT.md`: the format and rules for the library. Follow it exactly.
- Data is saved in the browser's localStorage (`toward.v1`); backup/restore on the goals screen.

## Run it
Preview config `toward` in `REPOS/.claude/launch.json` (python http.server, port 5690).
Opening index.html straight from disk also works.

## Checking the library after edits
node -e "global.window={};require('./data/library.js');for(const g of window.LIBRARY.goals)console.log(g.id,g.activities.length)"
In the browser console, `toward.buildSession(toward.LIB.goals[0], {effort:'gentle', where:'home'}, 5)`
shows what a session would contain.

## Live
https://mrhattmadethat.github.io/toward/ (GitHub Pages; push to `main` deploys). The repo is public.
