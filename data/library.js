// The Toward activity library. Format: data/LIBRARY_FORMAT.md
window.LIBRARY = {
  goals: [
    // ------------------------------------------------------------------
    {
      id: "boulder-v1",
      title: "Climb a V1 boulder",
      emoji: "🧗",
      picture: "You step off the mat, find your feet, and climb a V1 to the top hold, then climb back down on your own terms.",
      about: "A V1 is an easy indoor boulder problem, but it still asks you to hold on with your fingers, pull with your back and arms, and stand carefully on small footholds. Most of the work is done by your legs and your balance; strong grip helps, and so does trusting the wall and knowing how to come down safely.",
      checkpoints: [
        { id: "bv1-hang", text: "Hang from a bar or big hold for 10 seconds" },
        { id: "bv1-squat", text: "Sit in a deep squat with heels down for 30 seconds (holding something is fine)" },
        { id: "bv1-v0s", text: "Climb three different V0s at the gym" },
        { id: "bv1-cp-downclimb", text: "Climb down a V0 instead of jumping off" },
        { id: "bv1-fall", text: "Let go from a low hold on purpose and land softly on the mat" },
        { id: "bv1-top", text: "Reach the top hold of a V1 with both hands" }
      ],
      activities: [
        {
          id: "bv1-hand-warmup",
          name: "Hand and wrist warm-up",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Make a fist, then spread your fingers wide. Do it 10 times.",
            "Circle your wrists slowly, 10 times each way.",
            "Hold one arm out, palm up, and gently pull the fingers back with the other hand for 15 seconds. Switch."
          ],
          helps: "Climbing loads your fingers and forearms. Warm hands are less likely to get tweaked on the first holds.",
          caution: "Gentle stretch only. Stop if anything in your fingers or wrists feels sharp."
        },
        {
          id: "bv1-shoulder-blades",
          name: "Shoulder blade squeezes",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Stand tall with your arms by your sides.",
            "Squeeze your shoulder blades back and down, as if tucking them into your back pockets. Hold 3 seconds.",
            "Relax. Do 12 slow squeezes."
          ],
          helps: "On the wall, setting your shoulders down and back keeps them stable while you hang and pull.",
        },
        {
          id: "bv1-deep-squat",
          name: "Deep squat hold",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Stand with feet a bit wider than hips, toes turned out a little.",
            "Hold a door handle or counter and lower into a squat as deep as is comfortable.",
            "Stay 20–30 seconds, breathing slowly. Stand up, rest, do it 3 times."
          ],
          easier: "Put a folded towel under your heels.",
          helps: "Bouldering often asks you to bring a foot up high and sit low on it. Comfortable deep hips make that feel normal.",
          caution: "Only go as low as your knees are happy."
        },
        {
          id: "bv1-frog",
          name: "Frog hip opener",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Kneel on a soft floor and walk your knees out wide, on your forearms or hands.",
            "Keep ankles in line with knees. Ease your hips back until you feel the inner thighs.",
            "Hold 30 seconds, breathing. Come forward to rest, then do it twice more."
          ],
          helps: "Open hips let you turn your knees out and keep your body close to the wall, which takes weight off your arms.",
          caution: "Use padding under your knees. Ease off if your groin or knees complain."
        },
        {
          id: "bv1-foot-taps",
          name: "Precise foot taps",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Pick three small spots on the floor around you, like a knot in the wood or a tile corner.",
            "Standing on one foot (touch a wall for balance), tap the big-toe edge of the other foot onto each spot silently.",
            "Do 10 taps, then switch feet. Aim for quiet and exact, not fast."
          ],
          helps: "Good climbers place their feet carefully and quietly. This trains you to look at a foothold and put your toe right on it.",
        },
        {
          id: "bv1-dead-bug",
          name: "Dead bug",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie on your back, arms pointing at the ceiling, knees bent over your hips.",
            "Press your lower back gently into the floor.",
            "Slowly lower the opposite arm and leg toward the floor, then bring them back. Switch sides.",
            "Do 8 each side, resting when you need to."
          ],
          easier: "Move only the legs, one at a time.",
          helps: "Holding your middle firm keeps your feet on the wall when you reach. Loose core is a big reason feet pop off.",
        },
        {
          id: "bv1-bird-dog",
          name: "Bird dog",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Get on hands and knees, hands under shoulders, knees under hips.",
            "Slowly reach one arm forward and the opposite leg back, keeping your hips level. Hold 3 seconds.",
            "Bring them back and switch. Do 8 each side."
          ],
          helps: "Reaching with one hand while the opposite foot holds steady is exactly how you move between holds on a wall.",
          caution: "Kneel on something soft if your knees are tender."
        },
        {
          id: "bv1-hollow",
          name: "Hollow hold",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie on your back with knees bent, lower back pressed to the floor.",
            "Lift your head and shoulders a little and reach your arms toward your feet.",
            "Hold 15–20 seconds, breathing. Rest 30 seconds. Do it 3 times."
          ],
          harder: "Straighten your legs and lift them a little off the floor.",
          helps: "This is the same body tension you use to keep your feet on steep wall.",
          caution: "If your lower back lifts off the floor, bend your knees more."
        },
        {
          id: "bv1-dead-hang",
          name: "Dead hang",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "gym"],
          gear: ["pull-up bar"],
          steps: [
            "Grab the bar with hands about shoulder-width apart, thumbs around the bar.",
            "Lift your feet and hang for 5–10 seconds, shoulders gently pulled down, not shrugged to your ears.",
            "Step down and rest a minute. Do it 3 times."
          ],
          easier: "Keep your toes on a chair to take some weight.",
          harder: "Build up toward 30 seconds per hang.",
          helps: "Climbing holds you up by your fingers. This builds the grip to hang on while you find the next hold.",
          caution: "Stop if your shoulders or fingers hurt (not just tired). Skip fingerboards for now; they are for later."
        },
        {
          id: "bv1-table-row",
          name: "Table row",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home"],
          gear: ["a sturdy table"],
          steps: [
            "Lie on your back under a heavy, solid table and hold its edge with both hands.",
            "Keep your body straight from heels to shoulders, or bend your knees to make it easier.",
            "Pull your chest toward the table edge, then lower slowly. Do 5–8.",
            "Rest a minute. Do 3 rounds."
          ],
          easier: "Bend your knees more and keep your feet close.",
          helps: "Rows train the back muscles that pull you up the wall, so your arms do less of the work.",
          caution: "Test the table first: it must not tip when you pull on one edge. Avoid tables with folding legs."
        },
        {
          id: "bv1-bag-carry",
          name: "Heavy bag carry",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "outside"],
          gear: ["something heavy to carry"],
          steps: [
            "Pick up a full bag in each hand. Stand tall, shoulders down.",
            "Walk around the house or yard for 30–40 seconds, gripping firmly.",
            "Set them down, shake out your hands, rest a minute. Do it 3 times."
          ],
          helps: "Carrying weight builds grip endurance, the kind that keeps your hands from giving out halfway up a problem.",
          caution: "Bend your knees to pick the bags up, not your back."
        },
        {
          id: "bv1-high-steps",
          name: "High step-ups",
          kind: "practice",
          minutes: 5,
          effort: "strong",
          where: ["home", "gym"],
          gear: ["stairs or a step"],
          steps: [
            "Face the stairs and put one foot on the second step (or a step at knee height).",
            "Press through that foot and stand up tall without pushing off the back foot.",
            "Step down slowly. Do 6 each leg, rest a minute, then do another round."
          ],
          easier: "Use the first step and hold the rail.",
          helps: "On the wall you often step high and stand up on one leg. Strong legs mean you push yourself up instead of pulling.",
          caution: "Hold the rail if you need it. Keep your knee pointing over your toes."
        },
        {
          id: "bv1-falling",
          name: "Learn to fall",
          kind: "practice",
          minutes: 10,
          effort: "gentle",
          where: ["gym"],
          gear: ["bouldering mats"],
          steps: [
            "Ask staff for a quiet spot on the mat. Start by just stepping off the lowest holds.",
            "Land on both feet with knees bent, then sit and roll back onto your bottom and back, arms tucked in.",
            "Do not reach out with your hands. Repeat 5 times, then try from a little higher."
          ],
          helps: "Knowing how to land takes away a lot of fear, and less fear means you try the next move.",
          caution: "Check below you before every drop. Never land where someone is walking or sitting."
        },
        {
          id: "bv1-downclimb",
          name: "Down-climbing practice",
          kind: "practice",
          minutes: 10,
          effort: "moderate",
          where: ["gym"],
          gear: ["climbing shoes"],
          steps: [
            "Pick an easy climb with big holds. Climb up three or four moves.",
            "Climb back down the same way, looking down to place each foot.",
            "Rest two minutes. Do it 3 times, going a little higher if it feels good."
          ],
          helps: "Climbing down is the safest way off a boulder and it saves your knees from big jumps.",
          caution: "Keep the mat clear below you. If you get tired, drop from low with bent knees rather than hang on too long."
        },
        {
          id: "bv1-traverse",
          name: "Low traverse",
          kind: "practice",
          minutes: 15,
          effort: "moderate",
          where: ["gym"],
          gear: ["climbing shoes"],
          steps: [
            "Find a wall section where you can climb sideways with your feet near the mat.",
            "Move along the wall for a minute, keeping arms fairly straight and watching your feet.",
            "Step off, rest two minutes. Do 4–5 rounds."
          ],
          helps: "Moving sideways near the floor lets you practise footwork and grip with almost no height at all.",
          caution: "Watch for people climbing above you and give their landing zone room."
        },
        {
          id: "bv1-plank",
          name: "Plank",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Lie face down, then lift onto your forearms and knees (or toes), body in a straight line.",
            "Hold 15–30 seconds, breathing steadily, without letting your hips sag.",
            "Rest 30 seconds. Do it 3 times."
          ],
          easier: "Keep your knees down.",
          helps: "A plank trains the whole-body tension that keeps your feet pressed onto footholds while your hands move.",
          caution: "Stop if your lower back aches; drop to your knees instead."
        },
        {
          id: "bv1-lunge-reach",
          name: "Lunge and reach",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Step one foot forward into a lunge, back knee lowering toward the floor.",
            "Reach both arms up and lean gently toward the front leg's side.",
            "Step back to standing. Do 6 each side, then rest and do another round."
          ],
          helps: "Bouldering is lots of stepping up and reaching long at the same time. This trains legs and stretch together.",
          caution: "Keep the front knee over the middle of your foot."
        },
        {
          id: "bv1-knee-lift",
          name: "High knee lifts",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Stand tall beside a wall or fence and rest one hand on it.",
            "Lift one knee as high as you comfortably can, hold 3 seconds, lower slowly.",
            "Do 8 each side. Then do 8 more lifting the knee out to the side."
          ],
          helps: "High footholds ask you to lift your foot near your hip. This builds the strength and range to get it there.",
        },
        {
          id: "bv1-hip-turn",
          name: "Hip turns at the wall",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Stand side-on to a wall, an arm's length away. Put the near hand high on the wall.",
            "Turn your near hip in toward the wall, pivoting on your toes, and reach a little higher with that hand.",
            "Turn back. Do 8 slow turns, then switch sides."
          ],
          helps: "Turning a hip into the wall gets your body closer and adds reach. Climbers use it on almost every route.",
        },
        {
          id: "bv1-counter-pushup",
          name: "Counter push-ups",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home"],
          gear: [],
          steps: [
            "Put your hands on the edge of a solid kitchen counter, shoulder-width apart, and walk your feet back.",
            "Lower your chest toward the counter, then press back up. Do 8–10.",
            "Rest a minute. Do 2 more rounds."
          ],
          harder: "Use a lower surface, like a sturdy bench, or do them on the floor.",
          helps: "The top of many boulders asks you to press down on a hold and stand up onto it. That pressing strength comes from here.",
        },
        {
          id: "bv1-curb-walk",
          name: "Curb balance walk",
          kind: "practice",
          minutes: 5,
          effort: "gentle",
          where: ["outside"],
          gear: [],
          steps: [
            "Find a low curb, a fallen log, or a painted line well away from traffic.",
            "Walk along it slowly, looking at each spot before you place your foot.",
            "Walk back the other way. Keep going for about 4 minutes."
          ],
          helps: "Watching your feet and placing them exactly is the core skill of climbing footwork.",
          caution: "Choose a quiet spot away from cars. Step off whenever you wobble."
        },
        {
          id: "bv1-bench-step",
          name: "Park bench step-ups",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Face a sturdy park bench. Put one whole foot on the seat.",
            "Stand up onto it without pushing off the back foot, then step down slowly.",
            "Do 6 each leg. Rest a minute and do another round."
          ],
          easier: "Use a low step or curb instead.",
          helps: "Standing up on one high foot is a move you'll make over and over on the wall.",
          caution: "Check the bench is solid, dry, and not wobbly before you step on."
        },
        {
          id: "bv1-park-hang",
          name: "Playground hangs",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find monkey bars or a bar you can reach from the ground.",
            "Hang for 5–10 seconds with shoulders gently pulled down, feet ready to step down.",
            "Rest a minute. Do it 4 times."
          ],
          easier: "Keep your toes on the ground and lean back.",
          helps: "Hanging builds the grip that keeps you on the wall while your feet find the next hold.",
          caution: "Check the bar is solid and dry. Stop if your fingers or shoulders hurt (not just tired)."
        },
        {
          id: "bv1-low-bar-row",
          name: "Low-bar rows at the park",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find a solid bar about waist height. Hold it and walk your feet forward under it.",
            "Lean back with straight arms and your body straight, then pull your chest to the bar. Lower slowly.",
            "Do 5–8. Rest a minute. Do 3 rounds."
          ],
          easier: "Stand more upright, feet further back.",
          helps: "Rows train the back muscles that pull you up the wall, so your arms do less of the work.",
          caution: "Make sure the bar is fixed solid before you lean your weight on it."
        },
        {
          id: "bv1-playground-climb",
          name: "Playground climbing frame",
          kind: "practice",
          minutes: 8,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find a climbing frame, rope net, or low play wall when it isn't busy with kids.",
            "Climb up and down slowly, placing each foot quietly and looking before you reach.",
            "Rest between climbs. Keep going for about 6 minutes."
          ],
          helps: "Moving up and down on real holds teaches your hands, feet and nerves how climbing feels, close to the ground.",
          caution: "Stay low, climb down rather than jump, and give children space."
        },
        {
          id: "bv1-rock-hop",
          name: "Low rock scramble",
          kind: "practice",
          minutes: 8,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find big, dry, stable rocks on a trail or beach, where you can stay within a step of the ground.",
            "Scramble over and along them, using your hands for balance and choosing each foot placement.",
            "Rest when you like. Keep going for about 6 minutes."
          ],
          helps: "Scrambling builds trust in your feet on uneven rock, the same trust you need on small footholds.",
          caution: "Wet, mossy or seaweed-covered rock is very slippery. Stay low; this is not a place to climb high."
        },
        {
          id: "bv1-silent-feet",
          name: "Silent feet drill",
          kind: "practice",
          minutes: 10,
          effort: "gentle",
          where: ["gym"],
          gear: ["climbing shoes"],
          steps: [
            "Pick the easiest climb in the gym, VB or V0.",
            "Climb it placing every foot so quietly that the hold makes no sound. Look at each foothold until your toe is on it.",
            "Climb down or step off. Rest, then repeat on two or three other easy climbs."
          ],
          helps: "Quiet feet are precise feet. This is one of the fastest ways beginners get better on V0 and V1.",
          caution: "Keep the mat clear below you."
        },
        {
          id: "bv1-first-visit",
          name: "First gym visit: V0s",
          kind: "outing",
          minutes: 60,
          effort: "moderate",
          where: ["gym"],
          gear: ["comfy clothes", "climbing shoes", "water"],
          steps: [
            "Ask about an intro or orientation; most gyms run one for new climbers.",
            "Warm up on the easiest climbs (VB or V0). Climb a few moves, step off, try again.",
            "Pick 3–5 V0s and give each a few tries, resting 3–5 minutes between.",
            "Stop while you still have some grip left."
          ],
          helps: "This is the real thing. Every try teaches your hands, feet and nerves what climbing asks of them.",
          caution: "Tired fingers and shoulders get hurt. Stop before you are wrecked, and expect to be sore the next day."
        },
        {
          id: "bv1-v1-session",
          name: "Gym session: try V1s",
          kind: "outing",
          minutes: 75,
          effort: "strong",
          where: ["gym"],
          gear: ["climbing shoes", "water"],
          steps: [
            "Warm up for 15 minutes on V0s and easy climbs.",
            "Pick one V1. Look at it from the ground first and plan where your hands and feet go.",
            "Try it, rest 3–5 minutes, try again. Work out one move at a time.",
            "Finish with a couple of easy climbs, then stretch your forearms."
          ],
          helps: "V1s ask for a bit more trust and a few trickier moves. Trying them is how they start to make sense.",
          caution: "Avoid full-force pulling on tiny holds with straight-locked arms. Rest properly between tries."
        },
        {
          id: "bv1-friend",
          name: "Climb with a friend",
          kind: "outing",
          minutes: 90,
          effort: "moderate",
          where: ["gym"],
          gear: ["climbing shoes", "water"],
          steps: [
            "Invite someone to come along, any level is fine.",
            "Take turns on the same problems and talk through what worked.",
            "Watch each other's landing zone and cheer each other on.",
            "Rest well between turns; chatting counts as rest."
          ],
          helps: "Climbing is social. Watching someone else try a move often shows you how to do it, and it makes the visit easier to show up for.",
        }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "hike-carleton",
      title: "Hike Mount Carleton comfortably",
      emoji: "⛰️",
      picture: "You stand on the rocky top of the highest peak in the Maritimes, breathing easy, looking out over miles of forest, with legs that still feel good for the walk down.",
      about: "Mount Carleton (about 820 m) is in Mount Carleton Provincial Park in northern New Brunswick. The summit hike is roughly 10 km there and back with around 500–600 m of climbing, and the top is rocky and uneven. It asks for legs that can keep walking uphill for a long time, steady ankles on rocks, knees that handle a long descent, and comfort carrying a small pack.",
      checkpoints: [
        { id: "hc-cp-stairs", text: "Walk up 5 flights of stairs and talk normally at the top" },
        { id: "hc-30min", text: "Walk briskly for 30 minutes and feel fine afterward" },
        { id: "hc-balance", text: "Stand on one leg for 30 seconds on each side" },
        { id: "hc-downhill", text: "Walk down a long hill with no knee ache the next day" },
        { id: "hc-pack5k", text: "Walk 5 km with a light pack" },
        { id: "hc-practice", text: "Finish a 2–3 hour hike with hills and feel okay the next day" }
      ],
      activities: [
        {
          id: "hc-ankle-alphabet",
          name: "Ankle alphabet",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "outside"],
          gear: [],
          steps: [
            "Sit down and lift one foot off the floor.",
            "Draw the letters A to Z in the air with your big toe, moving only your ankle.",
            "Switch feet and do it again."
          ],
          helps: "Rocky trail rolls your ankles in every direction. This keeps them moving freely and wakes up the small muscles around them.",
        },
        {
          id: "hc-calf-raise",
          name: "Calf raises",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Stand facing a wall with your fingertips on it for balance.",
            "Rise slowly onto your toes, pause, then lower slowly. Do 12.",
            "Rest 30 seconds. Do 2 more rounds."
          ],
          harder: "Do them on one foot at a time.",
          helps: "Your calves push you up every step of a climb. Stronger calves tire later on the long way up.",
        },
        {
          id: "hc-one-leg",
          name: "One-leg balance",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Stand near a wall or counter. Lift one foot a little off the floor.",
            "Balance for up to 30 seconds, touching the wall when you need to.",
            "Switch legs. Do each side twice."
          ],
          harder: "Try it with your eyes closed, or standing on a folded towel.",
          helps: "On rocks and roots you are always briefly on one leg. Better balance means fewer stumbles and turned ankles.",
        },
        {
          id: "hc-march",
          name: "Brisk march in place",
          kind: "practice",
          minutes: 4,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "March on the spot, lifting your knees to a comfortable height and swinging your arms.",
            "After a minute, pick up the pace a little so you breathe a bit harder.",
            "Keep going for 3 minutes, then slow down for the last minute."
          ],
          helps: "A long hike is mostly steady walking. This builds that steady, easy-breathing pace.",
        },
        {
          id: "hc-bridge",
          name: "Glute bridge",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie on your back, knees bent, feet flat and hip-width apart.",
            "Press through your heels and lift your hips until your body is in a line from knees to shoulders.",
            "Hold 2 seconds, lower slowly. Do 10, rest, then 10 more."
          ],
          harder: "Do them with one foot lifted.",
          helps: "Your seat muscles do much of the work climbing a steep trail. Using them takes strain off your knees.",
        },
        {
          id: "hc-stretch",
          name: "After-walk stretch",
          kind: "practice",
          minutes: 4,
          effort: "gentle",
          where: ["home", "outside"],
          gear: [],
          steps: [
            "Calf: hands on a wall, one foot back, heel down, lean in. Hold 30 seconds each side.",
            "Front of hip: step into a short lunge, tuck your tailbone under. Hold 30 seconds each side.",
            "Back of thigh: one heel forward, toes up, hinge forward gently. Hold 30 seconds each side."
          ],
          helps: "These are the muscles that tighten most after a climb. Easing them helps you feel better the next day.",
        },
        {
          id: "hc-sit-stand",
          name: "Sit to stand",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home"],
          gear: ["a sturdy chair"],
          steps: [
            "Sit near the front of a sturdy chair, feet flat.",
            "Lean forward a little and stand up without using your hands.",
            "Sit back down slowly. Do 10, rest, then 10 more."
          ],
          harder: "Take 3 seconds to sit down each time.",
          helps: "This is the basic leg strength for stepping up rocks and lowering yourself down them.",
        },
        {
          id: "hc-step-down",
          name: "Slow step-downs",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "gym"],
          gear: ["stairs or a step"],
          steps: [
            "Stand on the bottom stair holding the rail.",
            "Slowly lower one heel to the floor, taking 3 seconds, keeping the standing knee over your toes.",
            "Step back up. Do 8 on each leg, rest, then do another round."
          ],
          helps: "Coming down a mountain is where knees complain. This trains your legs to lower you smoothly, step after step.",
          caution: "Keep it slow and controlled. Stop if you feel sharp knee pain."
        },
        {
          id: "hc-split-squat",
          name: "Split squat",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Stand in a long stride, one foot forward, back heel lifted. Touch a wall for balance.",
            "Bend both knees and lower straight down, then press back up through the front foot.",
            "Do 8, switch legs. Rest a minute and do another round."
          ],
          easier: "Only lower part of the way.",
          helps: "Each step up a steep trail is a one-leg effort. This builds that strength one leg at a time.",
          caution: "Keep the front knee over the middle of the foot, not caving inward."
        },
        {
          id: "hc-wall-sit",
          name: "Wall sit",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lean your back on a wall and walk your feet forward.",
            "Slide down until your knees are bent to a comfortable angle, no lower than a chair seat.",
            "Hold 20–30 seconds. Rest 30 seconds. Do it 3 times."
          ],
          helps: "A long descent asks your thighs to hold steady for ages. This builds that kind of staying power.",
          caution: "Stay higher if your knees ache."
        },
        {
          id: "hc-stairs",
          name: "Stair climbs",
          kind: "practice",
          minutes: 10,
          effort: "moderate",
          where: ["home", "outside", "gym"],
          gear: ["stairs or a step"],
          steps: [
            "Walk up a flight of stairs at a steady pace, holding the rail if you like.",
            "Walk down slowly and carefully.",
            "Keep going for 8 minutes, resting at the bottom whenever you need to.",
            "Walk around for a minute or two to finish."
          ],
          helps: "Stairs are the closest thing at home to climbing a mountain trail: the same legs, the same breathing.",
          caution: "Go down at an easy pace and hold the rail. Knees work harder going down."
        },
        {
          id: "hc-pack-step-ups",
          name: "Step-ups with a pack",
          kind: "practice",
          minutes: 10,
          effort: "strong",
          where: ["home", "gym"],
          gear: ["a backpack", "stairs or a step"],
          steps: [
            "Put a few books or water bottles in a backpack, a light load to start.",
            "Step up onto the bottom stair with one foot, stand tall, step down. Switch the leading leg every 10.",
            "Keep a steady pace for 2 minutes, rest 1 minute. Do 3 rounds."
          ],
          helps: "You will carry water and layers up the mountain. This gets your legs used to stepping up with a pack on.",
          caution: "Start light. Hold the rail if you wobble."
        },
        {
          id: "hc-heel-toe-walk",
          name: "Heel and toe walks",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Walk 10 slow steps on your toes, heels high.",
            "Walk 10 slow steps on your heels, toes lifted.",
            "Rest a moment. Do each 3 times."
          ],
          helps: "Strong shins and calves steady your ankles on rocky ground and on long downhill stretches.",
        },
        {
          id: "hc-squat",
          name: "Bodyweight squats",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Stand with feet about shoulder-width apart, arms out in front.",
            "Sit your hips back and down as if onto a chair, then stand up. Do 10.",
            "Rest a minute. Do 2 more rounds."
          ],
          easier: "Only go halfway down.",
          helps: "Squats build the thigh and hip strength that carries you up rock steps and lowers you down them.",
          caution: "Keep your knees in line with your toes and your heels down."
        },
        {
          id: "hc-reverse-lunge",
          name: "Reverse lunges",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Stand tall near a wall or fence for balance.",
            "Step one foot back and lower your back knee toward the ground, then push through the front foot to stand.",
            "Do 8 each side. Rest a minute and do another round."
          ],
          helps: "One-leg strength is what each uphill step uses. Stepping back is gentler on the knees than stepping forward.",
          caution: "Keep the front knee over the middle of the foot."
        },
        {
          id: "hc-side-lunge",
          name: "Side lunges",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Stand with feet wide. Bend one knee and sit your hips toward that side, the other leg straight.",
            "Push back to the middle. Do 8 each side.",
            "Rest a minute and do another round."
          ],
          easier: "Keep the movement small.",
          helps: "Trails make you step sideways around rocks and roots. This strengthens the hips and knees for that.",
        },
        {
          id: "hc-curb-step",
          name: "Curb step-ups",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find a curb, low wall or park step away from traffic.",
            "Step up with one foot, stand tall, step down slowly. Switch the leading leg every 10.",
            "Keep a steady pace for 2 minutes, rest 1, then 2 more minutes."
          ],
          helps: "Steady stepping up and down is what a mountain trail is made of.",
          caution: "Pick a dry step with good footing, well away from cars."
        },
        {
          id: "hc-hill-repeats",
          name: "Short hill repeats",
          kind: "practice",
          minutes: 12,
          effort: "strong",
          where: ["outside"],
          gear: [],
          steps: [
            "Walk easy on the flat for 3 minutes to warm up.",
            "Walk briskly up a short hill or steep street for about a minute, then walk slowly back down.",
            "Repeat 4 or 5 times, then walk easy for 2 minutes."
          ],
          helps: "Short climbs push your breathing and legs like the steeper parts of the Mount Carleton trail.",
          caution: "Take short steps on the way down, knees soft."
        },
        {
          id: "hc-downhill-walk",
          name: "Controlled downhill walking",
          kind: "practice",
          minutes: 8,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find a gentle slope or grassy hill.",
            "Walk down with short steps, knees slightly bent, landing softly. Walk back up easy.",
            "Repeat for about 6 minutes, going a little steeper only if your knees feel fine."
          ],
          helps: "The way down Mount Carleton is long. Practising soft, short downhill steps trains your knees for it.",
          caution: "Stop if a knee aches sharply. Avoid wet grass or loose gravel at first."
        },
        {
          id: "hc-incline-treadmill",
          name: "Incline treadmill walk",
          kind: "practice",
          minutes: 15,
          effort: "moderate",
          where: ["gym"],
          gear: [],
          steps: [
            "Walk on the treadmill for 3 minutes on the flat to warm up.",
            "Raise the incline a few steps at a time to where you breathe harder but can still talk. Walk 10 minutes.",
            "Lower it back to flat for the last 2 minutes."
          ],
          helps: "Walking uphill for a steady stretch is the main thing the summit climb asks of you.",
          caution: "Try not to hang on the rails; slow down instead. Use the safety clip."
        },
        {
          id: "hc-stair-machine",
          name: "Stair machine",
          kind: "practice",
          minutes: 10,
          effort: "strong",
          where: ["gym"],
          gear: [],
          steps: [
            "Start the stair machine at a slow speed and hold the rails lightly.",
            "Climb at a steady pace you could keep up for a while, for about 8 minutes.",
            "Slow down for the last 2 minutes."
          ],
          helps: "It's like a staircase that never ends: good practice for the long climb to the summit.",
          caution: "Step off carefully when the machine has fully stopped."
        },
        {
          id: "hc-brisk-walk",
          name: "Brisk neighbourhood walk",
          kind: "outing",
          minutes: 30,
          effort: "moderate",
          where: ["outside"],
          gear: ["comfortable shoes"],
          steps: [
            "Walk the first 5 minutes at an easy pace.",
            "Pick up to a brisk pace where you can talk but not sing.",
            "Keep that up for 20 minutes, then ease off for the last 5."
          ],
          helps: "Hiking is walking for a long time. Every brisk walk builds the base that makes the mountain feel doable.",
        },
        {
          id: "hc-trail-walk",
          name: "Uneven-ground walk",
          kind: "outing",
          minutes: 40,
          effort: "moderate",
          where: ["outside"],
          gear: ["shoes with good grip"],
          steps: [
            "Find a local trail, park path, or beach with roots, rocks, or gravel.",
            "Walk at a comfortable pace, watching where you put your feet.",
            "Practise short careful steps over rough bits."
          ],
          helps: "The top of Mount Carleton is rocky. Walking on uneven ground teaches your ankles and eyes how to handle it.",
          caution: "Wet rocks and roots are slippery. Slow down on them."
        },
        {
          id: "hc-hill-walk",
          name: "Hill walk",
          kind: "outing",
          minutes: 45,
          effort: "strong",
          where: ["outside"],
          gear: ["comfortable shoes", "water"],
          steps: [
            "Find a hill or steep street near you. Warm up with 10 minutes of flat walking.",
            "Walk up at a pace you could keep going at. Walk down slowly.",
            "Repeat up and down for 25 minutes, resting at the top or bottom as needed.",
            "Finish with 10 minutes of easy walking."
          ],
          helps: "Climbing and descending is the heart of a mountain hike. Hills train both the up and the down.",
          caution: "Take short steps on the way down and keep your knees soft."
        },
        {
          id: "hc-pack-walk",
          name: "Walk with a light pack",
          kind: "outing",
          minutes: 60,
          effort: "moderate",
          where: ["outside"],
          gear: ["a backpack", "water", "comfortable shoes"],
          steps: [
            "Pack what you would take hiking: water, a snack, a spare layer.",
            "Adjust the straps so the pack sits snug on your back, not swinging.",
            "Walk for an hour at a comfortable pace, hills if you have them."
          ],
          helps: "A pack changes how walking feels. Getting used to it now means it won't be a surprise on the day.",
        },
        {
          id: "hc-practice-hike",
          name: "Longer practice hike",
          kind: "outing",
          minutes: 150,
          effort: "strong",
          where: ["outside"],
          gear: ["a backpack", "water", "snacks", "a warm layer", "sturdy shoes or boots"],
          steps: [
            "Pick a trail with some climbing, 6–10 km. Tell someone where you are going.",
            "Start slower than feels necessary. Rest briefly every 30–45 minutes and eat a snack.",
            "On the way down, take short steps and keep your knees soft.",
            "Notice what felt hard. That is what to practise next."
          ],
          helps: "This is the closest rehearsal for Mount Carleton: hours on your feet, ups and downs, carrying what you need.",
          caution: "Check the weather and turn back if conditions change. Turning around is part of hiking well."
        }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "pull-up",
      title: "Do one pull-up",
      emoji: "💪",
      picture: "You hang from the bar, pull, and your chin comes up over it, all on your own.",
      about: "A pull-up lifts your whole body with your back, arms, and grip. Most adults need to build up to the first one over weeks or months. The path is to hang, learn to set your shoulders, row, and practise the lowering half before the pulling half.",
      checkpoints: [
        { id: "pu-hang20", text: "Hang from a bar for 20 seconds" },
        { id: "pu-scap10", text: "Do 10 shoulder-blade pulls on the bar" },
        { id: "pu-rows", text: "Do 3 rounds of 8 table rows with your body fairly straight" },
        { id: "pu-negative", text: "Lower yourself from chin over the bar taking 5 seconds" },
        { id: "pu-hold", text: "Hold your chin over the bar for 10 seconds" },
        { id: "pu-one", text: "Do one pull-up with no help" }
      ],
      activities: [
        {
          id: "pu-arm-circles",
          name: "Arm circles and shoulder rolls",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Roll your shoulders back 10 times, then forward 10 times.",
            "Hold your arms out to the sides and make small circles, getting slowly bigger, 10 each way."
          ],
          helps: "Warm shoulders move better under load. A good start to any pulling practice.",
        },
        {
          id: "pu-wall-slide",
          name: "Wall slides",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Stand with your back against a wall, arms bent in a goalpost shape against the wall.",
            "Slide your arms up as far as is comfortable, then pull them down, squeezing your shoulder blades.",
            "Do 10 slow slides."
          ],
          helps: "A pull-up starts by drawing your shoulder blades down. This teaches that movement without hanging.",
        },
        {
          id: "pu-prone-yt",
          name: "Lying Y and T raises",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie face down, forehead on a folded towel or your hand, arms overhead in a Y shape, thumbs up.",
            "Lift both arms a little off the floor, hold 2 seconds, lower. Do 8.",
            "Now put your arms straight out to the sides (a T) and do 8 more."
          ],
          helps: "These wake up the upper-back muscles that steady your shoulders when you pull.",
        },
        {
          id: "pu-superman",
          name: "Back raises",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie face down with arms by your sides, palms down.",
            "Lift your chest and arms slightly off the floor, squeezing your shoulder blades together. Hold 3 seconds.",
            "Lower. Do 10."
          ],
          helps: "A strong upper back is the engine of a pull-up. This builds it gently on the floor.",
          caution: "Keep it small. Your neck stays long, eyes on the floor."
        },
        {
          id: "pu-dead-bug",
          name: "Dead bug",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie on your back, arms up to the ceiling, knees bent over your hips.",
            "Press your lower back gently into the floor.",
            "Slowly lower the opposite arm and leg, then bring them back. Do 8 each side."
          ],
          helps: "A firm middle stops your legs swinging on the bar, so the pull goes into lifting you up.",
        },
        {
          id: "pu-floor-pulldown",
          name: "Lying pull-downs",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie face down, forehead resting on a folded towel, arms reaching straight overhead.",
            "Lift your arms a little and pull your elbows down toward your ribs, as if pulling up on a bar. Squeeze 2 seconds.",
            "Reach back overhead. Do 10, rest, then 10 more."
          ],
          helps: "This is the pull-up's arm path with no weight at all, so your back learns which muscles to switch on.",
        },
        {
          id: "pu-dead-hang",
          name: "Dead hang",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: ["pull-up bar"],
          steps: [
            "Grab the bar overhand, hands a bit wider than shoulders.",
            "Lift your feet and hang for 10–20 seconds, shoulders gently pulled down.",
            "Rest a minute. Do it 3 times."
          ],
          easier: "Keep your toes on a chair.",
          harder: "Build up to 30–45 seconds.",
          helps: "You can't pull yourself up if you can't hold on. Hanging builds grip and gets your shoulders used to your weight.",
          caution: "If you have a doorway bar, check it is seated firmly before every use."
        },
        {
          id: "pu-scap-pull",
          name: "Shoulder-blade pulls",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: ["pull-up bar"],
          steps: [
            "Hang from the bar with straight arms.",
            "Without bending your elbows, pull your shoulders down away from your ears, lifting your body an inch.",
            "Relax back down slowly. Do 5–8, rest, then do 2 more rounds."
          ],
          easier: "Keep your toes on a chair.",
          helps: "This is the first inch of every pull-up. Learning it makes the rest of the pull stronger and safer.",
        },
        {
          id: "pu-table-row",
          name: "Table row",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home"],
          gear: ["a sturdy table"],
          steps: [
            "Lie on your back under a heavy, solid table and grip its edge with both hands.",
            "Keep your body in a straight line, knees bent or legs straight.",
            "Pull your chest up toward the table, then lower slowly. Do 5–8.",
            "Rest a minute. Do 3 rounds."
          ],
          easier: "Bend your knees and bring your feet closer.",
          harder: "Straighten your legs, or rest your heels on a chair.",
          helps: "Rows use the same back and arm muscles as a pull-up, at a weight you can handle now.",
          caution: "Test the table first: it must not tip when you pull on one edge. Avoid folding or light tables."
        },
        {
          id: "pu-pack-row",
          name: "Backpack row",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home"],
          gear: ["a backpack"],
          steps: [
            "Put one hand and one knee on a chair or bed, back flat. Hold the backpack in the other hand.",
            "Pull the pack up toward your hip, elbow close to your side. Lower slowly.",
            "Do 10, switch sides. Do 2 rounds."
          ],
          helps: "One arm at a time, you train the big back muscle that does much of the pull-up's work.",
          caution: "Keep your back flat, not rounded."
        },
        {
          id: "pu-chair-assist",
          name: "Chair-assisted pull-ups",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home", "gym"],
          gear: ["pull-up bar", "a sturdy chair"],
          steps: [
            "Set a chair under the bar. Hang with one or both feet resting on the seat.",
            "Pull with your arms, pushing with your legs only as much as you need, until your chin is near the bar.",
            "Lower slowly. Do 5, rest a minute, do 2 more rounds."
          ],
          helps: "Your legs take some weight so your arms can practise the whole movement.",
          caution: "Use a stable chair without wheels and place it squarely under you."
        },
        {
          id: "pu-band-assist",
          name: "Band-assisted pull-ups",
          kind: "practice",
          minutes: 6,
          effort: "moderate",
          where: ["home", "gym"],
          gear: ["pull-up bar", "a resistance band"],
          steps: [
            "Loop a thick band over the bar and pull it through itself so it hangs secure.",
            "Step one foot or knee into the band and grab the bar.",
            "Pull up until your chin is near the bar, lower slowly. Do 3–5, rest a minute, 3 rounds."
          ],
          helps: "The band helps most at the bottom, where the pull is hardest, so you can feel a full pull-up.",
          caution: "Step in and out carefully; a band that slips off a foot snaps back hard."
        },
        {
          id: "pu-flexed-hang",
          name: "Flexed-arm hang",
          kind: "practice",
          minutes: 4,
          effort: "strong",
          where: ["home", "gym"],
          gear: ["pull-up bar", "a sturdy chair"],
          steps: [
            "Stand on a chair so your chin is level with or above the bar. Grip the bar.",
            "Lift your feet off and hold your chin up there as long as you can, up to 10 seconds.",
            "Step back onto the chair. Rest a minute. Do it 3 times."
          ],
          helps: "Holding the top builds strength right where a pull-up finishes.",
          caution: "Have the chair right there to step back onto. Don't drop down on straight arms."
        },
        {
          id: "pu-negatives",
          name: "Slow lowering (negatives)",
          kind: "practice",
          minutes: 6,
          effort: "strong",
          where: ["home", "gym"],
          gear: ["pull-up bar", "a sturdy chair"],
          steps: [
            "Stand on a chair and get your chin over the bar.",
            "Lift your feet and lower yourself as slowly as you can, aiming for 3–5 seconds.",
            "Step back onto the chair. Do 3, rest 2 minutes, do 3 more."
          ],
          helps: "Muscles are stronger lowering than lifting. Slow negatives build pull-up strength faster than almost anything else.",
          caution: "Expect sore arms for a couple of days. Do negatives no more than 2–3 times a week."
        },
        {
          id: "pu-attempt",
          name: "Pull-up attempt",
          kind: "practice",
          minutes: 3,
          effort: "strong",
          where: ["home", "gym", "outside"],
          gear: ["pull-up bar"],
          steps: [
            "Warm up first with a hang and a few shoulder-blade pulls.",
            "Hang, set your shoulders down, and pull as hard as you can, elbows driving toward your ribs.",
            "Note how high you got. Rest 2 minutes and try once more."
          ],
          helps: "Trying the real thing now and then shows you how far you have come, even if you only rise a few inches.",
          caution: "Stop if a shoulder or elbow feels sharp pain."
        },
        {
          id: "pu-swimmers",
          name: "Floor swimmers",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie face down, forehead on a folded towel, arms overhead just off the floor.",
            "Sweep your arms slowly out and down to your hips, like a breaststroke, then back up overhead.",
            "Do 8 slow sweeps, rest, then 8 more."
          ],
          helps: "This moves your shoulders through the whole pull-up path while the upper back works to hold them up.",
        },
        {
          id: "pu-prone-w",
          name: "Lying W squeeze",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie face down. Bend your elbows so your arms make a W beside your head.",
            "Lift your arms and chest a little, squeeze your shoulder blades down and together. Hold 5 seconds.",
            "Lower and rest 5 seconds. Do 8, rest a minute, do 8 more."
          ],
          helps: "Holding the squeeze builds the upper-back strength that finishes a pull-up near the bar.",
          caution: "Keep your neck long, eyes on the floor."
        },
        {
          id: "pu-hollow",
          name: "Hollow hold",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Lie on your back with knees bent, lower back pressed into the floor.",
            "Lift your head and shoulders a little and reach your arms past your ears.",
            "Hold 15–20 seconds. Rest 30 seconds. Do it 3 times."
          ],
          helps: "A pull-up is easier when your body is one firm piece. This is that exact body shape, lying down.",
          caution: "If your lower back lifts, bend your knees more."
        },
        {
          id: "pu-shoulder-taps",
          name: "Plank shoulder taps",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Get into a plank on your hands, on your knees or toes, hands under shoulders.",
            "Lift one hand and tap the opposite shoulder, keeping your hips still. Switch.",
            "Do 10 taps, rest 30 seconds. Do 3 rounds."
          ],
          easier: "Do them with your hands on a counter or bench.",
          helps: "This builds steady shoulders and a firm middle, both of which keep you from swinging on the bar.",
        },
        {
          id: "pu-side-plank",
          name: "Side plank",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Lie on your side, propped on your forearm, elbow under your shoulder, knees bent.",
            "Lift your hips so your body is straight from knees to head. Hold 15–20 seconds.",
            "Switch sides. Do each side twice."
          ],
          harder: "Straighten your legs and balance on your feet.",
          helps: "Side core strength keeps you steady and stops twisting as you pull.",
        },
        {
          id: "pu-counter-pushup",
          name: "Counter push-ups",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home"],
          gear: [],
          steps: [
            "Hands on the edge of a solid kitchen counter, shoulder-width apart. Walk your feet back.",
            "Lower your chest toward the counter, then press back up. Do 8–10.",
            "Rest a minute. Do 2 more rounds."
          ],
          helps: "Pushing balances all the pulling, so your shoulders stay strong and comfortable in every direction.",
        },
        {
          id: "pu-lat-stretch",
          name: "Kneeling side reach",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Kneel and sit back toward your heels, arms reaching forward on the floor.",
            "Walk both hands over to the right and breathe into your left side for 30 seconds. Then the other way."
          ],
          helps: "This lengthens the big back muscle that pulls you up, so your arms can reach fully overhead on the bar.",
        },
        {
          id: "pu-fist-squeeze",
          name: "Hard fist squeezes",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Make a fist and squeeze as hard as is comfortable for 5 seconds, then open your hand wide.",
            "Do 10 with each hand, then shake your hands out."
          ],
          helps: "A small grip warm-up. It wakes up your forearms before hanging, and helps on days with no bar at all.",
        },
        {
          id: "pu-post-stretch",
          name: "Post stretch",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["outside", "gym"],
          gear: [],
          steps: [
            "Hold a solid post, railing or fence top with both hands at about hip height.",
            "Walk your feet back and sink your hips back, arms straight, chest dropping toward the ground. Hold 30 seconds.",
            "Stand up, rest, and do it 3 times."
          ],
          helps: "This lengthens the back and shoulders so your arms can reach straight overhead to start each pull.",
        },
        {
          id: "pu-park-hang",
          name: "Park bar hangs",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find monkey bars or a solid bar you can reach from the ground.",
            "Hang for 10–20 seconds, shoulders gently pulled down, feet ready to step down.",
            "Rest a minute. Do it 3 times."
          ],
          helps: "Hanging builds the grip and shoulder strength that every pull-up starts from.",
          caution: "Check the bar is solid and dry. Stop if your shoulders hurt (not just tired)."
        },
        {
          id: "pu-park-scap",
          name: "Park bar shoulder-blade pulls",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Hang from a solid park bar with straight arms.",
            "Without bending your elbows, pull your shoulders down away from your ears, lifting yourself an inch.",
            "Relax back down slowly. Do 5–8, rest, then 2 more rounds."
          ],
          helps: "This is the first inch of every pull-up. Learning it makes the rest of the pull stronger and safer.",
          caution: "Check the bar is solid and dry before you hang."
        },
        {
          id: "pu-park-row",
          name: "Low-bar rows at the park",
          kind: "practice",
          minutes: 6,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find a solid bar about waist height. Hold it and walk your feet forward under it.",
            "Lean back with straight arms and your body straight, then pull your chest to the bar. Lower slowly.",
            "Do 5–8. Rest a minute. Do 3 rounds."
          ],
          easier: "Stand more upright, feet further back.",
          helps: "Rows use the same back and arm muscles as a pull-up, at a weight you can handle now.",
          caution: "Make sure the bar is fixed solid before you lean your weight on it."
        },
        {
          id: "pu-park-assisted",
          name: "Feet-assisted pull-ups at the park",
          kind: "practice",
          minutes: 6,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Find a bar low enough that you can stand under it with bent knees, or one above a step or platform.",
            "Hold the bar, keep your feet down, and pull up, pushing with your legs only as much as you need.",
            "Lower slowly. Do 5, rest a minute, do 2 more rounds."
          ],
          helps: "Your legs take some weight so your arms can practise the whole pull-up movement.",
          caution: "Make sure your footing is solid and dry."
        },
        {
          id: "pu-park-negatives",
          name: "Park bar negatives",
          kind: "practice",
          minutes: 6,
          effort: "strong",
          where: ["outside"],
          gear: [],
          steps: [
            "Use a playground bar with a step or platform under it, so you can start with your chin over the bar.",
            "Lift your feet and lower yourself as slowly as you can, aiming for 3–5 seconds.",
            "Step back up. Do 3, rest 2 minutes, do 3 more."
          ],
          helps: "Slow lowering builds pull-up strength faster than almost anything else.",
          caution: "Only on a solid bar with a stable step. Expect sore arms; do these no more than 2–3 times a week."
        },
        {
          id: "pu-monkey-bars",
          name: "Monkey-bar moves",
          kind: "practice",
          minutes: 5,
          effort: "strong",
          where: ["outside"],
          gear: [],
          steps: [
            "Hang from the first rung of the monkey bars.",
            "Reach for the next rung and move one or two rungs along, then step or drop down softly.",
            "Rest a minute. Do it 4 times."
          ],
          helps: "Swinging between rungs means hanging one-handed for a moment, which builds grip and pulling strength fast.",
          caution: "Only go where you can step down easily. Land with bent knees. Stop if a shoulder hurts."
        },
        {
          id: "pu-playground",
          name: "Playground bar visit",
          kind: "outing",
          minutes: 30,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Walk to a park with monkey bars or a low bar.",
            "Do a few hangs, shoulder-blade pulls, and bent-knee rows on a bar at hip height.",
            "Try moving along the monkey bars a couple of rungs if you feel good.",
            "Walk home. The walk counts too."
          ],
          helps: "Getting outside to play on a bar makes practice feel less like a chore and adds variety to your grip.",
          caution: "Check the bar is solid and dry before you hang."
        },
        {
          id: "pu-gym",
          name: "Gym pulling session",
          kind: "outing",
          minutes: 40,
          effort: "moderate",
          where: ["gym"],
          gear: [],
          steps: [
            "Warm up 5 minutes on a bike or rower.",
            "Use the assisted pull-up machine or lat pulldown: 3 rounds of 6–8, at a weight where the last 2 are hard.",
            "Add 3 rounds of seated rows or ring rows.",
            "Finish with 2 dead hangs. Ask staff to show you any machine you're unsure of."
          ],
          helps: "Gym machines let you practise the pull-up movement with just the right amount of help, and lower it over time.",
        }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "touch-toes",
      title: "Touch my toes",
      emoji: "🙆‍♀️",
      picture: "You bend forward with straight knees, breathing easy, and your fingertips rest on your toes.",
      about: "Touching your toes mostly asks the backs of your legs (hamstrings and calves) to lengthen, and your hips to fold forward instead of just your back rounding. Flexibility changes slowly and responds best to frequent, gentle, relaxed stretching rather than forcing it.",
      checkpoints: [
        { id: "tt-relaxed", text: "Hang in a forward fold for 30 seconds with relaxed, easy breathing" },
        { id: "tt-shins", text: "Reach mid-shin with straight knees without straining" },
        { id: "tt-ankles", text: "Reach your ankles with straight knees" },
        { id: "tt-seated", text: "Sit with legs straight and reach your toes" },
        { id: "tt-touch", text: "Standing, touch your toes with straight knees" }
      ],
      activities: [
        {
          id: "tt-bent-fold",
          name: "Bent-knee forward fold",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Stand with feet hip-width apart and bend your knees as much as you need.",
            "Fold forward from your hips and let your chest rest near your thighs, arms hanging.",
            "Breathe slowly for 30 seconds. Roll up slowly. Do it 3 times."
          ],
          helps: "Bending your knees lets your back relax first. It is the safe starting shape for the toe touch.",
          caution: "Roll up slowly so you don't get dizzy."
        },
        {
          id: "tt-ragdoll",
          name: "Ragdoll sway",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Fold forward with knees bent and hold opposite elbows.",
            "Sway gently side to side, letting your head and arms hang heavy.",
            "Stay for a minute or two, then roll up slowly."
          ],
          helps: "Letting your upper body hang gives the backs of your legs a gentle, relaxed stretch from gravity alone.",
        },
        {
          id: "tt-cat-cow",
          name: "Cat and cow",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Get on hands and knees, hands under shoulders, knees under hips.",
            "Breathe in and let your belly drop, looking forward. Breathe out and round your back, tucking your chin.",
            "Move slowly with your breath for 10 rounds."
          ],
          helps: "A spine that moves easily lets the fold spread along your whole back instead of pulling in one spot.",
          caution: "Kneel on something soft if your knees are tender."
        },
        {
          id: "tt-hinge",
          name: "Hip hinge practice",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Stand with hands on your hip bones, knees soft.",
            "Push your hips back as if closing a drawer with your bottom, keeping your back flat. Stop when your thighs pull.",
            "Stand back up. Do 10 slow ones."
          ],
          helps: "A toe touch is mostly a hip fold. This teaches your hips, not just your back, to do the bending.",
        },
        {
          id: "tt-calf-wall",
          name: "Wall calf stretch",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Face a wall with your hands on it. Step one foot back, heel on the floor.",
            "Lean in until you feel the back calf stretch. Hold 30 seconds.",
            "Switch legs. Do each side twice."
          ],
          helps: "Tight calves pull from the bottom of the chain. Loosening them gives your fingers a little more reach.",
        },
        {
          id: "tt-lying-hamstring",
          name: "Lying hamstring stretch",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Lie on your back, knees bent. Lift one leg and hold behind the thigh with both hands.",
            "Slowly straighten that knee until you feel a stretch behind the thigh. Hold 30–45 seconds, breathing.",
            "Switch legs. Do each side twice."
          ],
          helps: "Lying down lets your back rest completely so the stretch goes right where you need it: the back of the thigh.",
        },
        {
          id: "tt-seated-one-leg",
          name: "Seated one-leg reach",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Sit on the floor with one leg straight and the other foot tucked against the inside of that thigh.",
            "Sit tall, then fold forward from your hips toward the straight leg. Hold 30–45 seconds.",
            "Switch legs. Do each side twice."
          ],
          easier: "Sit on a folded blanket or cushion to tip your hips forward.",
          helps: "One leg at a time is easier to relax into, and it shows you if one side is tighter.",
        },
        {
          id: "tt-childs-pose",
          name: "Child's pose",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Kneel, sit back toward your heels, and fold forward with your arms reaching ahead on the floor.",
            "Rest your forehead down and breathe into your back for a minute or two."
          ],
          helps: "This lengthens your lower back softly, which helps it round comfortably in a toe touch.",
          caution: "Put a pillow between your heels and seat if your knees complain."
        },
        {
          id: "tt-figure-four",
          name: "Figure-four hip stretch",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Lie on your back, knees bent. Cross your right ankle over your left knee.",
            "Hold behind your left thigh and draw it gently toward you until you feel the right hip. Hold 45 seconds.",
            "Switch sides."
          ],
          helps: "Loose hip muscles let your pelvis tip forward more freely, which is a big part of reaching down.",
        },
        {
          id: "tt-low-lunge",
          name: "Low lunge",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Kneel on one knee, the other foot flat in front of you.",
            "Shift your weight forward gently until you feel the front of the back hip. Hold 30–45 seconds.",
            "Switch sides."
          ],
          helps: "Sitting a lot tightens the front of the hips. Balancing that out lets your hips move freely in both directions.",
          caution: "Pad the knee on the floor."
        },
        {
          id: "tt-elephant-walk",
          name: "Elephant walk",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Fold forward with hands on your shins, the floor, or a low surface.",
            "Bend one knee and straighten the other, then switch, like walking in place.",
            "Keep going slowly for 1 minute, then roll up."
          ],
          helps: "Moving in and out of the stretch, one leg at a time, eases the backs of your legs without forcing them.",
        },
        {
          id: "tt-roll-down",
          name: "Slow roll-down",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Stand tall. Tuck your chin and slowly roll down one bone at a time, knees soft.",
            "Hang at the bottom for 3 breaths.",
            "Roll back up slowly, head last. Do it 4 times."
          ],
          helps: "This practises the full movement of a toe touch slowly, so your body learns it is safe to go there.",
          caution: "Skip this one if forward bending bothers your back; stick to the lying stretches."
        },
        {
          id: "tt-contract-relax",
          name: "Tighten and let go",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home"],
          gear: [],
          steps: [
            "Lie on your back and hold one leg up behind the thigh until you feel a stretch.",
            "Gently press the leg back into your hands for 5 seconds, as if pushing it to the floor.",
            "Relax and breathe out, easing the leg a little closer. Do 3 rounds, then switch legs."
          ],
          helps: "Tightening a muscle then relaxing it often lets it stretch a little further. A known, gentle trick.",
          caution: "Press gently, about a third of your strength. Never bounce."
        },
        {
          id: "tt-good-morning",
          name: "Bodyweight good mornings",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home"],
          gear: [],
          steps: [
            "Stand with feet hip-width, hands lightly on your chest, knees soft.",
            "Hinge forward from your hips with a flat back until you feel the backs of your thighs.",
            "Squeeze your seat to stand up. Do 12 slow ones, rest, then 12 more."
          ],
          helps: "Strength through a stretch helps your body trust the new range, so it keeps it.",
        },
        {
          id: "tt-routine",
          name: "Full toe-touch routine",
          kind: "practice",
          minutes: 15,
          effort: "gentle",
          where: ["home"],
          gear: [],
          steps: [
            "Cat and cow for 2 minutes, then child's pose for 1 minute.",
            "Lying hamstring stretch, 1 minute each leg. Figure-four, 1 minute each side.",
            "Low lunge, 1 minute each side. Wall calf stretch, 1 minute each side.",
            "Seated one-leg reach, 1 minute each side. Finish with 3 slow roll-downs."
          ],
          helps: "A longer, relaxed stretch hits every part of the chain from calves to back, which is what the toe touch uses.",
        },
        {
          id: "tt-class",
          name: "Beginner yoga or stretch class",
          kind: "outing",
          minutes: 60,
          effort: "gentle",
          where: ["gym"],
          gear: [],
          steps: [
            "Find a beginner, gentle, or restorative class at a gym, studio, or community centre.",
            "Tell the teacher you're new. Use blocks and straps if they offer them.",
            "Go only as far as feels like a good stretch, not a strain."
          ],
          helps: "A teacher can spot how you fold and suggest small changes, and an hour of stretching goes by faster in company.",
        },
        {
          id: "tt-walk-stretch",
          name: "Walk and stretch",
          kind: "outing",
          minutes: 30,
          effort: "gentle",
          where: ["outside"],
          gear: [],
          steps: [
            "Go for a relaxed 20-minute walk.",
            "Stop at a bench or fence and do a calf stretch and a standing hamstring stretch, 30 seconds each leg.",
            "Walk home. Muscles stretch more easily when they're warm."
          ],
          helps: "Warm muscles stretch further. A walk first makes your toe-touch practice feel easier.",
        }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "run-5k",
      title: "Jog 5 km without stopping",
      emoji: "🏃‍♀️",
      picture: "You jog at an easy pace, breathing steady, and keep going all the way to 5 km.",
      about: "Jogging 5 km takes roughly 30–45 minutes at an easy beginner pace. It asks your heart and lungs to work steadily for that long, and your calves, ankles and knees to handle thousands of small landings. The usual way there is walk-jog intervals, slowly growing the jogging parts over weeks.",
      checkpoints: [
        { id: "r5-walk30", text: "Walk briskly for 30 minutes" },
        { id: "r5-intervals", text: "Do 8 rounds of 1 minute jogging and 90 seconds walking" },
        { id: "r5-5min", text: "Jog 5 minutes without stopping, able to talk in short sentences" },
        { id: "r5-10min", text: "Jog 10 minutes without stopping" },
        { id: "r5-20min", text: "Jog 20 minutes without stopping" },
        { id: "r5-5k", text: "Jog 5 km without stopping" }
      ],
      activities: [
        {
          id: "r5-ankle-circles",
          name: "Ankle circles",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "outside"],
          gear: [],
          steps: [
            "Stand holding a wall or sit in a chair. Lift one foot.",
            "Circle the ankle slowly 10 times each way, then point and flex 10 times.",
            "Switch feet."
          ],
          helps: "Every jogging step lands on your ankles. Moving them first helps them take the load smoothly.",
        },
        {
          id: "r5-leg-swings",
          name: "Leg swings",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Hold a wall with one hand. Swing the outside leg forward and back, easy and relaxed, 10 times.",
            "Face the wall and swing the leg side to side across your body 10 times.",
            "Switch legs."
          ],
          helps: "Loose hips give you an easier, smoother stride. A good warm-up before a walk-jog.",
        },
        {
          id: "r5-calf-raise",
          name: "Calf raises",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Stand with fingertips on a wall for balance.",
            "Rise slowly onto your toes, pause, lower slowly. Do 15.",
            "Rest 30 seconds. Do 2 more rounds."
          ],
          helps: "Your calves absorb and push off on every jogging step. Stronger calves mean less soreness and fewer niggles.",
        },
        {
          id: "r5-balance",
          name: "One-leg balance",
          kind: "practice",
          minutes: 2,
          effort: "gentle",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Stand near a wall. Lift one foot.",
            "Balance for up to 30 seconds, touching the wall when you need to.",
            "Switch legs. Do each side twice."
          ],
          helps: "Jogging is a series of one-leg landings. Better balance keeps your ankles and knees steady.",
        },
        {
          id: "r5-bridge",
          name: "Glute bridge",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Lie on your back, knees bent, feet flat and hip-width apart.",
            "Press through your heels and lift your hips. Hold 2 seconds, lower slowly.",
            "Do 12, rest, then 12 more."
          ],
          helps: "Strong seat muscles keep your hips and knees lined up as you tire on longer jogs.",
        },
        {
          id: "r5-march",
          name: "Marching warm-up",
          kind: "practice",
          minutes: 3,
          effort: "gentle",
          where: ["home", "outside"],
          gear: [],
          steps: [
            "March on the spot, swinging your arms, for 1 minute.",
            "Lift your knees a little higher for 1 minute.",
            "Finish with 1 minute of gentle heel lifts, rolling through your feet."
          ],
          helps: "Getting your heart rate up slowly makes the first minutes of jogging feel much easier.",
        },
        {
          id: "r5-stretch",
          name: "After-jog stretch",
          kind: "practice",
          minutes: 5,
          effort: "gentle",
          where: ["home", "outside"],
          gear: [],
          steps: [
            "Calf: hands on a wall, one foot back, heel down, lean in. 30 seconds each side.",
            "Front of thigh: hold a wall, hold one ankle behind you, knees together. 30 seconds each side.",
            "Back of thigh: one heel forward, toes up, hinge forward gently. 30 seconds each side.",
            "Walk around slowly for a minute."
          ],
          helps: "Easing the legs that did the work helps you feel less stiff for the next outing.",
        },
        {
          id: "r5-jog-spot",
          name: "Easy jog on the spot",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home"],
          gear: [],
          steps: [
            "March for 1 minute to warm up.",
            "Jog lightly on the spot for 30 seconds, landing softly, then march for 30 seconds.",
            "Repeat 3 times, then march for the last minute."
          ],
          helps: "A taste of the jog-then-walk rhythm, at home, on days you can't get out.",
          caution: "Land quietly on the balls of your feet with soft knees. Wear shoes if your floor is hard."
        },
        {
          id: "r5-single-calf",
          name: "One-leg calf raises",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "gym"],
          gear: [],
          steps: [
            "Stand on one foot, fingertips on a wall.",
            "Rise onto your toes slowly, lower slowly. Do 8–12.",
            "Switch feet. Rest and do another round."
          ],
          helps: "Jogging puts several times your weight through one calf at a time. This trains for exactly that.",
        },
        {
          id: "r5-split-squat",
          name: "Split squat",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home", "gym", "outside"],
          gear: [],
          steps: [
            "Stand in a long stride, back heel lifted, a hand on a wall for balance.",
            "Lower straight down by bending both knees, then press up through the front foot.",
            "Do 8, switch legs. Rest and do another round."
          ],
          helps: "Strong thighs help your knees handle the landings, especially late in a jog when you're tired.",
          caution: "Keep the front knee over the middle of your foot."
        },
        {
          id: "r5-step-ups",
          name: "Step-ups",
          kind: "practice",
          minutes: 6,
          effort: "strong",
          where: ["home", "gym"],
          gear: ["stairs or a step"],
          steps: [
            "Step up onto the bottom stair with one foot, stand tall, step down.",
            "Go at a brisk steady pace for 1 minute, switching the leading leg halfway.",
            "Rest 1 minute. Do 3 rounds."
          ],
          helps: "This builds leg strength and makes your heart work, both things jogging needs.",
          caution: "Hold the rail if you need it."
        },
        {
          id: "r5-squat",
          name: "Bodyweight squats",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Stand with feet about shoulder-width apart, arms out in front.",
            "Sit your hips back and down as if onto a chair, then stand up. Do 10.",
            "Rest a minute. Do 2 more rounds."
          ],
          easier: "Only go halfway down.",
          helps: "Strong thighs and hips soak up the landings of every jogging step, so your knees don't have to.",
          caution: "Keep your knees in line with your toes and your heels down."
        },
        {
          id: "r5-reverse-lunge",
          name: "Reverse lunges",
          kind: "practice",
          minutes: 5,
          effort: "moderate",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Stand tall near a wall or fence for balance.",
            "Step one foot back and lower your back knee toward the ground, then push through the front foot to stand.",
            "Do 8 each side. Rest a minute and do another round."
          ],
          helps: "Jogging is one leg at a time. This builds strength on each leg separately.",
          caution: "Keep the front knee over the middle of the foot."
        },
        {
          id: "r5-pogo",
          name: "Small ankle hops",
          kind: "practice",
          minutes: 3,
          effort: "moderate",
          where: ["home", "outside", "gym"],
          gear: [],
          steps: [
            "Stand with feet together, knees soft. Hop gently on the balls of your feet, only an inch or two high.",
            "Do 15 quiet, springy hops. Rest 30 seconds.",
            "Do 3 rounds."
          ],
          helps: "These train your calves and ankles to be springy and take repeated small landings, which is what jogging is.",
          caution: "Wear shoes and keep it low and quiet. Skip it if your knees, shins or feet are sore."
        },
        {
          id: "r5-skips",
          name: "Easy skipping drill",
          kind: "practice",
          minutes: 4,
          effort: "moderate",
          where: ["outside", "gym"],
          gear: [],
          steps: [
            "On a flat path, skip lightly for 20 metres, like a child skipping, swinging your arms.",
            "Walk back to where you started.",
            "Do it 5 or 6 times."
          ],
          helps: "Skipping teaches light, quick feet and an easy rhythm, which makes jogging smoother.",
          caution: "Keep it gentle and low. Watch your footing."
        },
        {
          id: "r5-mini-walk-jog",
          name: "Mini walk-jog",
          kind: "practice",
          minutes: 12,
          effort: "moderate",
          where: ["outside"],
          gear: [],
          steps: [
            "Walk briskly for 3 minutes.",
            "Jog very slowly for 30–60 seconds, then walk for 90 seconds. Repeat 3 or 4 times.",
            "Walk for the last 2 minutes."
          ],
          helps: "A short taste of walk-jog when time is tight. Every jogging minute adds up.",
          caution: "Jog slowly enough that you could talk."
        },
        {
          id: "r5-brisk-walk-short",
          name: "Quick brisk walk",
          kind: "practice",
          minutes: 10,
          effort: "gentle",
          where: ["outside"],
          gear: [],
          steps: [
            "Walk easy for 2 minutes.",
            "Walk briskly, like you're a bit late, for 6 minutes.",
            "Ease off for the last 2 minutes."
          ],
          helps: "Even ten minutes of brisk walking builds the heart and leg base that jogging grows from.",
        },
        {
          id: "r5-bike",
          name: "Easy bike or elliptical",
          kind: "practice",
          minutes: 15,
          effort: "moderate",
          where: ["gym"],
          gear: [],
          steps: [
            "Start easy for 3 minutes on a stationary bike or elliptical.",
            "Go a little harder, so you breathe faster but can still talk, for 10 minutes.",
            "Ease off for the last 2 minutes."
          ],
          helps: "This builds the same heart and lung fitness as jogging, with no pounding on your legs.",
        },
        {
          id: "r5-treadmill-drill",
          name: "Treadmill jog bursts",
          kind: "practice",
          minutes: 12,
          effort: "strong",
          where: ["gym"],
          gear: [],
          steps: [
            "Walk briskly on the treadmill for 3 minutes.",
            "Raise to an easy jog for 1 minute, then walk for 1 minute. Repeat 3 times.",
            "Walk easy for the last 3 minutes."
          ],
          helps: "Short, steady jog bursts on a treadmill build jogging time on any day, whatever the weather.",
          caution: "Use the safety clip and hold the rails when changing speed."
        },
        {
          id: "r5-brisk-walk",
          name: "Brisk walk",
          kind: "outing",
          minutes: 30,
          effort: "gentle",
          where: ["outside"],
          gear: ["comfortable shoes"],
          steps: [
            "Walk easy for 5 minutes.",
            "Walk briskly, like you're a bit late, for 20 minutes.",
            "Ease off for the last 5 minutes."
          ],
          helps: "Brisk walking builds the base your heart, lungs and legs need before jogging feels manageable.",
        },
        {
          id: "r5-walk-jog-1",
          name: "Walk-jog: short jogs",
          kind: "outing",
          minutes: 30,
          effort: "moderate",
          where: ["outside"],
          gear: ["comfortable shoes"],
          steps: [
            "Walk briskly for 5 minutes to warm up.",
            "Jog slowly for 1 minute, then walk for 90 seconds. Repeat 8 times.",
            "Walk for 5 minutes to finish."
          ],
          helps: "Short jogs with walks between let your body get used to jogging without wearing you out.",
          caution: "Jog slowly enough that you could talk. Slower than you think is right."
        },
        {
          id: "r5-walk-jog-2",
          name: "Walk-jog: longer jogs",
          kind: "outing",
          minutes: 30,
          effort: "moderate",
          where: ["outside"],
          gear: ["comfortable shoes"],
          steps: [
            "Walk briskly for 5 minutes.",
            "Jog easy for 3 minutes, walk for 90 seconds. Repeat 4 or 5 times.",
            "Walk for 5 minutes to finish."
          ],
          helps: "Stretching the jogging parts a little at a time is how 1 minute becomes 30.",
          caution: "Only move up to this when the 1-minute jogs feel comfortable."
        },
        {
          id: "r5-treadmill",
          name: "Treadmill walk-jog",
          kind: "outing",
          minutes: 30,
          effort: "moderate",
          where: ["gym"],
          gear: [],
          steps: [
            "Walk for 5 minutes at an easy pace.",
            "Raise the speed to an easy jog for 2 minutes, then back to walking for 2. Repeat 5 times.",
            "Walk 5 minutes to cool down."
          ],
          helps: "A treadmill keeps the pace steady and is a good fallback on cold, icy, or dark days.",
          caution: "Use the safety clip and hold the rails when changing speed."
        },
        {
          id: "r5-steady-jog",
          name: "Steady easy jog",
          kind: "outing",
          minutes: 35,
          effort: "strong",
          where: ["outside"],
          gear: ["comfortable shoes"],
          steps: [
            "Walk briskly for 5 minutes.",
            "Jog at a slow, chatty pace for 10–20 minutes without stopping. Walk if you need to, then jog again.",
            "Walk for 5 minutes to finish."
          ],
          helps: "Longer unbroken jogs build the steady endurance that 5 km asks for.",
          caution: "Aches that fade as you warm up are normal. Pain that gets worse as you go means stop and walk home."
        },
        {
          id: "r5-5k-try",
          name: "5 km try",
          kind: "outing",
          minutes: 50,
          effort: "strong",
          where: ["outside"],
          gear: ["comfortable shoes", "water"],
          steps: [
            "Plan a 5 km route, or use a phone app to track the distance.",
            "Walk 5 minutes to warm up.",
            "Jog at your slowest easy pace, aiming to keep going the whole 5 km.",
            "Walk 5 minutes to finish, whether you jogged it all or not."
          ],
          helps: "This is the goal itself. Wherever you stop, that tells you exactly where you are now.",
          caution: "Try this only once 20–25 minutes of steady jogging feels okay."
        }
      ]
    }
  ]
};
