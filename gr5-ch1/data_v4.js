// Chapter 1: How Plants Multiply | Grade 5 Anubhooti Science
// Schema v3.0 (2026-05-12): voice swept to suggestive, G5 reading level for teacher-facing prose.
// Same structure as v2; only the teacher-facing fields reworked (preamble, thinking, preconditions,
// directive, fullGuidance, holdRelease.move/releaseCondition, extension, evaluationCues,
// differentiation, misconception.note/probe). Child voice, anecdotes, outcomes, titles preserved.

window.CHAPTER = {
  meta: {
    title: "How Plants Multiply",
    chapter: "Chapter 1",
    grade: "Grade 5",
    series: "Anubhooti Science",
    pages: "pp. 11-31",
    periods: "9 to 10 periods of 40 min",
  },
  bigIdea: `Plants reproduce in more than one way. Every feature of a flower, fruit, and seed exists to make that reproduction possible. This chapter lets children arrive at this understanding through direct observation, reasoning, and experiment. They begin by noticing the diversity of flower features and working out why those features exist. They trace the journey from flower to fruit to seed. They observe pollination through the evidence of pollen and insect behaviour. They classify seeds by dispersal mechanism and understand why seeds need to move. And they discover that plants can reproduce without seeds at all, through leaves, stems, roots, and bulbs.`,
  outcomes: {
    Attitude: [
      "Recognises the diverse features of flowers and understands that these features serve a function for the plant.",
      "Appreciates that plants reproduce in more than one way and that different structures serve reproductive roles.",
      "Shows curiosity about the connection between flower, fruit, seed, and new plant.",
      "Develops awareness of the importance of pollinators and the consequences of their absence.",
      "Understands that seed dispersal and vegetative reproduction help plants grow in new places.",
    ],
    Skills: [
      "Observes and records features of flowers systematically using an observation table.",
      "Dissects a flower and identifies its parts: petal, sepal, stamen, pistil.",
      "Observes pollen under a microscope or with dark paper and connects it to pollination.",
      "Sets up and maintains a multi-day experiment to observe plant growth from different plant parts.",
      "Makes predictions, records observations, and revises predictions based on evidence in the Plant Journal.",
      "Classifies seeds by their likely dispersal mechanism based on physical features.",
    ],
    Knowledge: [
      "Explains that flower features (colour, shape, smell) attract pollinators and serve a reproductive function.",
      "Describes the sequence: flower develops into fruit, fruit contains seeds, seeds grow into new plants.",
      "Defines pollination as the transfer of pollen from stamen to pistil.",
      "Names and describes four mechanisms of seed dispersal: wind, water, animal, explosion.",
      "Distinguishes between sexual reproduction (from seeds) and vegetative reproduction (from plant parts).",
      "Gives examples of plants that reproduce through runners, rhizomes, leaves, stems, and bulbs.",
    ],
  },
  phases: {
    Engage:    { color: "#E8A87C", label: "Engage",    blurb: "Surface what children already believe. Build a question that pulls them in. Surface Ambiguity arrives near the end of Engage, opening the gap that Explore can fill." },
    Explore:   { color: "#7FB069", label: "Explore",   blurb: "Hands-on, minds-on time. It often helps to step back here, and let the board hold student thinking in tension rather than tidy it up." },
    Emerge:    { color: "#4FB39A", label: "Emerge",    blurb: "The moment between Explore and Explain. Children start to say the concept in their own words before the book names it. The class sentence goes on the board here." },
    Explain:   { color: "#5B8FB9", label: "Explain",   blurb: "The concept gets built from what children have said and done. Student words first, then book words. The class sentence comes before the info box." },
    Elaborate: { color: "#B07BAC", label: "Elaborate", blurb: "Children stretch the concept into a fresh setting. You will see this as dedicated rows in the main table and in the Extension column." },
    Evaluate:  { color: "#A98F5C", label: "Evaluate",  blurb: "Evaluate is not a separate step. It runs through all phases. Children's responses inside each activity tell you whether the concept has really landed, not just been heard. Concept Checks and selected Let's Revise questions are the formal anchor points." },
  },
  evaluateNote: `Evaluate runs through all phases, not as a separate step. Children's responses inside each activity tell you whether the concept has really landed, not just been heard. Concept Checks and selected Let's Revise questions are the formal anchor points.`,
  holdAndRecord: `Two small moves run through the chapter. Hold: stepping back, not naming the concept yet. Record: using the board to keep student language and competing ideas alive, rather than tidying them into a summary.`,

  sections: [
    {
      id: "s1",
      number: 1,
      title: "Flower Features and Function",
      pages: "pp. 11-15",
      periods: "2-3 periods of 40 min",
      concept: "Flower features are functional, not decorative.",
      preamble: `Children often arrive with a narrow picture of a flower: big, bright, sweet-smelling, familiar. This section opens that picture up through three linked activities. The dialogue plants three questions that stay live until p.14. The impossible-flower drawing and the photo grid surface what children already believe. The garden walk builds a base of real observations. The Ask a Botanist task asks children to reason about flower features before anything is told to them. The Trillium, Corpse Flower, and Monkey Face Orchid break the prior belief through real examples. The info box on p.15 names what children have already worked out.`,
      thinking: `Children can really arrive at the idea that flower features serve a function, as long as the activities run the way they are set up. The impossible-flower task is not a creative exercise. It brings out what children quietly know about real flowers. The garden walk is not a nature trip. It is structured data collection. It builds the evidence base for the botanist discussion. Each piece is sequenced so the info box on p.15 lands as something children recognise from their own work, not as new information being handed to them.`,
      preconditions: [
        "The three dialogue questions are best kept open until the Trillium image. Answering any of them before p.14 takes away the payoff.",
        "The impossible-flower drawing tends to work better in silence. Talking before drawing narrows what children come up with.",
        "The garden walk needs setup the day before. Without a planned route and tagged plants, observations scatter. The debrief is then hard to land.",
        "The Ask a Botanist debrief works best before the Trillium image. Children share their Q2a answers first. The image then answers a question that is already alive in the room.",
      ],
      activities: [
        {
          id: "a1-1",
          title: "Dialogue and impossible flower",
          page: "pp. 11-12",
          phases: ["Engage"],
          time: "20 min",
          builds: { attitude: [0, 2], skills: [], knowledge: [] },
          markers: [
            { kind: "read", label: "READ pp.11-12" },
            { kind: "draw", label: "DRAW (Q2)" },
            { kind: "discuss", label: "DISCUSS Q3, Q4" },
          ],
          summary: "Children read Nobin and Nayka's dialogue, draw an impossible flower (Q2), compare with real flowers (Q3), explore the photo grid (Q4).",
          directive: "It helps to surface the prior belief before the drawing, and to leave the section on an open question rather than an answer.",
          priorBelief: "All flowers are colourful, large, and fragrant.",
          holdRelease: {
            move: "Surface Ambiguity",
            releaseCondition: "The three dialogue questions (Why no green flowers? Three-petal flowers? Why green stems?) gain more from staying open until the Trillium image on p.14.",
          },
          fullGuidance: `Before Q2, you might ask children to write the first three words they think of when they see the word flower. They keep these private for now. After the drawing, you can return to those words and ask: does your impossible flower have any of these features?

The prior belief worth surfacing: all flowers are colourful, large, and fragrant. Writing this on the board as a class claim works well. Something like, "let us see if that holds up" keeps it alive without judging it.

The three dialogue questions are best left open until the Trillium image. When children ask them directly, the board is a good place to point to: that is exactly what we are going to find out. This is the productive tension that makes Explore needed.

By the end of Engage, the board can hold the class claim and the three open questions side by side. They make the gap that the garden walk and botanist discussion will fill.`,
          childSays: [
            { said: "I have never seen a green flower.", helps: "Do not confirm or correct. Write: Can green flowers exist? Leave it on the board." },
            { said: "Q2: Their drawing looks almost like a real flower.", helps: "Ask: How do you know this flower could not exist? Write their reasoning on the board without evaluating it." },
            { said: "Q4: No one knows the flower in the photograph.", helps: "Ask: Have you ever smelled a flower like this? Children often know jasmine by scent before name." },
          ],
          classroom: {
            place: "From a Grade 5 classroom in Pune",
            story: `Children who drew near-real impossible flowers revealed the most interesting thinking. When asked why their flower was impossible, one said: because I made it black. When asked how she knew black flowers did not exist, she could not answer. That question stayed with her until the Trillium appeared.`,
          },
          extension: "Pick any flower from the Q4 grid that no one in class recognised. Bring back one fact about it.",
          writingScaffold: {
            frame: "I think flowers are not _____ because _____.",
            wordBank: "green, fragrant, colourful, attract, pollinator",
          },
          differentiation: {
            goDeeper: "Pick the flower in the photo grid that surprised you most. Write two things you noticed about it that most real flowers do not have.",
            needsStart: "Say your observation aloud to a partner first. Then draw the flower and label the one feature that surprised you.",
          },
          evaluationCues: [
            "Listen for whether children name features they have actually seen, or fall back on words like 'pretty'.",
            "Watch for children who copy a real flower rather than invent one. Their working idea of 'flower' may be narrower than the task allows.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
        {
          id: "a1-2",
          title: "Garden walk",
          page: "p. 13",
          phases: ["Explore"],
          time: "30 min",
          builds: { attitude: [0, 2], skills: [0], knowledge: [] },
          markers: [
            { kind: "go", label: "WALK garden" },
            { kind: "observe", label: "OBSERVE in pairs" },
            { kind: "write", label: "WRITE table" },
            { kind: "discuss", label: "DEBRIEF" },
          ],
          summary: "Children fill the observation table for 6-8 plants. Class debrief on the two reasoning questions.",
          directive: "It often helps to step back during the walk. Children's own filling of the table is what powers the debrief.",
          priorBelief: null,
          holdRelease: {
            move: "Hold",
            releaseCondition: "The walk gains from you not interpreting what children see. A small check: after you speak, does the child still have to decide what they are seeing?",
          },
          fullGuidance: `Stepping back during the garden walk usually pays off. Pointing out what children should notice can flatten the activity. Letting them fill the table without your steer keeps the noticing alive.

When a child rushes through in under 10 minutes, a small constraint can help. Spending at least three minutes with one plant, looking from above, from the side, from below, slows them in a useful way.

When a child misses something worth noticing, a redirect that does not interpret works well. Something like "look at where the flower joins the stem" leaves the seeing to the child. Saying "notice how the sepals wrap around the base" takes the work away. A handy test: after you speak, does the child still have to decide what they are seeing?

The board is useful during the debrief: two columns, Things we agree on and Things we disagree on. Each observation goes where the class assigns it. The disagreement column carries into the next row.

A bit of prep the day before goes a long way: walking the route yourself, tagging 6 to 8 plants. It helps if at least one is fragrant, one is a cluster, one is easy to miss.`,
          childSays: [
            { said: "Smell column: child writes nice or good.", helps: "Nice tell me how you felt. Can you compare it to a food, a place, or something at home?" },
            { said: "Two children disagree on petal count.", helps: "Do not resolve it. Ask: What would help you decide? Some flowers have fused petals that make this genuinely ambiguous." },
            { said: "Child finds a flower on a weed not on the prepared list.", helps: "Let them add a row. Name it in the debrief: this child found a flower none of us expected." },
          ],
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child noticed that flowers on the same marigold plant had different petal counts depending on where they were on the plant. She raised it in the debrief: Is it the same kind of flower if the petals are different? Two periods later she connected this observation to flower parts herself.`,
          },
          extension: "At home, pour water into three differently shaped containers. Draw the shape of water in each. What does this tell you? (Links to the water chapter and carries the observation habit across chapters.)",
          writingScaffold: {
            frame: "I think the _____ flower was easy to notice because _____.",
            wordBank: "colour, size, smell, shape, cluster, bright, contrast",
          },
          differentiation: {
            goDeeper: "You noticed one flower that was easy to spot. Now think about the opposite: what would a flower that is as hard as possible to find look like?",
            needsStart: "Before writing, draw the flower you are describing. Label the two features you noticed. Then use those labels in your sentence.",
          },
          evaluationCues: [
            "Watch the smell column. 'Nice' or 'good' across every entry usually means the child was not really smelling.",
            "Listen during the debrief for the words children use when they disagree. That is where the next row's discussion begins.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
        {
          id: "a1-3",
          title: "Ask a Botanist",
          page: "pp. 14-15",
          phases: ["Explore", "Emerge", "Explain", "Evaluate"],
          time: "30 min",
          builds: { attitude: [0, 2], skills: [], knowledge: [0] },
          markers: [
            { kind: "write", label: "WRITE individually" },
            { kind: "discuss", label: "SHARE Q2a" },
            { kind: "reveal", label: "TRILLIUM image" },
            { kind: "read", label: "INFO BOX p.15" },
          ],
          summary: "Children answer the three botanist questions individually, share Q2a, see the Trillium image, read the info box.",
          directive: "Children reason first. The Trillium image then opens a gap. The class builds the concept together from there.",
          priorBelief: null,
          holdRelease: {
            move: "Surface Ambiguity",
            releaseCondition: "A 15-second silence after showing the Trillium image gives the contradiction time to land. Speaking first usually closes the gap too quickly.",
          },
          fullGuidance: `Explore phase: children answer the three botanist questions on their own first. Holding off on discussion at this stage keeps the thinking individual.

After pairs share Q2a, you can list answers on the board without judging any of them. Then show the Trillium image. A 15-second silence gives the contradiction time to land. This is the surface-ambiguity moment: a green flower that breaks the prior belief. The Corpse Flower and Monkey Face Orchid extend the same challenge.

Moving into Explain: the board holds the competing Q2a answers and the Trillium image. Asking the class to revise their Q2a answer works well here. The revised class sentence goes up before the book opens.

The function-first logic tends to emerge through Q2c: stems do not need to attract anything. If children do not reach it, a small nudge helps: who is the flower's colour for? Then: who is the stem's colour for?

The board is useful for parking extra threads (white flowers, three-petal flowers) where everyone can see them. Saying these are worth coming back to lets you take Q2a all the way first.`,
          childSays: [
            { said: "Q2a: Flower colour is for beauty.", helps: "Steelman it: That is interesting. Ask: Beauty to whom? A bee? A person from five hundred years ago who had never seen a florist?" },
            { said: "Class sees the Trillium image. No response.", helps: "Stay silent for 15 seconds. Let Nobin's line land: I can hardly distinguish it from the leaves. If still no connection: What is the problem with this flower if you are a pollinator?" },
            { said: "Q2c: Stems do not need to be colourful. They are not the important part.", helps: "Important for what? Make them complete the sentence. If they say for reproduction: You have found something this chapter will explore in detail." },
          ],
          classroom: {
            place: "From a school in Hyderabad",
            story: `A child answered Q2c during individual writing time: Maybe the fruit changes colour to tell animals it is ready to eat, but the stem never needs to say anything to anyone. The teacher only saw this because she walked the room during writing. She called on the child deliberately in the debrief.`,
          },
          extension: "Find one flower at home or in your neighbourhood. Which feature of it do you think is most important for the plant? Why?",
          writingScaffold: {
            frame: "I think flowers are not green because _____. This matters for the plant because _____.",
            wordBank: "attract, pollinator, blend, visible, function, signal",
          },
          differentiation: {
            goDeeper: "Design a flower that would attract moths, which only fly at night. What colour, smell, and shape? Give your reasoning.",
            needsStart: "Draw the Trillium next to a hibiscus. Label what is different. Use those labels in your written answer.",
          },
          evaluationCues: [
            "Q2a answers reveal who children think flower colour is for. If 'humans' dominates, the function-first move has not yet happened.",
            "After the Trillium reveal, listen for a child who says something like 'colour is for whoever needs to find the flower'. That is the Emerge moment.",
          ],
          misconception: {
            label: "Flower colour is for human enjoyment",
            note: "This often comes up in Q2a. Children tend to default to beauty for humans. The Trillium image acts as a counter-example: a flower that hides rather than displays.",
            probe: "Who do you think the flower's colour is for?",
          },
          letsReviseQs: ["Q3b"],
        },
        {
          id: "a1-4",
          title: "Closing: Record and Emerge",
          page: "p. 15",
          phases: ["Emerge", "Explain", "Evaluate"],
          time: "10 min",
          builds: { attitude: [0], skills: [], knowledge: [0] },
          markers: [
            { kind: "write", label: "CLASS SENTENCE" },
            { kind: "read", label: "INFO BOX" },
          ],
          summary: "Write the class consolidated sentence on the board before reading the info box. Read info box p.15 together.",
          directive: "The concept is built from the board. The class sentence comes first; then the info box opens.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `The board works best as a place to build the concept from student language, not to summarise. The disagreement column from the garden-walk debrief is the starting material.

At the end of Period 3, writing the class sentence before opening the book keeps the order right. Asking children to find where the book says the same idea makes the info box confirm what they have already said, rather than introducing new information.

This is the Explain move. The concept emerges from what children have built, then the book gives it a name.`,
          childSays: [
            { said: "Info box is read before children have written their consolidated sentence.", helps: "Stop. Ask children to write one sentence first. Then read the box and compare." },
          ],
          classroom: null,
          extension: null,
          writingScaffold: null,
          differentiation: null,
          evaluationCues: [
            "The class sentence is a good read on whether the concept has landed in student language. 'Flowers are different because plants need to attract different visitors' shows the move has happened. 'Flowers are different colours' does not.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
        {
          id: "a1-5",
          title: "Elaborate: return to Q6",
          page: "p. 13",
          phases: ["Elaborate"],
          time: "15 min",
          builds: { attitude: [0, 2], skills: [], knowledge: [0] },
          markers: [
            { kind: "write", label: "REVISIT Q6" },
            { kind: "discuss", label: "COMPARE" },
          ],
          summary: "Children now answer Q6 (why do flowers have different shapes, colours, scents?) using the function-first logic they have built.",
          directive: "Returning to Q6 from p.12 lets children apply the function-first logic they have built. They could not answer it meaningfully before the botanist discussion.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Q6 was asked right at the start, before children had any way to answer it. Now they do. This is the Elaborate moment: the same question, but they can answer it with real reasoning.

Children can answer Q6 individually in writing first. Then sharing two or three answers with the class works well. A useful comparison: how is this answer different from what you would have said on Day 1?

This is also a good place to link forward to seed dispersal (coming in Section 4). The same function-first logic applies to seed structure. Flower features attract pollinators. Seed features enable dispersal.`,
          childSays: [
            { said: "Flowers have different colours to look beautiful.", helps: "Ask: Beautiful to whom? A bee sees UV. A human sees red. Who is the flower communicating with?" },
            { said: "Different shapes help different insects get in.", helps: "Exactly right. Ask: Can you think of a flower shape that would only fit one kind of insect? This is co-evolution. Name it if it comes up naturally." },
          ],
          classroom: null,
          extension: "Find one flower you know well. Which pollinator do you think visits it most? What feature of the flower makes you think that?",
          writingScaffold: {
            frame: "I think this flower has _____ because it needs to attract _____. Without this feature, the flower would not be able to _____ because _____.",
            wordBank: "attract, pollinator, function, reproduce, visible",
          },
          differentiation: {
            goDeeper: "Find out about one flower that is pollinated by bats, birds, or flies instead of bees. What features does it have that attract that pollinator?",
            needsStart: "Draw the flower first. Label the feature that links to its pollinator. Then write your sentence using that label.",
          },
          evaluationCues: [
            "Comparing answers to the Day 1 first-three-words exercise is useful here. The shift from 'pretty' or 'colourful' to feature-plus-function reasoning is the evidence the section has worked.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
      ],
      conceptCheck: [
        {
          q: "Q1: Name three ways in which flowers can be different from each other.",
          tests: "Whether children have internalised flower diversity from the garden walk and botanist discussion.",
          good: "Names features they actually observed: colour, number of petals, smell, cluster vs single, petal shape. Gives a specific flower as an example for each.",
          partial: "Lists features without examples, or only names colour. The garden walk observation table is not being drawn on.",
        },
        {
          q: "Q2: Why are green and brown flowers uncommon in nature?",
          tests: "Directly tests the Section 1 misconception: flower colour is for beauty or for humans.",
          good: "Green flowers blend into foliage and brown flowers blend into soil. A pollinator cannot find a flower that looks like its background. Over time, visible-colour flowers reproduced more.",
          partial: "Because they are not pretty, or because no one has seen them. The function-first logic has not landed.",
        },
      ],
      extension: null,
    },
    {
      id: "s2",
      number: 2,
      title: "Flower to Fruit",
      pages: "pp. 16-17",
      periods: "1 period of 40 min",
      concept: "A flower develops into a fruit; fruit does not form independently of flowers.",
      preamble: `Rizu's tomato farm sequence opens the flower-to-fruit change as a puzzle before anyone explains it. Q1 asks children to check whether the image sequence is right. Q2 asks them to draw and label the transition. The Plant Journal begins here as a long observation task that will feed the cross-group experiment comparison in Section 5.`,
      thinking: `A fair number of children think fruit forms before or without a flower. They have seen ripe fruit in kitchens and shops but rarely watched it grow on a plant. The tomato sequence sorts this out, but only if children look carefully before being told what it shows. The drawing task pushes children to build the transition, rather than simply agree with a given picture. The Plant Journal is not a recording exercise. It is a prediction-and-revision structure that builds science habits across the term.`,
      preconditions: [
        "The Q1 vote works best before any discussion. Both sides go on the board.",
        "The Q2 drawing needs to show what happens to petals and where fruit begins to form. A child who draws fruit appearing from the roots has a spatial misconception the dissection in Section 3 will address.",
        "Plant Journal predictions are most useful when specific enough to test. 'The plant will grow' is not. 'I expect the buds will open up' is.",
      ],
      activities: [
        {
          id: "a2-1",
          title: "Rizu's tomato farm",
          page: "p. 16",
          phases: ["Engage"],
          time: "20 min",
          builds: { attitude: [2], skills: [4], knowledge: [1] },
          markers: [
            { kind: "read", label: "READ p.16" },
            { kind: "discuss", label: "VOTE Q1" },
            { kind: "draw", label: "DRAW Q2" },
            { kind: "write", label: "JOURNAL setup" },
          ],
          summary: "Q1: is the sequence correct? Q2: draw the flower-to-fruit transition. Plant Journal setup.",
          directive: "Surfacing the prior belief about fruit and flower first works well. Student answers go on the board before the image comes back into view.",
          priorBelief: "Fruit forms before or independently of the flower.",
          holdRelease: {
            move: "Surface Ambiguity",
            releaseCondition: "Holding the Q1 vote (is the sequence correct?) before any discussion keeps the gap open. Both sides go on the board before returning to the image.",
          },
          fullGuidance: `The prior belief worth surfacing: fruit forms before or without a flower. Children have seen ripe fruit in kitchens but rarely watched it grow on a plant.

The Q1 vote works best before any discussion. Both sides on the board, then back to the image: what in the picture tells you which side is right?

The Q2 drawing needs to show what happens to the petals and where the fruit begins to form. A child who draws fruit appearing from the roots has a spatial misconception. The dissection in Section 3 will pick this up.`,
          childSays: [
            { said: "Q1 vote: most think the sequence is wrong.", helps: "Ask: Which stage should come first? Get them to reorder verbally. The image corrects this if children look at where petals fall and the base swells." },
            { said: "Q2: Fruit drawn coming from roots or soil.", helps: "Ask: Where on the plant did Rizu see the fruit? Note this child for the dissection in Section 3." },
            { said: "Plant Journal prediction: the plant will grow.", helps: "Too vague. Ask: What part will grow? What will look different? Model the book example: I expect the buds will open up." },
          ],
          classroom: {
            place: "From a Grade 5 class in Chennai",
            story: `A child tracking a chilli plant wrote: I do not see any flowers, so the chillies appeared by themselves. When shared anonymously, another child said: But we said flowers become fruit. So where did the flowers go? The first child went back and found two fading flowers she had missed.`,
          },
          extension: "Set up the Plant Journal plant today. Record Week 1 observation and prediction while standing in front of the actual plant.",
          writingScaffold: {
            frame: "I can see that _____ changes because _____. I think this happens because _____.",
            wordBank: "petals, fall, swell, base, fruit, form, stage",
          },
          differentiation: {
            goDeeper: "The tomato has a yellow flower and a red fruit. Can you think of two more examples where the flower colour and fruit colour are completely different?",
            needsStart: "Before writing Q2, draw the tomato stages and circle the stage where the fruit first appears. Use that circle in your written answer.",
          },
          evaluationCues: [
            "Watch the Q2 drawings. Where does the child place the fruit on the plant? Roots or soil signals a spatial misconception to revisit in Section 3.",
            "Listen to Plant Journal predictions for specificity. Vague predictions like 'it will grow' mean the revision step next week will not have anything to check against.",
          ],
          misconception: {
            label: "Fruit forms before or without a flower",
            note: "This shows up in the Q1 vote and the Q2 drawing. Children have seen ripe fruit in kitchens but rarely watched it grow on a plant.",
            probe: "Where on the plant did Rizu see the fruit?",
          },
          letsReviseQs: ["Q3c"],
        },
        {
          id: "a2-2",
          title: "Plant Journal setup",
          page: "p. 16",
          phases: ["Explore"],
          time: "15 min",
          builds: { attitude: [2], skills: [3, 4], knowledge: [1] },
          markers: [
            { kind: "write", label: "CLASS CHART" },
            { kind: "observe", label: "WEEK 1 prediction" },
            { kind: "go", label: "DAILY check-in" },
          ],
          summary: "Class chart setup. Week 1 prediction recorded. Check-back routine established.",
          directive: "The Plant Journal works best as a shared investigation. The board can hold all predictions.",
          priorBelief: null,
          holdRelease: {
            move: "Record",
            releaseCondition: "When children check predictions next week, asking whether the prediction was right and, if not, what they observed instead, is what makes the journal scientifically meaningful.",
          },
          fullGuidance: `The Plant Journal runs across the whole chapter. A prediction recorded today needs to be checked next week. A loose setup now leaves the journal unable to do its job in Section 5.

When children check predictions: was your prediction right? If not, what did you observe instead? This revision step is what makes the journal scientifically meaningful.

A five-minute daily check-in for the rest of the chapter helps a lot. The cross-group comparison in Section 5 depends on records that are kept up.`,
          childSays: [
            { said: "Child tracks a plant already showing fruit, no visible flowers.", helps: "Do not redirect. Ask: Where do you think the flowers were? Check back on this plant together after two weeks." },
          ],
          classroom: null,
          extension: "At home, observe one plant that produces food (tomato, chilli, brinjal, curry leaf). Draw what you see and record it in your journal.",
          writingScaffold: null,
          differentiation: null,
          evaluationCues: [
            "Check the Week 1 predictions on the board. Are they specific enough to be tested next week, or are they all variants of 'it will grow'?",
            "Watch for children who pick a plant already in fruit. Their journal will need a flower-search prompt rather than a growth prediction.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
      ],
      conceptCheck: [
        {
          q: "Q1: Do you think the stages are shown in the correct sequence? (Rizu's tomato picture)",
          tests: "Whether the flower-to-fruit misconception has been resolved. Fruit does not form before or without a flower.",
          good: "Yes, and child explains: the flower comes first, then petals fall, then the base swells into a small green fruit, then it ripens. The child can point to where the fruit begins to form.",
          partial: "Yes but no explanation, or child says the sequence is wrong. The tomato image has not resolved the spatial model of fruit formation.",
        },
        {
          q: "Simba says: the flowers of a brinjal plant are purple, so the brinjals will also be purple. Agree or disagree?",
          tests: "The fruit colour equals flower colour misconception directly.",
          good: "Disagree. Fruit colour is independent of flower colour. The tomato: yellow flower, red fruit. The brinjal flower is purple but the fruit colour depends on the variety.",
          partial: "Disagree but cannot explain why. Or agrees. The tomato example from Section 2 has not been connected to this case.",
        },
      ],
      extension: null,
    },
    {
      id: "s3",
      number: 3,
      title: "Pollination",
      pages: "pp. 17-20",
      periods: "1 period of 40 min",
      concept: "Pollination: transfer of pollen from stamen to pistil, enabling seed formation.",
      preamble: `Three things happen in sequence here. Children identify flower parts through dissection, they observe pollen, and they connect pollen movement to seed formation through the Picture A/B bee photographs. The info box naming pollination comes last, earned after children have described the transfer in their own words.`,
      thinking: `The dissection is not a labelling exercise. It is a direct meeting with the parts of a flower that children have been reasoning about in the abstract since Section 1. The pollen observation links the abstract idea to something they can actually see. Picture A/B asks children to infer from what they observe, not from what they are told. The order is: observe, then infer, then name. Reversing it removes the most important step.`,
      preconditions: [
        "Flowers prepared the day before. Hibiscus (all parts large and visible) and marigold (composite, produces a useful surprise) are most productive.",
        "The Simba concept check vote works best before any discussion. A split vote is ideal.",
        "It helps to hold the word pollination back. Wait until at least one child describes pollen moving from one flower to the centre of another. That keeps the discovery alive.",
      ],
      activities: [
        {
          id: "a3-1",
          title: "Simba concept check and flower dissection",
          page: "pp. 17-18",
          phases: ["Engage", "Evaluate"],
          time: "20 min",
          builds: { attitude: [0], skills: [1, 2], knowledge: [] },
          markers: [
            { kind: "discuss", label: "VOTE Simba" },
            { kind: "observe", label: "DISSECT flower" },
            { kind: "write", label: "OBSERVATION table" },
          ],
          summary: "Simba concept check (p.17). Parts of flower diagram. Let's Explore: flower dissection and observation table (pp.17-18).",
          directive: "Simba's claim is a good entry point. Existing evidence from this chapter can be surfaced before the vote.",
          priorBelief: "Flower colour equals fruit colour.",
          holdRelease: null,
          fullGuidance: `The tomato gives a ready counter-example: yellow flower, red fruit. Children who made a Plant Journal entry for a chilli plant have a second one.

After examples surface, returning to the vote works well: does anyone want to change their answer?

Prep the day before: hibiscus (all parts large and visible), marigold (composite, produces a useful surprise), dhatura if available. Closed or wilted flowers are less useful. Dark paper helps for pollen observation.

During dissection, having children draw each part as they find it slows them down in a productive way.`,
          childSays: [
            { said: "Simba vote: most agree flower colour matches fruit colour.", helps: "Ask: Can someone give an example from this chapter that might test Simba's idea? The tomato is right there." },
            { said: "Dissection: child pulls the flower apart too quickly.", helps: "Reframe: you are looking for the smallest part. What is the tiniest thing you can find?" },
            { said: "The pollen looks like dust. I cannot see anything.", helps: "Confirm: yes, a very fine powder. Ask: If it is light and tiny, where could it go? Dark paper and morning sunlight gives enough detail without a microscope." },
          ],
          classroom: {
            place: "From a school in Ahmedabad",
            story: `The flower dissection reliably produces one surprising moment per class. A group dissecting a marigold discovered it was made of hundreds of tiny florets. One child held up a single floret: This is the actual flower. The marigold is a city of flowers. This connects exactly to the bougainvillea Did You Know on p.18.`,
          },
          extension: "At home, gently shake a flower over dark paper. What falls out? Draw what you see.",
          writingScaffold: {
            frame: "In Picture A, the bee is _____. I can see _____ on its body. I think the difference between the two pictures is _____.",
            wordBank: "pollen, stamen, pistil, carry, transfer, sticky",
          },
          differentiation: {
            goDeeper: "You have described what the bee does. Now explain what happens after the pollen reaches the pistil.",
            needsStart: "Before writing, draw Pictures A and B side by side. Label the bee and the flower centre in each. Use those labels in your sentence.",
          },
          evaluationCues: [
            "Watch the Simba vote. A split vote means the tomato example from Section 2 has landed for some but not all.",
            "Listen during dissection for children naming the tiniest part. That is the pollen-noticing moment.",
          ],
          misconception: {
            label: "Flower colour equals fruit colour",
            note: "This comes up in Simba's claim on p.17. The tomato (yellow flower, red fruit) is the counter-example children should reach for.",
            probe: "What colour was the tomato flower?",
          },
          letsReviseQs: [],
        },
        {
          id: "a3-2",
          title: "Let's Observe Closely: pollen and Picture A/B",
          page: "pp. 18-19",
          phases: ["Explore", "Emerge", "Explain", "Evaluate"],
          time: "15 min",
          builds: { attitude: [3], skills: [2], knowledge: [2] },
          markers: [
            { kind: "observe", label: "OBSERVE pollen" },
            { kind: "discuss", label: "PICTURE A/B" },
            { kind: "write", label: "Q3 inference" },
          ],
          summary: "Let's Observe Closely: pollen (p.18-19). Picture A and B discussion (p.19). Q3: what happens when the insect visits another flower?",
          directive: "You might hold off naming pollination here. The release moment is Q3, when at least one child describes pollen transfer themselves.",
          priorBelief: null,
          holdRelease: {
            move: "Hold",
            releaseCondition: "Wait for at least one child to say something like 'the pollen on the bee will land on the centre of the next flower'. That is the moment to name pollination. Naming it then is what locks it in.",
          },
          fullGuidance: `It often helps to hold off on naming pollination here. The surprise that drives the next move drops away if the word arrives too early.

After Picture A and B, children will be close to describing pollination. Still useful to hold the name back. The release moment is Q3 on p.20: at least one child says something like 'the pollen on the bee will land on the centre of the next flower'.

When that happens, naming it right away works well: you have just described something scientists call pollination. Vocabulary that arrives after understanding becomes a label. That is the order that sticks.

The board is useful here: writing the class description of what the bee does before the word pollination appears keeps student language in front.`,
          childSays: [
            { said: "Picture A/B: The bee is eating the flower.", helps: "Ask: Look at the bee's body carefully. What do you see on it? Once pollen visible: Where did that come from? Where might it go next?" },
            { said: "Child correctly describes pollen transfer before Q3.", helps: "Name it immediately: You have just described something scientists call pollination. Then read the info box." },
          ],
          classroom: null,
          extension: null,
          writingScaffold: null,
          differentiation: {
            goDeeper: "The Corpse Flower smells like rotting meat. Which pollinators do you think visit it? What does this tell you about the function-first logic for smell?",
            needsStart: "Before writing Q2 on p.19, draw the two pictures. Label the bee and the flower centre in each. Then fill in: In Picture A the bee has _____ on its body. In Picture B the bee is near _____.",
          },
          evaluationCues: [
            "Listen for the moment a child describes pollen moving from one flower to another. That is the cue for naming pollination.",
            "Watch for children still describing the bee as eating rather than carrying. The pollen-as-cargo move has not yet happened.",
          ],
          misconception: {
            label: "Pollination is done intentionally by bees",
            note: "This comes up in the Picture A/B discussion on p.19. Children often describe the bee as deliberately moving pollen. The pollen is a by-product of nectar foraging.",
            probe: "Does the bee know it is carrying pollen?",
          },
          letsReviseQs: ["Q2e", "Q14"],
        },
        {
          id: "a3-3",
          title: "Pollination info box and naming",
          page: "p. 20",
          phases: ["Explain"],
          time: "10 min",
          builds: { attitude: [0], skills: [], knowledge: [2] },
          markers: [
            { kind: "write", label: "CLASS SENTENCE" },
            { kind: "read", label: "INFO BOX p.20" },
          ],
          summary: "Pollination info box (p.20). Concept Check p.20.",
          directive: "Building from what children said works well here. The class sentence comes first; the info box opens afterwards.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `The class description of pollen transfer goes on the board in student language. Asking the class to agree on one sentence before you write it keeps it theirs.

Then read the info box together. A useful question: where in the box do you see the idea we just wrote? The word pollination is now a label for something children already understand.

A nice link forward: the info box says pollen must reach the pistil. The pistil was just found in the dissection. Where exactly was it? Drawing the connection on the board lands the link.`,
          childSays: [
            { said: "Q: If flowers did not produce pollen, what would happen?", helps: "No pollen, no transfer, no fertilisation, no seeds, no fruit. Ask: And then what? Push the chain all the way to: no new plant." },
            { said: "Q: How does the sticky part of a flower help it?", helps: "Ask: What would happen if it was not sticky? Pollen would bounce off. The stickiness is a structural adaptation for reproduction." },
          ],
          classroom: null,
          extension: null,
          writingScaffold: null,
          differentiation: null,
          evaluationCues: [
            "The class sentence should already carry the idea of transfer from stamen to pistil. If it does not, the Hold was probably released too early.",
            "Listen for children linking pistil-from-dissection to pistil-in-info-box. That link is the Explain landing.",
          ],
          misconception: {
            label: "Pollination only involves bees",
            note: "This surfaces around the info box on p.20. Children default to bees as the only pollinator. Wind, other insects, bats, and birds also pollinate.",
            probe: "What do you think pollinates the Corpse Flower?",
          },
          letsReviseQs: ["Q3d"],
        },
        {
          id: "a3-4",
          title: "Elaborate: Bougainvillea Did You Know",
          page: "p. 18",
          phases: ["Elaborate"],
          time: "10 min",
          builds: { attitude: [0, 3], skills: [], knowledge: [2] },
          markers: [
            { kind: "observe", label: "SHOW bougainvillea" },
            { kind: "discuss", label: "CLASSIFY" },
            { kind: "write", label: "REASON" },
          ],
          summary: "Bougainvillea Did You Know (p.18). Apply the function-first logic to a case where the attractive structure is not actually a petal.",
          directive: "A genuinely tricky case to stretch the pollination concept. Children use what they know to reason about something they have not been told.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Show the bougainvillea image from p.18. A good prompt: if petals attract pollinators, what are the bright purple parts doing? Thirty seconds of individual thinking before any talk helps the question land.

The answer: the purple bracts are modified leaves, not petals. The real flowers are the tiny white structures in the centre. The bracts pull pollinators into the area; the true flowers do the reproductive work.

A nice follow-up: does this change how you would use the word petal? It is a genuine classification question and two to three minutes of discussion are usually well spent.

A handy link back: even the bracts serve a function. Every visible feature of a plant that attracts something does so for a reproductive reason.`,
          childSays: [
            { said: "The purple parts are petals. They look like petals.", helps: "Ask: How would you test whether something is a petal? What does a petal do? Then: does this purple part do that thing?" },
            { said: "So bougainvillea does not have real flowers?", helps: "It does. The tiny white structures in the centre are the true flowers. Ask: Which part do you think the pollen comes from?" },
          ],
          classroom: {
            place: "From a school in Ahmedabad",
            story: `A child examining the bougainvillea said: So the plant is tricking the bee? The teacher asked the class: Is it a trick if the bee gets nectar? Is deception the right word? The discussion ran for eight minutes.`,
          },
          extension: "Find a bougainvillea. Look closely at the bright purple parts and the tiny white structures in the centre. Which is the actual flower? Draw both and label them.",
          writingScaffold: {
            frame: "I used to think bougainvillea petals were _____. Now I think _____. I changed my mind because _____.",
            wordBank: "bract, petal, modified leaf, attract, pollinator, function",
          },
          differentiation: {
            goDeeper: "Can you think of another plant where the attractive part is not the actual flower? Research one example.",
            needsStart: "Before writing, draw the bougainvillea. Label the bracts and the true flower. Use those labels in your written answer.",
          },
          evaluationCues: [
            "Listen for children using 'function' or 'attract' when arguing about whether the bract counts as a petal. That is the function-first logic transferring.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
      ],
      conceptCheck: [
        {
          q: "Q1: If the flowers did not produce pollen, what effect would that have on the flower?",
          tests: "Whether children understand pollination as a chain: no pollen, no transfer, no fertilisation, no seed, no fruit, no reproduction.",
          good: "No pollen means no pollination. No pollination means no seeds form. No seeds means no fruit and no new plants. The child traces the full chain.",
          partial: "The flower would not grow, or the bee would not visit. The chain stops too early. The child has not connected pollen to reproduction.",
        },
        {
          q: "Q2: How does the sticky part of a flower help it?",
          tests: "Whether children understand the stigma's function as a structural adaptation for reproduction.",
          good: "The sticky part traps pollen that lands on it. Without stickiness, pollen would bounce off or blow away before fertilisation could begin.",
          partial: "It catches insects. The child has confused the stigma's stickiness with the trapping function of insect-eating plants.",
        },
      ],
      extension: null,
    },
    {
      id: "s4",
      number: 4,
      title: "Seed Dispersal",
      pages: "pp. 21-22",
      periods: "1 period of 40 min",
      concept: "Seed structure reflects dispersal mechanism; seeds move so offspring can establish away from the parent.",
      preamble: `Nobin and Nayka notice a tree whose fruits have fallen but have not grown into new trees. This opens the seed dispersal section. Children classify seeds by dispersal mechanism, reasoning from physical features, and then think about why dispersal matters at all. The function-first logic from Section 1 applies directly: seed structure serves a purpose, just as flower features do.`,
      thinking: `The function-first logic from Section 1 applies straight here. Children who saw that flower features serve a purpose are better placed to see that seed structure does too. The classification task is a reasoning task, not a memory task. Children should infer the dispersal mechanism from the seed's physical features, not recall it from a lesson. The boundary cases (coconut, burdock seeds) are useful precisely because they are not obvious.`,
      preconditions: [
        "The opening question (why have fruits not grown into trees?) gains from staying open for at least two minutes before any answers.",
        "For the Q3 classification task, children need to reason from physical features first. A useful prompt: what feature of this seed makes you think it travels by wind?",
      ],
      activities: [
        {
          id: "a4-1",
          title: "Nobin and Nayka: why have fruits fallen but not grown into trees?",
          page: "p. 21",
          phases: ["Engage"],
          time: "20 min",
          builds: { attitude: [2, 4], skills: [5], knowledge: [3] },
          markers: [
            { kind: "read", label: "READ p.20" },
            { kind: "discuss", label: "OPEN QUESTION" },
            { kind: "classify", label: "Q3 CLASSIFY" },
          ],
          summary: "Children consider why fruits fall but do not all grow into trees, then classify seeds by dispersal mechanism (Q3, p.21) by reasoning from physical features.",
          directive: "Surface the prior belief about why seeds fall but do not all grow. Dandelion features then activate the reasoning pattern for the classification task.",
          priorBelief: "Seeds that fall from a tree should grow into new trees right there; seed structure is unrelated to how the seed moves.",
          holdRelease: {
            move: "Hold",
            releaseCondition: "It helps to leave the opening question open for at least two minutes before any answers. That gives reasoning time to start. For Q3, a mechanism name without a named feature is worth pushing back on.",
          },
          fullGuidance: `The function-first logic from Section 1 applies straight here. Children who saw that flower features serve a purpose are better placed to see that seed features do too.

For each seed in Q3, a useful prompt: what feature of this seed makes you think it travels by this mechanism? The feature has to be named. A mechanism name without reasoning is worth pushing back on.

The opening question (why have fruits not grown into trees?) gains from staying open for at least two minutes before any answers. Nobin and Nayka both suggest partial answers in the dialogue. Letting children engage with those first keeps the thinking active.`,
          childSays: [
            { said: "Q3: Child says coconut travels by wind.", helps: "Ask: What features of a coconut would help it travel by wind? A coconut is large and heavy. Compare it to the dandelion." },
            { said: "Q3: Child cannot identify how burdock seeds travel.", helps: "Ask: Look at the surface. What do you notice? Have you ever had something stick to your clothes after walking through long grass?" },
          ],
          classroom: {
            place: "From a Grade 5 class in Pune",
            story: `A child examining burdock seeds said: This seed is using Velcro. It invented Velcro before humans did. This is historically accurate: Velcro was invented after the engineer George de Mestral observed burdock seeds on his dog. Sharing this takes thirty seconds and validates the observation powerfully.`,
          },
          extension: "Find one seed anywhere near your home. Draw it and label its features. Based on those features, how do you think it travels?",
          writingScaffold: {
            frame: "I think this seed travels by _____ because it has _____. This feature helps the seed because _____.",
            wordBank: "light, hook, float, wing, carry, wind, water, animal",
          },
          differentiation: {
            goDeeper: "A burdock seed hitches a ride on fur or clothing. Is this wind, water, animal, or explosion dispersal? What makes this case tricky to classify?",
            needsStart: "Draw the seed you are describing. Label the one feature that tells you how it travels. Use that label in your written answer.",
          },
          evaluationCues: [
            "Listen for whether children name a physical feature of the seed (wing, hook, husk, lightness), or jump to a mechanism without evidence.",
            "Watch for: the coconut and burdock boundary cases tell you whether feature reasoning is really in use, or whether children are pattern-matching to familiar examples.",
          ],
          misconception: {
            label: "Seed structure is unrelated to how the seed moves",
            note: "This shows up in Q3 on p.21. Children may name a dispersal mechanism without linking it to any physical feature of the seed. The probe pulls them back to the seed itself.",
            probe: "What feature of this seed makes you think it travels by wind?",
          },
          letsReviseQs: ["Q8"],
        },
        {
          id: "a4-2",
          title: "Seed dispersal info box and Q4",
          page: "pp. 21-22",
          phases: ["Explain", "Elaborate", "Evaluate"],
          time: "20 min",
          builds: { attitude: [2, 4], skills: [5], knowledge: [3] },
          markers: [
            { kind: "write", label: "CLASS SENTENCE" },
            { kind: "read", label: "INFO BOX p.22" },
            { kind: "discuss", label: "Q4 EXTEND" },
          ],
          summary: "Class sentence on why seeds need to move, then info box. Q4 (p.21): children generate other seeds that could move away from their plants.",
          directive: "Class sentence before info box (Explain). Then stretch to seeds children come up with themselves (Elaborate).",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Explain: the concept to emerge is that seeds need to move so they do not compete with the parent for light, water, and nutrients. Writing the class sentence first, then reading the info box, keeps the order right.

Elaborate: after the info box, Q4 on p.21 is a good place to land. Can you think of other seeds that could move away from their plants? Children now apply the dispersal reasoning to cases they generate. This is the Elaborate move.

A handy link back to Section 1: the same function-first logic applies. Flower features attract pollinators. Seed features enable dispersal. Both serve reproduction.`,
          childSays: [
            { said: "Q: Why do plants need to disperse seeds?", helps: "Seeds move so they can grow is circular. Ask: What would happen if all seeds fell right below the parent plant? Push toward competition for resources." },
            { said: "Q4: Children name only seeds they have already seen in class.", helps: "Ask: Have you ever had a seed or fruit stuck to your clothes? Or seen something floating in a drain? Push beyond the examples already discussed." },
          ],
          classroom: null,
          extension: "Find one seed anywhere near your home. Draw it. Label its features. Based on those features, how do you think it travels?",
          writingScaffold: {
            frame: "I think this seed travels by _____ because it has _____. The function of this feature is to _____ so that _____.",
            wordBank: "light, hook, float, wing, carry, wind, water, animal, function, disperse",
          },
          differentiation: {
            goDeeper: "Seeds and flowers both have features that serve a function for the plant. Can you find one more example of a plant feature that serves a specific function?",
            needsStart: "Draw the seed first. Label the one feature that tells you how it travels. Use that label in your sentence.",
          },
          evaluationCues: [
            "Listen for whether children give 'so they can grow' (circular) or reach competition for light, water, nutrients.",
            "Watch Q4 answers: do children come up with genuinely new examples, or only repeat seeds already discussed?",
          ],
          misconception: null,
          letsReviseQs: ["Q8"],
        },
      ],
      conceptCheck: [
        {
          q: "Q1: Coconuts travel long distances across the ocean before reaching new shores. What type of seed dispersal is this?",
          tests: "Whether children can apply the reasoning from the classification task to a new case, and whether they understand water dispersal as a mechanism.",
          good: "Water dispersal. The coconut's fibrous, buoyant husk allows it to float for long distances. The child connects the seed's physical feature to the mechanism.",
          partial: "Animal dispersal because animals might carry it, or wind because it travels far. The child is reasoning from distance rather than from the seed's features.",
        },
        {
          q: "Q2: If you find a seed with wing-like structures, how do you think it travels?",
          tests: "Whether children can reason from a seed feature to a dispersal mechanism without being shown the seed.",
          good: "Wind dispersal. Wing-like structures increase surface area and reduce weight, allowing the seed to be carried by air currents. The child names the feature and explains how it enables the mechanism.",
          partial: "It flies, or it travels by wind without explaining why the wing shape enables this. Feature reasoning is not yet secure.",
        },
      ],
      extension: null,
    },
    {
      id: "s5",
      number: 5,
      title: "Vegetative Reproduction",
      pages: "pp. 22-27",
      periods: "3-4 periods of 40 min",
      concept: "Plants can reproduce without seeds; different plant parts serve reproductive roles in different species.",
      preamble: `Nobin and Nayka notice rose-like structures on Bryophyllum leaves. This is the way in to the idea that plants can reproduce without seeds. Four groups run parallel experiments over several days. The cross-group comparison is the conceptual event. The vegetative reproduction info box names what children have observed. Group 1 (seeds) acts as the reference case. Groups 2, 3, and 4 show that the same outcome can come from very different plant parts.`,
      thinking: `Children often think new plants only come from seeds, because seeds are the only reproductive structure they have ever deliberately grown. The Bryophyllum observation is set up to break this prior belief before the experiments begin. The comparison event is not about which group grew fastest. It is about what this tells us about the different ways plants reproduce. The cross-group discussion is where vegetative reproduction emerges as a category in its own right.`,
      preconditions: [
        "The Bryophyllum leaf observation works best before the experiments. Children sit with the question before being given the vocabulary.",
        "All four experiments need careful setup on Day 1. Five-minute daily check-ins are part of the design; children need records for the comparison event.",
        "The cross-group comparison discussion is the heart of this section. It is worth not rushing or treating as a review.",
      ],
      activities: [
        {
          id: "a5-1",
          title: "Bryophyllum leaf observation and experiment setup",
          page: "pp. 22-24",
          phases: ["Engage"],
          time: "40 min",
          builds: { attitude: [1], skills: [3], knowledge: [4, 5] },
          markers: [
            { kind: "observe", label: "OBSERVE Bryophyllum" },
            { kind: "discuss", label: "Q1-Q4" },
            { kind: "go", label: "SET UP 4 groups" },
            { kind: "write", label: "DAY 1 record" },
          ],
          summary: "Bryophyllum leaf observation (pp.22-23). Q1-Q4. Setup of four-group experiments (p.24).",
          directive: "Surface the seeds-only prior belief. The Bryophyllum image then opens the productive question.",
          priorBelief: "New plants only come from seeds.",
          holdRelease: {
            move: "Surface Ambiguity",
            releaseCondition: "Letting children sit with the Bryophyllum question before giving them the vocabulary works well. The plantlets on the leaf edge are the counter-example that breaks the seeds-only belief.",
          },
          fullGuidance: `The prior belief worth surfacing: new plants only come from seeds. The Bryophyllum is the concrete counter-example that opens the productive gap this section will fill.

Q4 (have you seen a new plant growing from any other part?) brings this out: a potato sprouting in the kitchen, a money plant cutting in a vase. These are vegetative reproduction. Children have seen it without knowing what to call it.

Setting up all four experiments on Day 1 carefully matters. Group 1: moong seeds. Group 2: potato with eyes. Group 3: mint stem cutting. Group 4: onion bulb. Each group reads instructions, gathers materials, sets up, and records Day 1 observation and prediction.`,
          childSays: [
            { said: "Bryophyllum: child thinks the plantlets are insects.", helps: "Ask: Look at the shape carefully. What do they have that an insect would not have? The plantlets have tiny leaves." },
            { said: "Day 1: Group 3 mint cutting placed too deep in water.", helps: "The cut end should be submerged but leaves must remain above water. Show the setup image on p.24 and ask them to compare." },
          ],
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child doing the onion experiment noticed it had grown both roots and green shoots. She asked: Which part is the new plant, the roots or the shoot? The class discussion that followed produced a distinction between structures that support the plant and structures that become a new independent plant. This is not in the book explicitly but emerged from the experiment.`,
          },
          extension: "Check your group's experiment daily. Record one observation in your table before anything else in the morning.",
          writingScaffold: {
            frame: "The _____ can grow into a new plant because _____.",
            wordBank: "leaf, stem, root, bulb, eye, cutting, identical, faster",
          },
          differentiation: {
            goDeeper: "You noticed the Bryophyllum grows new plants from its leaf edges. Can you think of why a plant might need to reproduce without seeds? What is the advantage?",
            needsStart: "Before writing Q1, draw the Bryophyllum leaf and circle the plantlets. Label what you see. Use those labels in your written answer.",
          },
          evaluationCues: [
            "Q4 answers tell you whether children have seen vegetative reproduction without naming it. Potato sprouts, money plant cuttings, onions in the kitchen are all valid.",
            "Day 1 setup quality decides whether the comparison event in Period 3-4 will work. Checking that each group's setup matches the book's reference image before leaving class pays off later.",
          ],
          misconception: {
            label: "New plants only come from seeds",
            note: "This shows up in Q1-Q4. The Bryophyllum is the concrete counter-example. Children have seen vegetative reproduction (potato sprouts, money plant cuttings) without naming it.",
            probe: "Where do you think those plantlets on the leaf edge came from?",
          },
          letsReviseQs: [],
        },
        {
          id: "a5-2",
          title: "Daily check-ins",
          page: "pp. 24-25",
          phases: ["Explore"],
          time: "5 min daily across multiple periods",
          builds: { attitude: [1], skills: [3, 4], knowledge: [] },
          markers: [
            { kind: "observe", label: "OBSERVE daily" },
            { kind: "write", label: "UPDATE table" },
          ],
          summary: "Daily check-ins (5 min each, across multiple periods). Observation table updated. Plant Journal checked.",
          directive: "Daily five-minute observation and record. The comparison event depends on a steady stream of data.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `A shared class table on the board, one column per group, updated daily with what grew and when, makes the comparison event possible later.

Asking one group per day to report one observation keeps the whole class aware of all four experiments without eating into a full period.`,
          childSays: [
            { said: "Group 2 potato shows no growth by Day 3.", helps: "Check: does each piece have at least one eye? Replace the piece if needed rather than waiting." },
          ],
          classroom: null,
          extension: null,
          writingScaffold: null,
          differentiation: {
            goDeeper: "Your group's plant is growing. Write a prediction for Day 5: what will be different from what you see today?",
            needsStart: null,
          },
          evaluationCues: [
            "The shared class table is the evidence base for the cross-group comparison. Missed days show up as gaps later.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
        {
          id: "a5-3",
          title: "Cross-group comparison",
          page: "pp. 26-27",
          phases: ["Emerge", "Explain", "Evaluate"],
          time: "40 min",
          builds: { attitude: [1], skills: [3, 4], knowledge: [4, 5] },
          markers: [
            { kind: "write", label: "BOARD 4 columns" },
            { kind: "discuss", label: "Q5-Q9" },
            { kind: "write", label: "CLASS SENTENCE" },
            { kind: "read", label: "INFO BOX p.27" },
          ],
          summary: "Cross-group comparison (pp.25-26). Q5-Q9. Vegetative reproduction info box (p.27). Runners and rhizomes (p.27).",
          directive: "The concept gets built from the comparison data on the board. Class sentence before info box.",
          priorBelief: null,
          holdRelease: {
            move: "Record",
            releaseCondition: "Before reading the info box, asking the class to complete this sentence works well: Plants can make new plants from _____, not just seeds. The class sentence goes up first, then the info box.",
          },
          fullGuidance: `Four columns on the board, one per group, with what grew first and how long it took. Filling this together before any discussion makes the comparison visual and stops it becoming a contest.

The comparison is the conceptual event. It is not about who grew fastest. It is about what this tells us about the different ways plants reproduce.

Q9 is the key question: can the same plants grow by more than one method? Holding back from answering it works well. A useful prompt: Group 1 grew from seeds. Could that plant also grow from a cutting?

Before reading the info box, the class can complete this sentence on the board: Plants can make new plants from _____, not just seeds. This is the Explain move: concept from student language first.

Then read the vegetative reproduction info box. A nice question: what word does the book use for what we just described?`,
          childSays: [
            { said: "Cross-group: Group 3 (mint) grew much faster than Group 1 (seeds).", helps: "Ask: Why do you think mint grew faster? What did the cutting already have that the seed did not?" },
            { said: "Q8: Child says potato cannot grow from seeds.", helps: "Partially correct. Potatoes do flower and produce seeds, but commercial farmers use tubers because it is faster and produces identical plants." },
          ],
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child doing the onion experiment asked: Which part is the new plant, the roots or the shoot? The teacher put it to the class rather than answering. The discussion produced a distinction not in the book: structures that support vs structures that become independent. This came from the experiment.`,
          },
          extension: "Find ginger or turmeric in your kitchen. Look at it carefully. Can you see where new growth might come from? Draw and label what you find.",
          writingScaffold: {
            frame: "The _____ method of reproduction is useful for a farmer who wants _____ because _____.",
            wordBank: "cutting, seed, identical, faster, variation, certain",
          },
          differentiation: {
            goDeeper: "Compare your method with one other group. Two advantages of your method, one advantage of theirs.",
            needsStart: "Before the cross-group comparison, fill in this frame for your own group: My group grew _____ from _____. The first thing we observed was _____ after _____ days.",
          },
          evaluationCues: [
            "The class sentence (Plants can make new plants from _____, not just seeds) tells you whether the category of vegetative reproduction has emerged. If children only name one plant part, the comparison has not landed.",
            "Listen for the word the book gives (vegetative reproduction) being used as a label for what children already described, not as a new fact.",
          ],
          misconception: null,
          letsReviseQs: [],
        },
        {
          id: "a5-4",
          title: "Elaborate: Q8-Q9 switched cases",
          page: "p. 26",
          phases: ["Elaborate"],
          time: "20 min",
          builds: { attitude: [1], skills: [], knowledge: [4, 5] },
          markers: [
            { kind: "discuss", label: "Q8 switched cases" },
            { kind: "discuss", label: "Q9 tradeoffs" },
          ],
          summary: "Q8-Q9 from p.26. Can potato plants grow from seeds? Can onions grow from stems? Can the same plant reproduce by more than one method?",
          directive: "The concept gets stretched into switched cases and edge cases that were not part of the experiment.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Q8 asks children to apply what they have learned to cases they did not observe: can potato grow from seeds? Can mint grow from bulbs? Answering needs reasoning from the concept, not from the experiment.

Q9 is the deepest Elaborate question: can the same plant grow by more than one method? It asks children to hold both sexual and vegetative reproduction in mind together and reason about how they relate.

Holding off on direct answers to Q8 or Q9 works well. A useful prompt: what would you need to know to find out? What does our experiment tell you, and what does it not tell you?

A nice link forward: the tradeoffs between sexual and vegetative reproduction are the most integrative ideas in the chapter. They sit best after this Elaborate discussion. Let's Revise Q10 and Q16 pick them up.`,
          childSays: [
            { said: "Q8a: Potato plants cannot grow from seeds.", helps: "Partially correct. Potatoes do flower and produce seeds. But commercial farmers use tubers because it is faster and produces identical plants. Ask: what would be the advantage of each method?" },
            { said: "Q9: Some plants can grow both ways.", helps: "Good. Ask: which method would you choose if you were a farmer who wanted many identical plants quickly? Which if you wanted genetic variation? This is the tradeoff the chapter has been building toward." },
          ],
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child asked: which method does nature prefer? The teacher turned it back: what does your experiment tell you about which method produces plants faster? What might nature care about that a farmer does not?`,
          },
          extension: "Find one plant in your kitchen or garden. Which methods of reproduction do you think it could use? How would you find out?",
          writingScaffold: {
            frame: "Vegetative reproduction is useful when _____ because _____. Seeds are better when _____ because _____.",
            wordBank: "identical, variation, faster, slower, dispersal, certainty",
          },
          differentiation: {
            goDeeper: "Design a comparison: if you were a farmer growing mint for a restaurant, which method would you use and why? Now change the goal: you want to breed a new variety of mint. Which method now?",
            needsStart: "Before writing, list the advantages of your method first. Then list one disadvantage. Use both lists in your written answer.",
          },
          evaluationCues: [
            "Q9 answers tell you whether the tradeoff between sexual and vegetative reproduction has been grasped. 'Both' without a reason is not enough; the reason has to link to speed, identity, or variation.",
          ],
          misconception: null,
          letsReviseQs: ["Q10", "Q16"],
        },
      ],
      conceptCheck: [
        {
          q: "Q1: Which plant part is involved in vegetative reproduction in potatoes?",
          tests: "Whether children understand that the eye is the reproductive structure, not the potato itself.",
          good: "The eye, which is a small bud on the potato surface. The child explains that the eye sprouts and grows into a new plant.",
          partial: "The potato, or the root. The child observed the experiment but has not identified which structure initiates growth.",
        },
        {
          q: "Q2: A gardener wants to grow more rose plants quickly. What method and why?",
          tests: "Whether children can apply the tradeoffs between sexual and vegetative reproduction to a practical case.",
          good: "Stem cuttings. Faster than seeds. Produces plants identical to the parent, preserving the specific features of that rose variety.",
          partial: "Seeds because that is how plants naturally reproduce. Vegetative reproduction not connected to the gardener's specific goal.",
        },
        {
          q: "p.28: Compare spreading of plants by seed dispersal vs vegetative reproduction.",
          tests: "Whether children can hold both concepts simultaneously and reason about the difference.",
          good: "Seed dispersal moves offspring to new locations, sometimes far from the parent. Vegetative reproduction produces offspring close to the parent. Seeds enable colonisation of new areas; vegetative reproduction enables rapid local spread.",
          partial: "Lists facts about each separately without comparing. Both concepts learned in isolation but not integrated.",
        },
      ],
      extension: null,
    },
  ],

  // Section-level misconception map (chapter-wide)
  misconceptionMap: [
    { misconception: "All flowers are colourful, large, and fragrant", section: 1, page: "p. 12", probe: "Is this true of every flower you have ever seen?" },
    { misconception: "Flower colour is for human enjoyment", section: 1, page: "p. 14", probe: "Who do you think the flower's colour is for?" },
    { misconception: "Fruit forms before or without a flower", section: 2, page: "p. 16", probe: "Where on the plant did Rizu see the fruit?" },
    { misconception: "Flower colour equals fruit colour", section: 3, page: "p. 17", probe: "What colour was the tomato flower?" },
    { misconception: "Pollination is done intentionally by bees", section: 3, page: "p. 19", probe: "Does the bee know it is carrying pollen?" },
    { misconception: "Pollination only involves bees", section: 3, page: "p. 20", probe: "What do you think pollinates the Corpse Flower?" },
    { misconception: "Seed structure is unrelated to how the seed moves", section: 4, page: "p. 21", probe: "What feature of this seed makes you think it travels by wind?" },
    { misconception: "New plants only come from seeds", section: 5, page: "p. 22", probe: "Where do you think those plantlets on the leaf edge came from?" },
  ],

  letsRevise: [
    { q: "Q3b", tests: "True/False: All flowers are colourful. Tests Section 1 misconception.", good: "False, with a named counterexample: Trillium, Corpse Flower, or a small wild flower observed in the garden walk.", partial: "False but no reason given. The Trillium and garden walk have not shifted the prior belief." },
    { q: "Q3c", tests: "True/False: Fruits can grow before flowers. Tests Section 2 misconception.", good: "False, because the flower must develop and be pollinated before the fruit begins to form.", partial: "False but child says plants produce both at the same time. The tomato sequence has not corrected the spatial model." },
    { q: "Q3d", tests: "True/False: Pollination requires pollinators like bees or wind. Tests bees-only misconception.", good: "True, and the child names a specific wind-pollinated plant, not just bees. The Corpse Flower is the strongest answer.", partial: "True but only bees named. The bees-only misconception persists even though the answer is technically correct." },
    { q: "Q3e", tests: "True/False: All seeds germinate if they get sufficient soil, light, and air.", good: "False: seeds also need the right temperature and depth. Some need specific conditions like cold or scarification.", partial: "True, or False but cannot explain why. Germination conditions not extended beyond the three listed." },
    { q: "Q2e", tests: "MCQ: What is the main purpose of pollination? Tests function-first logic for pollination.", good: "To transfer pollen, because this leads to seed formation and reproduction. Child connects pollination to its function.", partial: "To provide water or to attract pollinators. Child has memorised the word without connecting it to reproduction." },
    { q: "Q8", tests: "Why do plants need to disperse seeds? Tests function-first logic for seeds.", good: "Seeds move so offspring do not compete with the parent for light, water, and nutrients. Child applies the same reasoning used for flower features.", partial: "Seeds move so they can grow. This is circular. Competition for resources not identified as the driver." },
    { q: "Q10", tests: "Compare advantages and disadvantages of seeds vs vegetative reproduction.", good: "Seeds: genetic variation, wider dispersal, slower. Vegetative: faster, identical to parent, no dispersal. Child recognises tradeoffs.", partial: "One side only, or facts without tradeoff reasoning. Both concepts learned separately but not integrated." },
    { q: "Q14", tests: "Apple farmer: flowers but few apples. Tests pollination chain reasoning.", good: "Insufficient pollination. Solutions: introduce pollinators, hand pollinate, plant more varieties nearby. Child traces the causal chain.", partial: "Water more or add fertiliser. Child has not identified pollination as the step between flowers and fruit." },
    { q: "Q16", tests: "Sexual vs vegetative reproduction for apple trees. Tests tradeoff reasoning.", good: "Vegetative (grafting or cutting): faster, ensures identical desirable traits, removes seed germination uncertainty.", partial: "Seeds because that is how plants naturally reproduce. Vegetative reproduction advantage not connected to the farmer's specific goal." },
  ],

  integrativeCallout: {
    q: "Q15",
    title: "Design a plant propagating in three ways",
    note: "The most integrative question in the chapter. A child who designs one plant with three working mechanisms (one for sexual reproduction, one for vegetative propagation, one for dispersal) has understood all three concepts. When marking, a useful check: does the explanation show the function of each structure?",
  },

  chapterExtensions: [
    {
      title: "Home flower walk",
      body: "Find one flower at home or near where you live. Look at it closely. Which feature of it do you think is most important for the plant? Why? Draw it and label one feature with the function you think it serves.",
      links: "Section 1 - Flower features and function",
    },
    {
      title: "Plant Journal",
      body: "Set up the Plant Journal plant in class on the day of Section 2. Record Week 1 observation and prediction while standing in front of the actual plant. Continue weekly through the rest of the term. Use it as a steady reference whenever the class returns to flowers, fruits, and seeds.",
      links: "Section 2 - Flower to Fruit",
    },
    {
      title: "Bougainvillea look-again",
      body: "Find a bougainvillea near home or school. Look closely at the bright purple parts and the small white structures in the centre. Which is the actual flower? Draw both and label them. Bring the drawing back to class to compare.",
      links: "Section 3 - Pollination",
    },
    {
      title: "Seed travel detective",
      body: "Find one seed anywhere near your home. Draw it and label its features. Based on those features, how do you think it travels? Bring the seed and the drawing to class. Compare with what others found.",
      links: "Section 4 - Seed Dispersal",
    },
    {
      title: "Kitchen plant reproduction",
      body: "Find one plant in your kitchen or garden (ginger, turmeric, potato, mint, curry leaf). Which methods of reproduction do you think it could use? How would you find out? Try it. Bring a labelled drawing and a short note on what happened.",
      links: "Section 5 - Vegetative Reproduction",
    },
  ],
};
