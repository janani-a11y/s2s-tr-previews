// Chapter data, single source of truth.
// Schema:
//   activity.title: short name of the activity (the thing, not the action)
//   activity.markers: array of {kind, label} for the small chips under the title (READ / DISCUSS / DRAW / etc.)
//   activity.summary: one short line of what happens
//   activity.keyNote: the key teaching note (was "quickMove")
//   activity.fullGuidance: prose on how the activity goes
//   activity.childSays: [{said, helps}] - what kids might say + the move
//   activity.classroom: {place, story} - real classroom anecdote, end on the moment
//   activity.arriveAt: array of {label, body} - "Arriving on the concept" steps for closure
//   activity.extension / writingSupport
//   activity.misconception: {label, note}
//   activity.letsReviseQs: array of Q-IDs (matched against letsRevise[].q)

window.CHAPTER = {
  meta: {
    title: "How Plants Multiply",
    chapter: "Chapter 1",
    grade: "Grade 5",
    series: "Anubhooti Science",
    pages: "pp. 11–31",
    periods: "8–10 periods of 40 min",
  },
  bigIdea: `By Grade 5, children have already met "plants need water and sunlight" several times, and they have planted at least one seed in school. The next conceptual move is this: plants make more of themselves, and they do it in more ways than one. Flowers are not decoration; they are the plant's way of producing the next generation. The four-group growing experiment on pp.24-26 is the conceptual centre, moong from seed, potato from eyes, mint from a stem cutting, onion from a bulb, all four growing at once in the classroom. Children compare what happened across groups and arrive at the idea themselves: there is more than one way for a plant to start a new plant.`,
  outcomes: {
    Attitude: [
      "Notices flowers and plants in surroundings with sustained curiosity, beyond a single lesson.",
      "Takes a flower seriously as a working object, not as something pretty to draw.",
      "Develops patience for multi-day and multi-week observation tasks.",
      "Sees farmers and gardeners as people who use scientific knowledge in everyday work.",
    ],
    Skills: [
      "Observes and records features of flowers (colour, petal number, smell, arrangement) using a simple table.",
      "Dissects a flower carefully and identifies petals, sepals, stamen, and pistil.",
      "Predicts the outcome of a setup and checks the prediction over days or weeks.",
      "Compares results across groups and draws a conclusion the data supports.",
      "Reasons about cause and effect: what would happen if pollen were missing, if seeds had no way to travel.",
    ],
    Knowledge: [
      "Names the four main parts of a flower and the function of each in reproduction.",
      "Explains pollination as the transfer of pollen from stamen to pistil, and names common pollinators.",
      "Distinguishes seed-based (sexual) reproduction from vegetative reproduction with examples.",
      "Names four methods of seed dispersal (wind, water, animals, explosion) with one example each.",
      "Names plant parts used in vegetative propagation (cuttings, runners, rhizomes, bulbs, leaves, tubers).",
    ],
  },
  phases: {
    Engage:    { color: "#E8A87C", label: "Engage",    blurb: "Surface what children already think; set up the puzzle." },
    Explore:   { color: "#7FB069", label: "Explore",   blurb: "Hands-on. Dissect, set up, observe over time." },
    Explain:   { color: "#5B8FB9", label: "Explain",   blurb: "Name what the class has just seen, children's words first." },
    Elaborate: { color: "#B07BAC", label: "Elaborate", blurb: "Take the idea out of class, journals, multi-week tasks." },
    Evaluate:  { color: "#D97757", label: "Evaluate",  blurb: "Concept Checks and Let's Revise. Use, not just recall." },
  },
  sections: [
    {
      id: "s1",
      number: 1,
      title: "Flowers Flowers Everywhere",
      pages: "pp. 11–15",
      periods: "2 periods",
      icon: "flower-show",
      concept: "Flowers vary widely in colour, shape, petal number, smell, and arrangement; these features are not random.",
      thinking: `It is tempting to jump straight to "flowers come in many colours, shapes and sizes" and move on. The slower path works better here: let children list flowers they have actually seen, draw an imagined flower that does not exist, walk in the school garden and fill in the observation table on p.13, and only then meet the textbook line on p.15.`,
      extension: `Walk the local neighbourhood with one parent or grandparent over the weekend. Find five flowering plants you can name. For each, note: colour, petal count (if visible), smell, and whether you have ever seen an insect on it. Bring the list back. The class will use it to start Section 2's dissection lesson.`,
      activities: [
        {
          id: "a1-1",
          title: "The Flower-Show Opening",
          page: "p. 11–12",
          phase: "Engage",
          time: "15 min",
          builds: { attitude: [0, 1], skills: [0], knowledge: [] },
          markers: [
            { kind: "read", label: "READ p.11–12" },
            { kind: "discuss", label: "DISCUSS Q1–Q2" },
            { kind: "draw", label: "DRAW" },
          ],
          summary: "Imagine and draw a flower that might not exist.",
          keyNote: "Imagined-flower drawings that stay genuinely strange tend to do more for this section than ones nudged towards realism.",
          fullGuidance: `What children draw here tells you a lot about their working idea of a flower. Most will draw a five-petalled symmetric thing in red or yellow. A few will draw rectangles, no petals at all, or flowers that look like cups. Welcoming all of them onto the wall and asking, "What is the same in everyone's drawing? What is different?" surfaces the unspoken assumptions before we challenge them.`,
          childSays: [
            { said: "Child draws a flower that is just a stem with leaves and no petals at all.", helps: "Worth taking seriously. \"Could a flower have no petals?\", factually, yes. Telling them to add petals closes a question we want to keep open." },
            { said: "Child copies a real flower they have seen.", helps: "A gentle, \"Could you change one thing about it that would make it not exist?\" usually works." },
            { said: "Child says \"I cannot draw a flower that does not exist.\"", helps: "Asking what colour a flower is never, and starting from there, usually opens it up." },
          ],
          arriveAt: [
            {
              label: "Surface what's on the wall.",
              body: `"Look at the drawings. Some have many petals, some have none. Some are bright, some are dull. Some are shapes I have never seen on a real plant." Read out two or three of the strangest ones, naming the child who drew it. No evaluation yet.`,
            },
            {
              label: "Group what we see.",
              body: `"Some of you drew flowers like the ones we know, bright, with petals all around. Some of you drew flowers that look like nothing we have seen. The question we are starting with is: which of these could be real? Which could not? And how would we know?"`,
            },
            {
              label: "Arriving on the concept.",
              body: `"What we have on the wall today is a question, not an answer. Real flowers come in more shapes and colours than most of us have noticed. In the next class, we are going to walk in the garden and look carefully at the flowers that are actually there. Then we will come back and decide which of your drawings could be real."`,
            },
          ],
          classroom: {
            place: "From a Grade 5 classroom",
            story: `Three flowers on the wall had no petals at all, just stems with leaves, or a circle with dots in the middle. Two were drawn in colours nobody could agree on (was that brown, or was it red gone wrong?). One child argued his flower could exist if it grew underground; another said that wasn't really a flower then. They were still arguing when the bell rang, and the wall stayed up for the next class.`,
          },
          writingSupport: "Sentence frame: My flower has ___ petals. They are ___ in colour. It smells like ___.",
          letsReviseQs: ["Q3b"],
          misconception: null,
        },
        {
          id: "a1-2",
          title: "The School-Garden Walk",
          page: "p. 13",
          phase: "Explore",
          time: "30 min",
          builds: { attitude: [0, 1], skills: [0], knowledge: [] },
          markers: [
            { kind: "read", label: "READ p.13 (table)" },
            { kind: "go", label: "WALK in the garden" },
            { kind: "observe", label: "OBSERVE in pairs" },
            { kind: "write", label: "WRITE the table" },
          ],
          summary: "Fill the observation table for 6–8 plants in the garden.",
          keyNote: "Walking with the table in hand and writing while observing, rather than from memory back at the desk, is what makes this activity worth its time.",
          fullGuidance: `Children working in pairs, with one observing and one writing, tends to produce richer entries than every child working alone. Reminding the class before they go out that "smell" has a specific column, none / good / bad / faint / strong, and that a flower with no smell is a real entry, not a missed one, helps the data come back honest.`,
          childSays: [
            { said: "Pair brings back a table with \"white\" for every flower because they only looked at the jasmine bush.", helps: "Walking past three other plants on the way back and asking them to add three more rows usually works." },
            { said: "Child writes \"good\" for every smell.", helps: "\"Did you actually smell each one? What did the marigold smell like compared to the rose?\" Once they have one contrast, the rest of the column gets more honest." },
            { said: "No flowers in bloom in the school garden.", helps: "Bringing in a few flowers from outside (a bouquet from a market) and arranging them on six tables works as a substitute." },
          ],
          arriveAt: [
            {
              label: "Surface the data.",
              body: `Bring the tables to the board. "Read out one row from your table. The flower's name, then its features." Five or six children read in turn. As each goes up, mark the differences on the board: one petal vs many, single vs cluster, smell vs none, big vs small.`,
            },
            {
              label: "Compare across the class.",
              body: `"Look at our combined table. The marigolds are clusters. The hibiscus is single. The roses smell, the bougainvillea does not. The jasmine has many small flowers, the lotus has one big one. Different flowers, very different choices. Why might one plant choose clusters and another choose one big flower?" Take all answers. None get a tick or cross yet.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"Today we have proof in front of us: flowers are not all the same. Each plant we saw made a different choice, petal number, smell, colour, arrangement. We do not yet know why each plant made the choice it made. That is where we are going next."`,
            },
          ],
          classroom: {
            place: "From a Bengaluru classroom",
            story: `In October the school garden was between bloom cycles. The teacher brought five flowers from a market, jasmine, marigold, hibiscus, rose, and a small wild blue flower nobody could name. Most pairs spent their time on the unnamed one. They counted petals four ways (some were folded), argued about the smell, and brought their tables to the front to compare. By the end, the unnamed flower had eight different entries, one for each pair, and "smell" had five different words.`,
          },
          writingSupport: "Pre-printing the column headings large on a sheet, with one row per flower already drawn in, helps children who struggle to copy table layouts.",
          letsReviseQs: [],
          misconception: null,
        },
        {
          id: "a1-3",
          title: "Ask a Botanist",
          page: "p. 14",
          phase: "Explain",
          time: "20 min",
          builds: { attitude: [0, 1], skills: [0, 4], knowledge: [] },
          markers: [
            { kind: "read", label: "READ p.14 Q2a–c" },
            { kind: "write", label: "WRITE silently 5 min" },
            { kind: "discuss", label: "DISCUSS Q2a" },
            { kind: "reveal", label: "SHOW Trillium image" },
          ],
          summary: "Three botanist questions: why colours, why some petal numbers, why no colourful stems.",
          keyNote: "Holding the textbook answer back lets children's hypotheses do the work of opening Section 2 and Section 3.",
          fullGuidance: `Children will guess: to look pretty, to attract bees, so people will pick them, because the soil makes them that colour. All these go on the board, and none get a tick or a cross yet. We are not yet using the word "pollinator", that comes in Section 3. The work in this activity is to take the children's hypotheses seriously enough to test them.`,
          childSays: [
            { said: "Child says \"flowers are colourful because plants want to be beautiful.\"", helps: "A real Grade 5 answer. \"Beautiful for whom? Who is looking?\" usually opens it up to bees, butterflies, people." },
            { said: "Child gives the textbook answer immediately (\"to attract bees for pollination\").", helps: "Their answer goes on the board with the others. \"Anyone else have a different idea?\" keeps space for the children who do not yet know the term." },
            { said: "Class gets stuck on Q2c (no colourful stems).", helps: "\"What is the stem doing?\" If the stem is for support and water-carrying, it does not need to be noticed. The function-first idea opens it up." },
          ],
          arriveAt: [
            {
              label: "Read the answers back.",
              body: `"We have these on the board: ___, ___, ___, ___." Read each one aloud as the children gave it, naming who said it. No evaluation yet.`,
            },
            {
              label: "Group the ideas.",
              body: `"Some of you said colour is for humans, to make us happy, so we will pick them or grow them. Some of you said colour is for insects, bees, butterflies. Some of you said the soil makes the colour. These are three very different ideas about who or what flower colour is for. Let us test them."`,
            },
            {
              label: "Reason together.",
              body: `"If colour is just for humans, what about flowers in places where humans don't go? In a forest, on a mountain. Do they still have colours?" *Children will say yes.* "If colour is from the soil, the same plant in different soil should give different coloured flowers. Has anyone seen that?" *Some may have heard of hydrangeas; rare.* "If colour is for insects, what would we look for, to test that idea?" *Insects landing on flowers, choosing some over others.*`,
            },
            {
              label: "The Trillium reveal.",
              body: `Show the green Trillium image on p.14. "Here is a flower that is green. It looks like the leaves around it. Which of our ideas does this flower fit? Which does it not fit?" The "colour for humans" idea breaks here, this flower is hidden, not displayed. The "colour for insects" idea has to do work, either Trillium has a different visitor, or it uses something other than colour to be found.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"What we have worked out is this: flower features are not random. Colour, smell, shape, they are answers to a question. The question is: who needs to find this flower?" Write that on the board. Read the p.15 info box. Ask: "Where does the textbook say what we just said?" Children find the line that matches.`,
            },
          ],
          classroom: {
            place: "From a Hyderabad classroom",
            story: `When Q2a came up, the answers ranged from "for bees" to "to make us happy" to "the soil decides." One child added: "Maybe green flowers do exist but we cannot see them because they look like the leaves." Another said, "if they look like leaves they are leaves." When the Trillium image went up, the class sat with it for a minute and then started arguing about which of the two ideas it fit better. The teacher wrote "Trillium" on the board between the two answers and let the discussion run another ten minutes.`,
          },
          writingSupport: "Frame: I think flowers are different colours because ___. Children fill in one reason. They do not have to be sure.",
          letsReviseQs: ["Q3b"],
          misconception: { label: "Flowers exist to look pretty", note: "Surfaces here, dissolves once children see pollen on their fingers in Section 3." },
        },
      ],
    },
    {
      id: "s2",
      number: 2,
      title: "Parts of a Flower",
      pages: "pp. 16–18",
      periods: "1–2 periods",
      icon: "dissection",
      concept: "A flower is made of four main parts (sepals, petals, stamens, pistil); each has a role in making seeds.",
      thinking: `The risk in a parts-of-a-flower lesson is that it becomes a vocabulary drill: petal, sepal, stamen, pistil, copy from the diagram, label four arrows. We want to avoid that. Children bring two or three flowers from home, dissect them, draw what they actually see, and only meet the labelled diagram on p.17 after they have done the looking.`,
      extension: `Press one flower from your dissection (or a fresh one from home) between two sheets of paper for five days. On day six, stick the dried flower into your notebook and label its parts in your own words first, then with the textbook terms. Bring the page back for the start of Section 3.`,
      activities: [
        {
          id: "a2-1",
          title: "The Plant Journal",
          page: "p. 16",
          phase: "Elaborate",
          time: "10 min/week × 4 weeks",
          builds: { attitude: [0, 1, 2], skills: [0, 2], knowledge: [] },
          markers: [
            { kind: "go", label: "PICK a plant" },
            { kind: "observe", label: "OBSERVE weekly" },
            { kind: "write", label: "WRITE predictions" },
          ],
          summary: "Children claim one plant in the school garden and observe it for ten minutes, once a week, for four weeks.",
          keyNote: "Setting this up as a back-of-the-notebook running task, not a single-period activity, is what makes it work.",
          fullGuidance: `Each child claims one plant on the day this is introduced and visits it for ten minutes, once a week, for the next four weeks. The prediction column is the most important: writing what they think will happen next week, before they go check, is the habit we are building. By the time the class reaches Section 4, some children's plants will have gone from bud to flower to fruit, a real, classroom-owned example of what we are working towards.`,
          childSays: [
            { said: "Child picks a plant and forgets to observe it the next week.", helps: "Pairing children up so each plant has two observers reduces this. If both forget, no scolding, send them out for ten minutes the next morning." },
            { said: "Child writes \"nothing changed\" every week.", helps: "\"Are there more flowers? Fewer? Are the leaves the same shade of green?\" usually opens it up." },
            { said: "Child's plant gets eaten by a goat or removed by the gardener.", helps: "Switch to a new plant and start week 1 again, with a note: \"Plant 1 was eaten by a goat in week 2.\" The story stays in the journal." },
          ],
          arriveAt: [
            {
              label: "Surface the predictions.",
              body: `On the day the journal is introduced, each child reads out their first prediction. Write a few on the board. "Aarav thinks his plant will have one new flower in a week. Meera thinks the bud on her plant will open. Saif thinks nothing will change."`,
            },
            {
              label: "Set the comparison frame.",
              body: `"In one week we are going to read these predictions back. Some of you will be right, some will be surprised. Both are useful. The point is the noticing, not whether you guessed correctly."`,
            },
            {
              label: "Arriving on the concept.",
              body: `"This journal is going to be our long evidence record. By the time we finish this chapter, your journals will have shown you something the textbook cannot, a real plant changing, on the school grounds, week by week. Take it seriously. Plants do not perform on cue."`,
            },
          ],
          classroom: {
            place: "From a Chennai classroom",
            story: `One child's chosen plant was a small chilli plant by the school gate. Her week-1 prediction said the bud would open into a flower. It did. Her week-2 prediction said another flower would appear. Two did. Her week-3 prediction said the flowers would stay. They fell. By week 4 there was a tiny green chilli where one of the flowers had been. She wrote in the margin: "I did not know fruit could come from a flower," and started a new prediction column for week 5.`,
          },
          writingSupport: "Frame: Today my plant looks ___. Last week it was ___. I think next week it will ___.",
          letsReviseQs: [],
          misconception: null,
        },
        {
          id: "a2-2",
          title: "Dissecting a Flower",
          page: "p. 17–18",
          phase: "Explore",
          time: "40 min",
          builds: { attitude: [1], skills: [0, 1], knowledge: [0] },
          markers: [
            { kind: "go", label: "BRING 2–3 flowers" },
            { kind: "draw", label: "DRAW whole" },
            { kind: "observe", label: "TAKE APART" },
            { kind: "write", label: "LABEL in own words" },
            { kind: "read", label: "READ p.17 diagram" },
          ],
          summary: "Children draw a flower, take it apart, label each part in their own words, then meet the textbook diagram.",
          keyNote: "The dissection has to come before the labelled diagram on p.17. Asking children to put a hand over the diagram while they draw keeps the order right.",
          fullGuidance: `Each pair gets two flowers and a sheet of paper. They draw one flower whole, then carefully take it apart, peeling back petals, separating stamens, finding the pistil, and lay the pieces out. They label what they think each piece is, in their own words: "soft pink things, six of them" or "long yellow threads with dust on the end". Only after every pair has finished drawing does the class look at the labelled diagram on p.17.`,
          childSays: [
            { said: "Pair refuses to take the flower apart, \"we don't want to break it\".", helps: "A real Grade 5 instinct. \"If we want to know what is inside, we have to look. The flower is here for this.\" Most pairs dissect once one pair starts." },
            { said: "Child finds something in the flower the textbook doesn't show.", helps: "This happens often (small insects, extra threads, dried bits). Welcoming all of it on to their drawing keeps the curiosity alive." },
            { said: "Child cannot identify the pistil because their flower has a complicated pistil.", helps: "\"The central thing in the middle, even if it has a strange shape\" is enough. Not all flowers look like the textbook diagram." },
          ],
          arriveAt: [
            {
              label: "Surface the children's words.",
              body: `Walk around. Pick three or four pairs whose own labels are good and ask them to read aloud. "Aarav called the central thing 'the tall thing in the middle'. Saif called it 'the bottle-shape'. Meera called it 'the cup with a stick'." Write the children's words on the board.`,
            },
            {
              label: "Match to the textbook names.",
              body: `Now open p.17. Read each part name aloud and ask: "Which of our words fits this part?" Sepal, petal, stamen, pistil. Map children's phrases to the textbook terms one by one. The formal names sit on top of words the class already owns.`,
            },
            {
              label: "Test the bougainvillea.",
              body: `Read the Did You Know box on p.18. "Some of what we think are petals are actually leaves. The bougainvillea has small white flowers hidden inside the bright purple parts." If a pair brought bougainvillea, they will recognise this immediately.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"A flower has four parts. Sepals protect, petals attract, stamens make pollen, the pistil receives pollen. Each part has a job. We do not yet know exactly what 'attract' and 'receive' mean, that is Section 3, but we know that a flower is not one thing. It is a small set of working parts."`,
            },
          ],
          classroom: {
            place: "From a Mumbai classroom",
            story: `One pair brought bougainvillea. After ten minutes they told the teacher their flower was broken, no stamen, no pistil. The teacher asked them to keep looking. A girl from another pair came over and pointed at the small white things tucked between the bracts. The pair argued for a while about whether those were dirt or buds. They cut one open with a fingernail and found a tiny stamen inside.`,
          },
          writingSupport: "A four-row table with the formal names (Sepal, Petal, Stamen, Pistil) pre-filled, and three columns (Colour, Smell, Texture).",
          letsReviseQs: [],
          misconception: { label: "The colourful 'petals' of bougainvillea/poinsettia are real petals", note: "The dissection itself is the counter-evidence, pairs who try to dissect bougainvillea cannot find stamen or pistil in the showy parts." },
        },
        {
          id: "a2-3",
          title: "Naming the Four Parts",
          page: "p. 18",
          phase: "Explain",
          time: "15 min",
          builds: { attitude: [1], skills: [1], knowledge: [0] },
          markers: [
            { kind: "read", label: "READ p.18 aloud" },
            { kind: "discuss", label: "MAP back to drawings" },
            { kind: "reveal", label: "DID YOU KNOW box" },
          ],
          summary: "Read the textbook explanation; map each term to the children's own dissected parts on the wall.",
          keyNote: "Reading aloud after the dissection, and pointing back to the children's own drawings on the wall, is what makes the formal vocabulary stick.",
          fullGuidance: `Read the p.18 explanation slowly, one sentence at a time. After each sentence, ask, "Who saw this in their flower?" Connect every term to a piece of evidence already in the room. Pause at the bougainvillea/poinsettia fact: this is where the hold-and-release on flower parts pays off. Children who dissected a bougainvillea and could not find a stamen now have an answer for why.`,
          childSays: [
            { said: "Child asks \"What is the ovary?\"", helps: "Grade-5 answer: it is the part inside the pistil that grows into the fruit after pollination. Not the same as the human meaning." },
            { said: "Child cannot remember which is the stamen.", helps: "Quick game: teacher says a function, class points to the part. \"Makes pollen!\", everyone points." },
            { said: "Child says \"but my flower had no smell, and the textbook says petals attract bees, why?\"", helps: "Not all flowers attract pollinators by smell; some use colour, some use shape. List which were strong-smelling and which were colourful, sometimes one feature does more work than the other." },
          ],
          arriveAt: [
            {
              label: "Read with mapping.",
              body: `"Sepals protect the bud before it opens." *Pause.* "Who saw the small green parts at the base of their flower? That was the sepal." Move to the next sentence. Each formal name gets matched to a piece of evidence in the room.`,
            },
            {
              label: "Stamen and pistil, the two that matter.",
              body: `"Stamens make pollen. The yellow dust some of you saw on your fingers, that was pollen." Then: "The pistil is the part that receives pollen. It is the bottle-shape, the tall thing in the middle." Use the children's own phrases for the pistil; the formal name now means something specific.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"The four parts of a flower are sepal, petal, stamen, pistil. Each one does a job. Two of them, stamen and pistil, are about making seeds. We will see how, in the next section."`,
            },
          ],
          classroom: {
            place: "From a Kolkata classroom",
            story: `After the bougainvillea fact was read out, the questions came in fast. One child asked, "If the bougainvillea petals are not real petals, are they lying?" Another said, "Then how do bees know which one is the real flower?" A third wondered if other plants do this. The teacher answered the first one and turned the other two into a homework prompt, bring back the name of one plant where the colourful part is not the petal.`,
          },
          writingSupport: "Fill-in: Sepals ___ the bud. Petals ___ pollinators. Stamens make ___. The ___ contains the ovary, which becomes the ___.",
          letsReviseQs: [],
          misconception: null,
        },
      ],
    },
    {
      id: "s3",
      number: 3,
      title: "Pollination",
      pages: "pp. 19–20",
      periods: "1–2 periods",
      icon: "bee",
      concept: "Pollen must travel from the stamen to the pistil for seeds to form; insects, birds, and wind do this work.",
      thinking: `The textbook on p.20 says pollen must reach the pistil for seeds to form, calls that transfer "pollination", and stops there. It does not say "fertilisation". This is deliberate. Pollination is the journey of the pollen; fertilisation is what happens chemically once the pollen arrives. Grade 5 only needs the journey.`,
      extension: `On the way home this week, watch any one flower for five minutes and write down everything that visits it. Bee, butterfly, fly, ant, bird, nothing. Note the time of day. Bring this single observation back. The class will compare across flowers and times to see which pollinators visit which flowers.`,
      activities: [
        {
          id: "a3-1",
          title: "Pictures A and B",
          page: "p. 19",
          phase: "Engage",
          time: "20 min",
          builds: { attitude: [0, 1], skills: [0, 4], knowledge: [] },
          markers: [
            { kind: "read", label: "READ p.19" },
            { kind: "observe", label: "COMPARE A vs B" },
            { kind: "discuss", label: "DISCUSS Q1–Q3" },
          ],
          summary: "Picture A: flower with insect. Picture B: same flower without one. What changes between them?",
          keyNote: "Letting children describe the difference between the two pictures in their own words, before any vocabulary, is the move.",
          fullGuidance: `Children will say things like "the bee is sitting on the flower in A but not in B", or "in A there is yellow dust on the bee". Writing these observations on the board, in the children's words, is the foundation. Q3 ("What happens when this insect visits other flowers?") is the move that turns observation into hypothesis. The release condition is when at least one child says something like "the bee will carry the yellow stuff to the next flower".`,
          childSays: [
            { said: "Child says \"the bee is taking nectar in picture A.\"", helps: "True. \"What is sticking to the bee while it takes nectar?\" usually moves them to pollen." },
            { said: "Child says \"the bee is dirty in picture A.\"", helps: "A nice observation. \"What is making it dirty? Where did the dirt come from?\"" },
            { said: "Child cannot see a difference between A and B.", helps: "Pointing specifically at the insect in A and the pollen on its body, then at B with no insect. Some classrooms benefit from circling in pencil." },
          ],
          arriveAt: [
            {
              label: "Surface what's different.",
              body: `"Tell me one thing that is different between Picture A and Picture B." Take five or six answers. Write them on the board verbatim: bee, yellow dust, sitting, flower closed, etc.`,
            },
            {
              label: "Reason about Q3.",
              body: `"What will happen when this bee leaves this flower and lands on the next one?" Take the predictions. Three things tend to come up: the bee carries the yellow stuff with it, the bee leaves some on the next flower, the bee picks up more. All three are correct. Write them on the board as predictions, not facts.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"What we have worked out is this: when an insect visits a flower, something happens to the yellow dust on the flower. It moves. Where it goes, and what it does next, is what we will read about in the next class."`,
            },
          ],
          classroom: {
            place: "From a Grade 5 classroom",
            story: `The difference list for A and B started with: "the bee is sitting on A", "yellow dust on A", "B looks sad." The teacher kept the "sad" line on the board. Later, one child used it: "B is sad because no insect came, so it cannot make seeds." Another disagreed, the wind would still come. They went to the window to see if any pollen was blowing in.`,
          },
          writingSupport: "Frame: In Picture A, I see ___. In Picture B, I see ___. The difference is ___.",
          letsReviseQs: ["Q3d"],
          misconception: null,
        },
        {
          id: "a3-2",
          title: "Naming Pollination",
          page: "p. 20",
          phase: "Explain",
          time: "20 min",
          builds: { attitude: [3], skills: [4], knowledge: [0, 1] },
          markers: [
            { kind: "read", label: "READ p.20 aloud" },
            { kind: "discuss", label: "MAP back to A/B" },
            { kind: "discuss", label: "CONCEPT CHECK Q1–Q2" },
          ],
          summary: "Pollen must reach the pistil; this transfer is pollination; insects, birds, and wind are pollinators.",
          keyNote: "Reading the textbook line and mapping it back to the class's earlier phrasing on the board is what makes the term arrive as confirmation, not announcement.",
          fullGuidance: `Read the p.20 paragraph aloud and stop at "This transfer of pollen from the stamen to the pistil is called pollination." Underline the word. Then turn back to the class's earlier phrasing on the board from Pictures A and B, "the bee carries the yellow stuff to the next flower", "the pollen goes to the centre". Ask: "Did anyone almost say this word a few minutes ago?" The Concept Check Q1, what if flowers didn't produce pollen?, is the question that tests whether children have understood the chain: no pollen, no transfer, no seeds, no new plants.`,
          childSays: [
            { said: "Child says \"pollination is when the bee pollinates the flower.\"", helps: "A circular answer. \"What is the bee actually doing? What does it carry?\" usually unsticks it." },
            { said: "Child says \"the flower pollinates itself.\"", helps: "Not wrong, some flowers do self-pollinate. \"How does the pollen move from stamen to pistil if no one comes to visit?\"" },
            { said: "Child confuses pollination with fertilisation.", helps: "\"We are talking about the journey of the pollen, not what happens after it arrives.\" Naming fertilisation is a Grade 7 move." },
          ],
          arriveAt: [
            {
              label: "Read and underline.",
              body: `Read p.20 aloud, slowly. Stop at: "This transfer of pollen from the stamen to the pistil is called pollination." Underline the word "pollination" on the board if it is written there, or write it now.`,
            },
            {
              label: "Map to the class's words.",
              body: `Turn back to what was on the board from Pictures A and B, "the pollen will go to the next flower", "the yellow dust will fall on the centre of the new flower". Ask: "Did anyone almost say the word 'pollination' before we read it? Whose line was closest?" Name the child. The word arrives as a label for what the class already worked out.`,
            },
            {
              label: "Build the chain.",
              body: `"Pollen moves from stamen to pistil. That is pollination. What happens next?" Take answers. Write the chain on the board: stamen → pistil → seeds form → new plant grows. Hold here. We are not saying anything about fertilisation.`,
            },
            {
              label: "Concept check Q1.",
              body: `"What if a flower made no pollen? What would happen?" The chain breaks. No pollen, no pollination, no seeds, no new plants. The flower would still bloom, but it could not reproduce. This Q tests whether the chain has become a chain.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"Pollination is the journey of pollen from one part of the flower to another, sometimes within the same flower, sometimes between flowers. Insects help. Wind helps. Birds and bats help. Without this journey, there are no seeds. With it, the flower can become a fruit. We will see that in the next section."`,
            },
          ],
          classroom: {
            place: "From a Grade 5 classroom",
            story: `When the class was filling in "who pollinates", the first answer was bees. Then butterflies. Then "us, when we shake a tree." One child said wind, and three others disagreed, "wind doesn't carry pollen, that's just dust." The next windy day, they put a sheet of dark paper on the windowsill and came back at lunch to look. There was yellow on it.`,
          },
          writingSupport: "Flow frame: Pollen is made in the ___. It must travel to the ___. This journey is called ___. Bees, butterflies, and ___ help.",
          letsReviseQs: ["Q3d", "Q11", "Q13", "Q14"],
          misconception: { label: "Pollination = fertilisation", note: "We deliberately stop at \"pollen reaches the pistil and changes begin\". Naming fertilisation is a Grade 7 move." },
        },
      ],
    },
    {
      id: "s4",
      number: 4,
      title: "Spreading the Seeds",
      pages: "pp. 20–22",
      periods: "1 period",
      icon: "seed",
      concept: "Seeds need to travel away from the parent plant; they do this through wind, water, animals, and explosion.",
      thinking: `This is a classification section, and Grade 5 children handle classification well. The activity gives five seeds and asks how each one moves away from the parent plant. Children look at the seeds, predict the dispersal mechanism from the seed's structure, and check their answers in the textbook line on p.22. The conceptual move is small but real: the shape of a seed tells you how it travels.`,
      extension: `Look around your colony, school route, or backyard for one fallen seed or seed-pod. Try to work out: how did this seed travel from its parent plant? What clue does the shape give you? Bring the seed (or a drawing) back with one sentence on what you think.`,
      activities: [
        {
          id: "a4-1",
          title: "Mango Under the Tree",
          page: "p. 20–21",
          phase: "Engage",
          time: "15 min",
          builds: { attitude: [0, 1], skills: [4], knowledge: [3] },
          markers: [
            { kind: "go", label: "GO under a tree if possible" },
            { kind: "read", label: "READ pp.20–21 dialogue" },
            { kind: "discuss", label: "DISCUSS Q1" },
          ],
          summary: "Why have all the fallen mangoes not turned into trees?",
          keyNote: "Sitting with Q1 for a few minutes, \"Why have all these fallen mangoes not turned into trees?\", sets up the whole section.",
          fullGuidance: `Most children will say the saplings need space. Some will say sunlight. A few will say water. All these answers are right, and they all point to the same idea, too many seedlings under one tree means no one gets enough of anything. Let the class get to "the seeds need to move away" before naming "seed dispersal".`,
          childSays: [
            { said: "Child says \"the mangoes are not real trees yet.\"", helps: "\"If we waited a year, would all the mangoes here have become trees? Why or why not?\"" },
            { said: "Child says \"people eat the mangoes.\"", helps: "A useful answer, this is one of the dispersal mechanisms. \"And what happens to the seed inside?\"" },
            { said: "Child says \"the seeds need water to become trees.\"", helps: "\"Is there enough water for one tree under another tree? Or is there competition?\"" },
          ],
          arriveAt: [
            {
              label: "Surface the answers.",
              body: `"Why have all these mangoes not turned into trees?" Take all answers. They cluster around: not enough space, not enough sun, not enough water, not enough soil, the goats eat them, the parent tree blocks the light.`,
            },
            {
              label: "Group into one idea.",
              body: `"All of these answers say the same thing in different words. Under the parent tree, the seeds cannot get what they need to grow into a tree." Write on the board: under the parent tree, there is competition.`,
            },
            {
              label: "Push to the function-first move.",
              body: `"If the parent tree could choose, where would it want its seeds to land?" Far away. "And how does a seed get far away from the parent? It cannot walk." Take the predictions. The class arrives at: something carries the seed.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"Seeds need to move away from the parent plant. We have a name for this, we will see it on the next page. But the reason is what we have just worked out: under the parent, there is no room. Away from the parent, there is."`,
            },
          ],
          classroom: {
            place: "From a Bengaluru classroom",
            story: `The answers to "will all the mangoes grow into trees" came as: "yes, in time", "no, the goats eat them", "only the strong ones", "all of them but they will fight each other." The teacher took the fighting line and asked what each tree would have wanted. About half said sunlight. One pair said the trees would want to be somewhere else entirely. The class spent the rest of the period listing ways a seed could get somewhere else.`,
          },
          writingSupport: "Frame: Not all the mango seeds become trees because ___. They need ___ and ___.",
          letsReviseQs: ["Q8"],
          misconception: null,
        },
        {
          id: "a4-2",
          title: "Five Seeds, Four Methods",
          page: "p. 21–22",
          phase: "Explore",
          time: "25 min",
          builds: { attitude: [1], skills: [3, 4], knowledge: [3] },
          markers: [
            { kind: "observe", label: "STUDY 5 seeds" },
            { kind: "discuss", label: "PREDICT method per seed" },
            { kind: "read", label: "READ p.22" },
            { kind: "reveal", label: "WATCH viola video" },
          ],
          summary: "Match five seeds (white daffodil, coconut, mango, greater burdock, wheat) to dispersal methods.",
          keyNote: "Letting children predict from the seed shape, before any naming, is what makes this activity land.",
          fullGuidance: `White daffodil seeds are tiny and light (wind). Coconut is large with a fibrous husk that floats (water). Mango is sweet inside a fleshy fruit (animals, they eat it and the seed travels). Greater burdock has hooks (animals, sticks to fur). Wheat is a small, light seed (wind). The hooks on burdock are exactly the same idea as Velcro, Velcro was invented after a Swiss engineer studied burdock seeds on his dog's fur. Worth telling.`,
          childSays: [
            { said: "Child says \"the coconut floats because it is heavy.\"", helps: "Mostly wrong on physics, right on conclusion. The fibrous husk traps air, which is what makes the coconut buoyant." },
            { said: "Child cannot work out greater burdock without help.", helps: "Showing them a hook-and-loop fastener (Velcro on a school shoe) and saying, \"This was invented by looking at this seed\" usually gets them to the answer." },
            { said: "Child says \"all seeds are blown by the wind.\"", helps: "\"Could a coconut be blown by the wind? Why not?\" lets them notice that size and weight matter." },
          ],
          arriveAt: [
            {
              label: "Read each seed's prediction.",
              body: `Go seed by seed. "What did your pair guess for the white daffodil? Why?" Take 2–3 predictions per seed before reading the textbook answer. The reasoning is what matters, not the right answer.`,
            },
            {
              label: "Match to the four methods.",
              body: `Read p.22. Wind, water, animal, explosion. As each is named, ask: "Which of our seeds did this?" The class fills in: wheat and daffodil for wind, coconut for water, mango and burdock for animals.`,
            },
            {
              label: "The viola surprise.",
              body: `Show the viola explosion video. Watch twice. After the second viewing: "What is the seed pod doing? Why does it burst?" The class will land on: the pod builds up tension as it dries, then snaps. Some plants throw their seeds.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"There are four ways seeds travel: wind, water, animal, explosion. Each plant has chosen the way that works for the kind of seed it makes. The shape of the seed tells you how it travels. A heavy seed cannot blow. A hooked seed cannot float. The seed and the journey go together."`,
            },
          ],
          classroom: {
            place: "From a Chennai classroom",
            story: `On the first viewing of the viola video, half the class missed the explosion, the video is fast. On the second, they all saw it. On the third, one child said it looked like a tiny gun, another said popcorn, a third said "no, popcorn is steam, this is more like a spring snapping." They argued for five minutes about whether the seed pod was using stored energy or stored heat. The teacher said they would come back to it when they did matter and energy in Grade 6.`,
          },
          writingSupport: "Two-column table on the board with the five seed pictures on the left and four method-words on the right; children draw arrows.",
          letsReviseQs: ["Q8"],
          misconception: { label: "All seeds travel by wind", note: "The coconut and the burdock are direct counter-examples. Size and shape matter." },
        },
      ],
    },
    {
      id: "s5",
      number: 5,
      title: "Growing Without Seeds",
      pages: "pp. 22–27",
      periods: "2–3 periods",
      icon: "experiment",
      concept: "Some plants make new plants from leaves, stems, roots, or bulbs, not seeds. This is vegetative reproduction.",
      thinking: `This is the section where the misconception "all plants come from seeds" meets a counter-example, and where "all seeds need soil to germinate" is also challenged in passing (Group 1 grows moong on damp cotton, no soil). The four-group experiment runs across multiple periods and produces real data. The class compares results, and the conceptual landing is in the children's own observation: there is more than one way for a plant to make a new plant.`,
      extension: `Take one cutting (mint, money plant, tulsi) and one seed (tomato, methi, mustard). Plant both at home in damp soil or wet cotton. Check daily for two weeks. Record which one becomes a plant first, and how each one looks at the end. The class will compare home-experiment results with the four-group setup we did in school.`,
      activities: [
        {
          id: "a5-1",
          title: "The Bryophyllum Leaf",
          page: "p. 22–23",
          phase: "Engage",
          time: "15 min",
          builds: { attitude: [0, 1], skills: [0], knowledge: [2, 4] },
          markers: [
            { kind: "go", label: "BRING a leaf if possible" },
            { kind: "read", label: "READ p.22–23" },
            { kind: "observe", label: "OBSERVE the plantlets" },
            { kind: "discuss", label: "DISCUSS what they are" },
          ],
          summary: "A leaf with tiny rose-like plantlets growing on its edge. How did they get there?",
          keyNote: "Letting children speculate freely about the rose-like structures, and resisting the urge to tell them quickly, is what makes this engage move work.",
          fullGuidance: `Most children will say the rose-like things look like flowers, leaves, or worms. Some will guess they are eggs. A few will say they look like tiny plants, the answer we are heading for. Hold the phrase "vegetative reproduction" until at least one child has said something close to "the leaf is making new plants". If you can bring an actual Bryophyllum (Pattharchatta / Air Plant) leaf to class, this section becomes much more vivid.`,
          childSays: [
            { said: "Child says \"those are insects laying eggs.\"", helps: "\"Look closely, do the rose-like things have legs? Eyes? Are they moving?\"" },
            { said: "Child says \"those are baby leaves.\"", helps: "Very close. \"Are they part of the original leaf, or are they separate?\"" },
            { said: "Child says \"the plant is growing from the leaf.\"", helps: "\"Yes, some plants do this. We will see four ways plants can do this in the experiment we are about to start.\"" },
          ],
          arriveAt: [
            {
              label: "Surface the guesses.",
              body: `"What are these tiny rose-like things along the edge of the leaf?" Take five or six guesses. Eggs, baby insects, flowers, small leaves, decorations. Write them on the board.`,
            },
            {
              label: "Test each guess.",
              body: `"If they are eggs, would they have roots already? Some of them do. If they are flowers, flowers grow on stems, not on leaves. So what could they be?" The class lands on: small plants growing from the leaf.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"This leaf is making new plants. Not from a seed. From itself. Some plants can do this. Over the next week, we are going to set up an experiment with four different plants and watch what happens. By the end, we will know which plants can do this and which cannot."`,
            },
          ],
          classroom: {
            place: "From a Pune classroom",
            story: `The teacher brought a Bryophyllum leaf from her balcony. The leaf went around. The first observations were: "those are baby flowers", "those are insects' eggs", "the leaf has a disease." One child noticed that the tiny things had what looked like roots already. Another argued they couldn't be plants because plants grow from soil. The class voted to put the leaf on a damp tissue and check it each morning. By Friday two of the plantlets had fallen off the leaf and were sitting on the tissue with their roots in the damp.`,
          },
          writingSupport: "Frame: I think the rose-like things on the leaf are ___ because ___.",
          letsReviseQs: ["Q3e"],
          misconception: null,
        },
        {
          id: "a5-2",
          title: "Four-Group Experiment",
          page: "p. 24–26",
          phase: "Explore",
          time: "5 days × 5 min check-in",
          builds: { attitude: [1, 2, 3], skills: [2, 3], knowledge: [2, 4] },
          markers: [
            { kind: "go", label: "SET UP day 1" },
            { kind: "observe", label: "OBSERVE 5 min daily" },
            { kind: "write", label: "WRITE in table" },
            { kind: "discuss", label: "COMPARE day 5" },
          ],
          summary: "Group 1: moong on damp cotton. Group 2: potato eyes in soil. Group 3: mint stem in water. Group 4: onion bulb in water.",
          keyNote: "Running this for a full week, with a five-minute check-in each day, is what makes this activity carry the conceptual weight of Section 5.",
          fullGuidance: `Each group sets up their experiment on day 1. Every day for the next 5–7 days, they spend five minutes observing and recording. By day 3 or 4, all four groups will see something growing. At day 5, bring all four groups together. Each group reports what they saw. Hold the formal terms until after this comparison. Once children have noticed that all four set-ups produced new plants, even though only one started from a seed, the terms can be released, and they will stick.`,
          childSays: [
            { said: "Group 1 (moong on cotton) does not sprout because the cotton dried out.", helps: "Worth taking seriously. \"What did your seeds need that they did not get?\" Water. We are not denying that seeds need water; we are showing that seeds do not need soil." },
            { said: "Group 4 (onion) sees no change for 4 days.", helps: "Onion is the slowest. \"Some things take longer. Keep watching\" is honest. Often by day 6 or 7 the roots appear." },
            { said: "Group 3 (mint) shows roots in water within 2–3 days.", helps: "The fastest of the four. \"Why do you think mint roots faster than onion?\", mint is a soft, growing stem; onion is a storage organ that takes time." },
          ],
          arriveAt: [
            {
              label: "Group reports.",
              body: `On day 5, each group presents in turn: what we set up, what we predicted, what happened. Two minutes per group. The class listens. Write each group's headline finding on the board.`,
            },
            {
              label: "The comparison question.",
              body: `When all four groups have reported, ask: "How many of you started with a seed?" Only Group 1 raises hands. "How many of you have a new plant?" All four raise hands. Pause. Let the class notice.`,
            },
            {
              label: "Push for the explanation.",
              body: `"Group 2 started with a potato eye. Group 3 with a piece of mint stem. Group 4 with an onion bulb. None of these are seeds. But all of them produced new plants. What does that tell us?" The class arrives at: plants do not always need seeds to make new plants.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"Some plants can grow from parts other than seeds. From leaves, like the Bryophyllum we saw last week. From stems, like our mint. From eyes, like our potato. From bulbs, like our onion. We will see what this is called in the next class, but the evidence for it is in this room, on these four trays."`,
            },
          ],
          classroom: {
            place: "From a Mumbai classroom",
            story: `Group 1's moong sprouted on day 2 and the children declared their experiment finished. Group 4's onion did nothing for four days; one child kept asking if their onion was dead. On day 6 the onion roots came in, thin white strands at the bottom of the bulb, and the same child said, "I was wrong, it was just slow." On day 8 every group had a visible new plant. When the class compared notes on day 9, more than one child said something close to: "but only one of us used a seed." They started a new column on the board: what we used to start.`,
          },
          writingSupport: "Pre-printed table on the wall, one column per group, one row per day, children fill in their observation in two or three words.",
          letsReviseQs: ["Q3e", "Q10"],
          misconception: { label: "All seeds need soil to germinate · All plants come from seeds", note: "Group 1 grows moong on cotton (no soil). Groups 2–4 produce new plants from no seed at all. The experiment is the counter-evidence." },
        },
        {
          id: "a5-3",
          title: "Vegetative vs Sexual Reproduction",
          page: "p. 27",
          phase: "Explain",
          time: "20 min",
          builds: { attitude: [3], skills: [3], knowledge: [2, 4] },
          markers: [
            { kind: "read", label: "READ p.27" },
            { kind: "discuss", label: "MAP to the four set-ups" },
            { kind: "discuss", label: "CONCEPT CHECK Q1–Q2" },
            { kind: "reveal", label: "GINGER & STRAWBERRY" },
          ],
          summary: "Read the explanation; map terms back to the four classroom set-ups; meet runners and rhizomes.",
          keyNote: "Reading the textbook line and pointing back to the four classroom set-ups is the move that lands the formal vocabulary.",
          fullGuidance: `The grounding here is the four set-ups in the room: Group 2, 3, and 4 = vegetative; Group 1 = sexual. The runners-and-rhizomes detail is more vocabulary, and worth landing only with examples: strawberry runners, ginger rhizomes. If you can bring a piece of fresh ginger to class and pull off the small finger-sprouts, the rhizome idea lands without much explanation. Concept Check Q2: a gardener wants to grow more rose plants quickly, the right answer is stem cuttings, because they are faster and the new plants are identical to the parent.`,
          childSays: [
            { said: "Child says \"vegetative reproduction is when plants reproduce vegetables.\"", helps: "A real Grade 5 confusion. \"It is from the same Latin root, both 'vegetative' and 'vegetable' mean 'growing thing'. But here it means making a new plant from a part of the parent.\"" },
            { said: "Child cannot remember runners vs rhizomes.", helps: "Runners run on top of the ground; rhizomes go underground. The names are honest." },
            { said: "Child asks \"Is sexual reproduction the same as in animals?\"", helps: "It is the same idea (two parents contributing) but very different mechanics. Welcome the question; do not push it further." },
          ],
          arriveAt: [
            {
              label: "Read and map.",
              body: `Read the p.27 paragraph aloud. Stop after "vegetative reproduction." Ask: "Which of our four groups was vegetative? Which was sexual?" Children point: 2, 3, 4 vegetative. Group 1 sexual. The terms now have evidence behind them.`,
            },
            {
              label: "Runners and rhizomes.",
              body: `"Strawberry plants have runners, long stems that grow on top of the ground and put down new plants. Ginger has rhizomes, stems that grow under the ground. Both are stems that make new plants. The names tell you where they grow." Pass the ginger around. Children see the small finger-sprouts.`,
            },
            {
              label: "Concept check Q2.",
              body: `"A gardener wants 200 rose plants quickly. Should she use seeds or stem cuttings? Why?" Stem cuttings. Faster. The new plants will be identical to the parent rose. Children make the case using the four-group evidence.`,
            },
            {
              label: "Arriving on the concept.",
              body: `"There are two main ways plants make new plants. From seeds, which we call sexual reproduction. And from parts of the parent, leaves, stems, roots, bulbs, which we call vegetative reproduction. Each way has its uses. Farmers and gardeners choose between them depending on what they need."`,
            },
          ],
          classroom: {
            place: "From a Grade 5 classroom",
            story: `On Concept Check Q2 (the gardener wanting more rose plants), most of the class said cuttings. The reasons varied. Two children said "because it's faster". One said "because then all the roses will be the same colour". A child whose family had a small nursery said her grandfather always used cuttings because seeds gave him "uneven plants". The class spent ten minutes on whether uneven was a problem, and ended up listing three crops where uneven was good (mango varieties, hybrid rice, hand-pollinated chillies they had read about) and three where uneven was bad (commercial roses, apple orchards, the rubber plantations one child had visited).`,
          },
          writingSupport: "Summary frame: Plants can grow from ___ (seeds), or from ___ (parts of the parent plant). The second way is called ___.",
          letsReviseQs: ["Q10", "Q16"],
          misconception: null,
        },
      ],
    },
  ],
  misconceptions: [
    { id: "m1", text: "All seeds need soil to germinate", section: "s5", page: "p. 24", probe: "Group 1 grew moong on damp cotton, with no soil at all. Was the cotton soil? What did the moong actually need?", surface: "Section 5, four-group experiment, Group 1." },
    { id: "m2", text: "Flowers exist to look pretty", section: "s1", page: "p. 14, p. 18", probe: "If flowers were only for looking pretty, why would a small white flower in the bougainvillea be the real flower while the big purple \"petals\" are not? What is the flower actually doing?", surface: "Section 1 (Q3) and Section 2 dissection." },
    { id: "m3", text: "Pollination = fertilisation", section: "s3", page: "p. 20", probe: "What does pollen do when it reaches the pistil? (Stop at \"the seed begins to form\", do not push past.)", surface: "Section 3. Naming fertilisation is a Grade 7 move, not Grade 5." },
    { id: "m4", text: "All plants come from seeds", section: "s5", page: "pp. 22–26", probe: "Of our four experiment groups, how many started from a seed? How many produced a new plant? What does that tell you?", surface: "Section 5, Bryophyllum leaf and four-group experiment." },
    { id: "m5", text: "The colourful 'petals' of bougainvillea or poinsettia are real petals", section: "s2", page: "p. 18", probe: "Where did you find the stamen and pistil in your bougainvillea? If you couldn't find them in the purple parts, where were they?", surface: "Section 2, Did You Know box on p.18." },
    { id: "m6", text: "All seeds travel by wind", section: "s4", page: "p. 21", probe: "Could a coconut be blown by the wind? Could a burdock seed just fly? What does the shape of the seed tell you?", surface: "Section 4, seed-dispersal matching." },
    { id: "m7", text: "The brinjal will be the colour of its flower (Simba's claim)", section: "s2", page: "p. 17", probe: "What colour is the flower of a tomato plant? What colour is the tomato? Does that match Simba's rule?", surface: "Section 2, Concept Check Q1." },
  ],
  letsRevise: [
    { q: "Q3b", tests: "True/False: All flowers are colourful.", good: "False, with a counter-example, Trillium, Corpse Flower, or a small wild flower from the garden walk.", partial: "False but no reason. The Trillium has not shifted the prior belief." },
    { q: "Q3d", tests: "Pollination requires pollinators like bees or wind.", good: "True, and the child names a wind-pollinated plant (wheat, grass) in addition to bees.", partial: "True, but only bees named. Bees-only persists even though the answer is technically right." },
    { q: "Q3e", tests: "All seeds need soil to germinate.", good: "False, with a reason: seeds need water, air, and warmth more than soil. Group 1 moong-on-cotton is the counter-example.", partial: "True, or False without a reason. Worth a one-minute revisit of the moong experiment." },
    { q: "Q8", tests: "Why dispersal exists, not just how it happens.", good: "Names competition for space, water, light, or nutrients. References the mango-under-the-tree puzzle.", partial: "Repeats the four methods without saying why they matter." },
    { q: "Q10", tests: "Comparison and trade-offs: seeds vs vegetative.", good: "A balanced comparison: seeds take longer but produce variety; vegetative is faster and predictable but identical to the parent.", partial: "One-sided answer without naming the trade-off." },
    { q: "Q11", tests: "Application: insect-eating plants.", good: "Notices the loop: insect-eating plants attract insects to eat them, but they also need insects to pollinate. Holds the contradiction.", partial: "Skips the contradiction and just says \"bees pollinate them\"." },
    { q: "Q13", tests: "Reasoning on artificial pollination.", good: "Connects artificial pollination to the failure of natural pollination, names brushes/gentle machines, notes some flowers are too small or too many for hand-pollination.", partial: "Names tools but cannot say why a farmer would do this." },
    { q: "Q14", tests: "Diagnostic: many flowers, few apples.", good: "Names pollination failure as the most likely cause: not enough bees, bad weather, missing pollination partner. Suggests beehives or hand-pollination.", partial: "Names \"more water\" or \"more fertiliser\", the flower-fruit-pollination link has not been made." },
    { q: "Q16", tests: "Decision-making: which method should the apple farmer use?", good: "Vegetative (grafting), with reasoning: faster, same variety every time, plannable production.", partial: "Either method named, without the consistency argument." },
  ],
};
