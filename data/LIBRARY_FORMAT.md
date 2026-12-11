# The activity library format

`data/library.js` holds every goal and its activities. The app reads it as
`window.LIBRARY`. To change exercises or goals, edit that file (or ask Claude to).

```js
window.LIBRARY = {
  goals: [
    {
      id: "boulder-v1",               // short, unique, kebab-case
      title: "Climb a V1 boulder",    // what she wants to be able to do
      emoji: "🧗",
      picture: "One sentence: what it will feel like when you can do it.",
      about: "2–3 sentences: what the goal really asks of a body, in plain words.",
      checkpoints: [                  // 4–6 small signs of progress she rates herself
        { id: "hang-10", text: "Hang from a bar or big hold for 10 seconds" }
      ],
      activities: [
        {
          id: "dead-hang",
          name: "Dead hang",
          kind: "practice",           // "practice" (a drill) | "outing" (the real thing: go climbing, go for a hike)
          minutes: 3,                 // how long it takes as written, including rest; 1–30 (outings may be 30–240)
          effort: "moderate",         // "gentle" | "moderate" | "strong"
          where: ["home", "gym"],     // any of "home", "outside", "gym"
          gear: ["pull-up bar"],      // [] if none; plain words ("a chair", "stairs", "a backpack")
          steps: [                    // 2–5 short steps, plain words, ≤ 140 chars each
            "Grab the bar with hands shoulder-width apart.",
            "Hang with your feet off the floor for 5–10 seconds.",
            "Rest a minute. Do it 3 times."
          ],
          easier: "Keep your toes on a chair to take some weight.",   // optional
          harder: "Hang longer, up to 30 seconds.",                     // optional
          helps: "Climbing holds you up by your fingers. This builds the grip to hang on while you find the next hold.",
          caution: "Stop if your shoulders or fingers hurt (not just tired)." // optional
        }
      ]
    }
  ]
};
```

## Rules

- `helps` connects the activity to the goal honestly and concretely. No promises.
- Every goal needs enough activities that a 5-minute **gentle** session at **home**
  with **no gear** can be built, and that 15 and 30 minutes are possible too.
- Include at least one or two `outing` activities per goal: the real thing counts most.
- Beginner-friendly, adult beginner, no prior training assumed. Safe defaults.
- Warm, plain language. No guilt, no "no excuses", no body-shape talk.
