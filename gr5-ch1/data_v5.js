// Chapter 1: How Plants Multiply | Grade 5 Anubhooti Science
// Schema v5.0 (2026-05-13): V1 base, V4-quality activity content, 6E (Emerge),
// per-section conceptCheck, per-activity accordions in fixed order, empty-field hide rule.
// Round-trippable with build_docx_from_data_v5.py.

window.CHAPTER = {
  meta: {
    title: "How Plants Multiply",
    chapter: "Chapter 1",
    grade: "Grade 5",
    series: "Anubhooti Science",
    pages: "pp. 11-31",
    periods: "9 to 10 periods of 40 min",
  },

  bigIdea: `By Grade 5, children have already met "plants need water and sunlight" several times, and they have planted at least one seed in school. The next conceptual move is this: plants make more of themselves, and they do it in more ways than one. Flowers are not decoration; they are the plant's way of producing the next generation. The four-group growing experiment on pp.24-26 is the conceptual centre, moong from seed, potato from eyes, mint from a stem cutting, onion from a bulb, all four growing at once in the classroom. Children compare what happened across groups and arrive at the idea themselves: there is more than one way for a plant to start a new plant.`,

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

  // 6E phases (order: Engage, Explore, Emerge, Explain, Elaborate, Evaluate).
  phases: {
    Engage:    { color: "#E8A87C", label: "Engage",    blurb: "Build a question that pulls children in. Surface Ambiguity arrives near the end of Engage, opening the gap that Explore will fill." },
    Explore:   { color: "#7FB069", label: "Explore",   blurb: "Hands-on, minds-on time. It often helps to step back here and let the board hold student thinking in tension rather than tidy it up." },
    Emerge:    { color: "#D98994", label: "Emerge",    blurb: "Children's reasoning starts to surface and take shape. The teacher names patterns from what the class has put on the board, without overwriting their language." },
    Explain:   { color: "#5B8FB9", label: "Explain",   blurb: "The concept gets built from what children have said and done. Student words first, then book words. The class sentence comes before the info box." },
    Elaborate: { color: "#B07BAC", label: "Elaborate", blurb: "Children stretch the concept into a fresh setting. You will see this as dedicated activity rows and as the Extensions at chapter end." },
    Evaluate:  { color: "#A98F5C", label: "Evaluate",  blurb: "Evaluate runs through all phases, not as a separate step. Children's responses inside each activity tell you whether the concept has really landed, not just been heard. Concept Checks and selected Let's Revise questions are the formal anchor points." },
  },

  sections: [
    {
      id: "s1",
      number: 1,
      title: "Flower Features and Function",
      pages: "pp. 11-15",
      periods: "2-3 periods of 40 min",
      concept: "Flower features are functional, not decorative.",
      // "What to do" for the section (trimmed: thinking + preconditions only).
      thinking: `Children can really arrive at the idea that flower features serve a function, as long as the activities run the way they are set up. The impossible-flower task is not a creative exercise. It brings out what children quietly know about real flowers. The garden walk is not a nature trip. It is structured data collection. It builds the evidence base for the botanist discussion. Each piece is sequenced so the info box on p.15 lands as something children recognise from their own work, not as new information being handed to them.`,
      preconditions: [
        "The three dialogue questions are best kept open until the Trillium image. Answering any of them before p.14 takes away the payoff.",
        "The impossible-flower drawing tends to work better in silence. Talking before drawing narrows what children come up with.",
        "The garden walk needs setup the day before. Without a planned route and tagged plants, observations scatter and the debrief is hard to land.",
        "The Ask a Botanist debrief works best before the Trillium image. Children share their Q2a answers first. The image then answers a question that is already alive in the room.",
      ],
      activities: [
        {
          id: "a1-1",
          title: "Dialogue and impossible flower",
          page: "pp. 11-12",
          phases: ["Emerge", "Engage"],
          time: "20 min",
          builds: { attitude: [0, 2], skills: [], knowledge: [] },
          markers: [
            { kind: "read", label: "READ pp.11-12" },
            { kind: "draw", label: "DRAW (Q2)" },
            { kind: "discuss", label: "DISCUSS Q3, Q4" },
          ],
          summary: "Children read Nobin and Nayka's dialogue, draw an impossible flower (Q2), compare with real flowers (Q3), explore the photo grid (Q4).",
          keyNote: "Surface the prior belief before the drawing. Leave the section on an open question rather than an answer.",
          whatToDo: `Before Q2, you might ask children to write the first three words they think of when they see the word flower. They keep these private for now. After the drawing, you can return to those words and ask: does your impossible flower have any of these features?

The prior belief worth surfacing: all flowers are colourful, large, and fragrant. Writing this on the board as a class claim works well. Something like, "let us see if that holds up" keeps it alive without judging it.

The three dialogue questions are best left open until the Trillium image. When children ask them directly, the board is a good place to point to: that is exactly what we are going to find out. This is the productive tension that makes Explore needed.

By the end of Engage, the board can hold the class claim and the three open questions side by side. They make the gap that the garden walk and botanist discussion will fill.`,
          childSays: [
            { said: "I have never seen a green flower.", helps: "Do not confirm or correct. Write: Can green flowers exist? Leave it on the board." },
            { said: "Q2: Their drawing looks almost like a real flower.", helps: "Ask: How do you know this flower could not exist? Write their reasoning on the board without evaluating it." },
            { said: "Q4: No one knows the flower in the photograph.", helps: "Ask: Have you ever smelled a flower like this? Children often know jasmine by scent before name." },
          ],
          howToClose: `When the board carries both the class claim ("all flowers are colourful, large, fragrant") and the three open dialogue questions, the section is ready to move into Explore. Resist closing any of the questions yourself. The garden walk and the botanist discussion will close them through evidence, not through your answer.`,
          writingScaffold: {
            frame: "I think flowers are not _____ because _____.",
            wordBank: "green, fragrant, colourful, attract, pollinator",
            goDeeper: "Pick the flower in the photo grid that surprised you most. Write two things you noticed about it that most real flowers do not have.",
            needsStart: "Say your observation aloud to a partner first. Then draw the flower and label the one feature that surprised you.",
          },
          classroom: {
            place: "From a Grade 5 classroom in Pune",
            story: `Children who drew near-real impossible flowers revealed the most interesting thinking. When asked why their flower was impossible, one said: because I made it black. When asked how she knew black flowers did not exist, she could not answer. That question stayed with her until the Trillium appeared.`,
          },
          misconception: {
            label: "All flowers are colourful, large, and fragrant",
            note: "The impossible-flower drawing surfaces this directly. Most children draw a five-petalled, brightly coloured, symmetric flower. The garden walk and Trillium image then break the belief through real examples.",
            probe: "Is this true of every flower you have ever seen?",
          },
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
          keyNote: "Step back during the walk. Children's own filling of the table is what powers the debrief.",
          whatToDo: `Stepping back during the garden walk usually pays off. Pointing out what children should notice can flatten the activity. Letting them fill the table without your steer keeps the noticing alive.

When a child rushes through in under 10 minutes, a small constraint can help. Spending at least three minutes with one plant, looking from above, from the side, from below, slows them in a useful way.

When a child misses something worth noticing, a redirect that does not interpret works well. Something like "look at where the flower joins the stem" leaves the seeing to the child. Saying "notice how the sepals wrap around the base" takes the work away. A handy test: after you speak, does the child still have to decide what they are seeing?

The board is useful during the debrief: two columns, Things we agree on and Things we disagree on. Each observation goes where the class assigns it. The disagreement column carries into the next row.

A bit of prep the day before goes a long way: walking the route yourself, tagging 6 to 8 plants. It helps if at least one is fragrant, one is a cluster, one is easy to miss.`,
          childSays: [
            { said: "Smell column: child writes nice or good.", helps: "Nice tell me how you felt. Can you compare it to a food, a place, or something at home?" },
            { said: "Two children disagree on petal count.", helps: "Do not resolve it. Ask: What would help you decide? Some flowers have fused petals that make this genuinely ambiguous." },
            { said: "Child finds a flower on a weed not on the prepared list.", helps: "Let them add a row. Name it in the debrief: this child found a flower none of us expected." },
          ],
          howToClose: `Close the walk by writing the two debrief columns on the board (agree / disagree). Do not resolve the disagreement column. Carry it into the next activity, the Ask a Botanist task. The unresolved entries are exactly what makes the botanist questions worth answering.`,
          writingScaffold: {
            frame: "I think the _____ flower was easy to notice because _____.",
            wordBank: "colour, size, smell, shape, cluster, bright, contrast",
            goDeeper: "You noticed one flower that was easy to spot. Now think about the opposite: what would a flower that is as hard as possible to find look like?",
            needsStart: "Before writing, draw the flower you are describing. Label the two features you noticed. Then use those labels in your sentence.",
          },
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child noticed that flowers on the same marigold plant had different petal counts depending on where they were on the plant. She raised it in the debrief: Is it the same kind of flower if the petals are different? Two periods later she connected this observation to flower parts herself.`,
          },
          misconception: null,
        },
        {
          id: "a1-3",
          title: "Ask a Botanist",
          page: "pp. 14-15",
          phases: ["Explore", "Explain", "Evaluate"],
          time: "30 min",
          builds: { attitude: [0, 2], skills: [], knowledge: [0] },
          markers: [
            { kind: "write", label: "WRITE individually" },
            { kind: "discuss", label: "SHARE Q2a" },
            { kind: "reveal", label: "TRILLIUM image" },
            { kind: "read", label: "INFO BOX p.15" },
          ],
          summary: "Children answer the three botanist questions individually, share Q2a, see the Trillium image, read the info box.",
          keyNote: "Children reason first. The Trillium image then opens a gap. The class builds the concept together from there.",
          whatToDo: `Explore phase: children answer the three botanist questions on their own first. Holding off on discussion at this stage keeps the thinking individual.

After pairs share Q2a, you can list answers on the board without judging any of them. Then show the Trillium image. A 15-second silence gives the contradiction time to land. This is the surface-ambiguity moment: a green flower that breaks the prior belief. The Corpse Flower and Monkey Face Orchid extend the same challenge.

Moving into Explain: the board holds the competing Q2a answers and the Trillium image. Asking the class to revise their Q2a answer works well here. The revised class sentence goes up before the book opens.

The function-first logic tends to emerge through Q2c: stems do not need to attract anything. If children do not reach it, a small nudge helps: who is the flower's colour for? Then: who is the stem's colour for?

The board is useful for parking extra threads (white flowers, three-petal flowers) where everyone can see them. Saying these are worth coming back to lets you take Q2a all the way first.`,
          childSays: [
            { said: "Q2a: Flower colour is for beauty.", helps: "Steelman it: That is interesting. Ask: Beauty to whom? A bee? A person from five hundred years ago who had never seen a florist?" },
            { said: "Class sees the Trillium image. No response.", helps: "Stay silent for 15 seconds. Let Nobin's line land: I can hardly distinguish it from the leaves. If still no connection: What is the problem with this flower if you are a pollinator?" },
            { said: "Q2c: Stems do not need to be colourful. They are not the important part.", helps: "Important for what? Make them complete the sentence. If they say for reproduction: You have found something this chapter will explore in detail." },
          ],
          howToClose: `Close by writing the class consolidated sentence on the board before opening the info box. Something like: "Flowers are different because plants need to attract different visitors." Then read the info box on p.15. Ask: where in the box do you see the idea we just wrote? The box should feel like confirmation of what the class has already built, not a new lesson.`,
          writingScaffold: {
            frame: "I think flowers are not green because _____. This matters for the plant because _____.",
            wordBank: "attract, pollinator, blend, visible, function, signal",
            goDeeper: "Design a flower that would attract moths, which only fly at night. What colour, smell, and shape? Give your reasoning.",
            needsStart: "Draw the Trillium next to a hibiscus. Label what is different. Use those labels in your written answer.",
          },
          classroom: {
            place: "From a school in Hyderabad",
            story: `A child answered Q2c during individual writing time: Maybe the fruit changes colour to tell animals it is ready to eat, but the stem never needs to say anything to anyone. The teacher only saw this because she walked the room during writing. She called on the child deliberately in the debrief.`,
          },
          misconception: {
            label: "Flower colour is for human enjoyment",
            note: "This often comes up in Q2a. Children tend to default to beauty for humans. The Trillium image acts as a counter-example: a flower that hides rather than displays.",
            probe: "Who do you think the flower's colour is for?",
          },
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
    },

    {
      id: "s2",
      number: 2,
      title: "Flower to Fruit",
      pages: "pp. 16-17",
      periods: "1 period of 40 min",
      concept: "A flower develops into a fruit; fruit does not form independently of flowers.",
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
          phases: ["Emerge", "Engage"],
          time: "20 min",
          builds: { attitude: [2], skills: [4], knowledge: [1] },
          markers: [
            { kind: "read", label: "READ p.16" },
            { kind: "discuss", label: "VOTE Q1" },
            { kind: "draw", label: "DRAW Q2" },
            { kind: "write", label: "JOURNAL setup" },
          ],
          summary: "Q1: is the sequence correct? Q2: draw the flower-to-fruit transition. Plant Journal setup.",
          keyNote: "Surface the prior belief about fruit and flower before the vote. Student answers go on the board before the image returns into view.",
          whatToDo: `The prior belief worth surfacing: fruit forms before or without a flower. Children have seen ripe fruit in kitchens but rarely watched it grow on a plant.

The Q1 vote works best before any discussion. Both sides on the board, then back to the image: what in the picture tells you which side is right?

The Q2 drawing needs to show what happens to the petals and where the fruit begins to form. A child who draws fruit appearing from the roots has a spatial misconception. The dissection in Section 3 will pick this up.`,
          childSays: [
            { said: "Q1 vote: most think the sequence is wrong.", helps: "Ask: Which stage should come first? Get them to reorder verbally. The image corrects this if children look at where petals fall and the base swells." },
            { said: "Q2: Fruit drawn coming from roots or soil.", helps: "Ask: Where on the plant did Rizu see the fruit? Note this child for the dissection in Section 3." },
            { said: "Plant Journal prediction: the plant will grow.", helps: "Too vague. Ask: What part will grow? What will look different? Model the book example: I expect the buds will open up." },
          ],
          howToClose: `Close the activity once the class has agreed on the sequence (flower, petals fall, base swells, fruit forms, fruit ripens) on the board, and once each child has set up their Plant Journal page with a specific Week 1 prediction. The page does not need to be perfect; it needs to carry a prediction that can be checked next week.`,
          writingScaffold: {
            frame: "I can see that _____ changes because _____. I think this happens because _____.",
            wordBank: "petals, fall, swell, base, fruit, form, stage",
            goDeeper: "The tomato has a yellow flower and a red fruit. Can you think of two more examples where the flower colour and fruit colour are completely different?",
            needsStart: "Before writing Q2, draw the tomato stages and circle the stage where the fruit first appears. Use that circle in your written answer.",
          },
          classroom: {
            place: "From a Grade 5 class in Chennai",
            story: `A child tracking a chilli plant wrote: I do not see any flowers, so the chillies appeared by themselves. When shared anonymously, another child said: But we said flowers become fruit. So where did the flowers go? The first child went back and found two fading flowers she had missed.`,
          },
          misconception: {
            label: "Fruit forms before or without a flower",
            note: "This shows up in the Q1 vote and the Q2 drawing. Children have seen ripe fruit in kitchens but rarely watched it grow on a plant.",
            probe: "Where on the plant did Rizu see the fruit?",
          },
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
          keyNote: "The Plant Journal works best as a shared investigation. The board holds all predictions where everyone can see them.",
          whatToDo: `The Plant Journal runs across the whole chapter. A prediction recorded today needs to be checked next week. A loose setup now leaves the journal unable to do its job in Section 5.

When children check predictions: was your prediction right? If not, what did you observe instead? This revision step is what makes the journal scientifically meaningful.

A five-minute daily check-in for the rest of the chapter helps a lot. The cross-group comparison in Section 5 depends on records that are kept up.`,
          childSays: [
            { said: "Child tracks a plant already showing fruit, no visible flowers.", helps: "Do not redirect. Ask: Where do you think the flowers were? Check back on this plant together after two weeks." },
          ],
          howToClose: `Close by agreeing on the daily check-in routine. The class chart on the board, with one row per child or per pair, gets a five-minute window each morning. A routine that is not on the board does not survive past Day 3.`,
          writingScaffold: null,
          classroom: null,
          misconception: null,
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
    },

    {
      id: "s3",
      number: 3,
      title: "Pollination",
      pages: "pp. 17-20",
      periods: "1 period of 40 min",
      concept: "Pollination: transfer of pollen from stamen to pistil, enabling seed formation.",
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
          phases: ["Emerge", "Engage", "Evaluate"],
          time: "20 min",
          builds: { attitude: [0], skills: [1, 2], knowledge: [] },
          markers: [
            { kind: "discuss", label: "VOTE Simba" },
            { kind: "observe", label: "DISSECT flower" },
            { kind: "write", label: "OBSERVATION table" },
          ],
          summary: "Simba concept check (p.17). Parts of flower diagram. Let's Explore: flower dissection and observation table (pp.17-18).",
          keyNote: "Simba's claim is the entry point. Surface existing evidence from this chapter before the vote.",
          whatToDo: `The tomato gives a ready counter-example: yellow flower, red fruit. Children who made a Plant Journal entry for a chilli plant have a second one.

After examples surface, returning to the vote works well: does anyone want to change their answer?

Prep the day before: hibiscus (all parts large and visible), marigold (composite, produces a useful surprise), dhatura if available. Closed or wilted flowers are less useful. Dark paper helps for pollen observation.

During dissection, having children draw each part as they find it slows them down in a productive way.`,
          childSays: [
            { said: "Simba vote: most agree flower colour matches fruit colour.", helps: "Ask: Can someone give an example from this chapter that might test Simba's idea? The tomato is right there." },
            { said: "Dissection: child pulls the flower apart too quickly.", helps: "Reframe: you are looking for the smallest part. What is the tiniest thing you can find?" },
            { said: "The pollen looks like dust. I cannot see anything.", helps: "Confirm: yes, a very fine powder. Ask: If it is light and tiny, where could it go? Dark paper and morning sunlight gives enough detail without a microscope." },
          ],
          howToClose: `Close once each pair has filled the observation table for at least one flower and identified the four parts in their own words. The labelled names (petal, sepal, stamen, pistil) can come once children have already pointed at the parts they found. Leaving the pollen question slightly open ("If it is light and tiny, where could it go?") sets up the next activity.`,
          writingScaffold: {
            frame: "In Picture A, the bee is _____. I can see _____ on its body. I think the difference between the two pictures is _____.",
            wordBank: "pollen, stamen, pistil, carry, transfer, sticky",
            goDeeper: "You have described what the bee does. Now explain what happens after the pollen reaches the pistil.",
            needsStart: "Before writing, draw Pictures A and B side by side. Label the bee and the flower centre in each. Use those labels in your sentence.",
          },
          classroom: {
            place: "From a school in Ahmedabad",
            story: `The flower dissection reliably produces one surprising moment per class. A group dissecting a marigold discovered it was made of hundreds of tiny florets. One child held up a single floret: This is the actual flower. The marigold is a city of flowers. This connects exactly to the bougainvillea Did You Know on p.18.`,
          },
          misconception: {
            label: "Flower colour equals fruit colour",
            note: "This comes up in Simba's claim on p.17. The tomato (yellow flower, red fruit) is the counter-example children should reach for.",
            probe: "What colour was the tomato flower?",
          },
        },
        {
          id: "a3-2",
          title: "Let's Observe Closely: pollen and Picture A/B",
          page: "pp. 18-19",
          phases: ["Explore", "Explain", "Evaluate"],
          time: "15 min",
          builds: { attitude: [3], skills: [2], knowledge: [2] },
          markers: [
            { kind: "observe", label: "OBSERVE pollen" },
            { kind: "discuss", label: "PICTURE A/B" },
            { kind: "write", label: "Q3 inference" },
          ],
          summary: "Let's Observe Closely: pollen (p.18-19). Picture A and B discussion (p.19). Q3: what happens when the insect visits another flower?",
          keyNote: "Hold off naming pollination. The release moment is Q3, when at least one child describes pollen transfer themselves.",
          whatToDo: `It often helps to hold off on naming pollination here. The surprise that drives the next move drops away if the word arrives too early.

After Picture A and B, children will be close to describing pollination. Still useful to hold the name back. The release moment is Q3 on p.20: at least one child says something like 'the pollen on the bee will land on the centre of the next flower'.

When that happens, naming it right away works well: you have just described something scientists call pollination. Vocabulary that arrives after understanding becomes a label. That is the order that sticks.

The board is useful here: writing the class description of what the bee does before the word pollination appears keeps student language in front.`,
          childSays: [
            { said: "Picture A/B: The bee is eating the flower.", helps: "Ask: Look at the bee's body carefully. What do you see on it? Once pollen visible: Where did that come from? Where might it go next?" },
            { said: "Child correctly describes pollen transfer before Q3.", helps: "Name it immediately: You have just described something scientists call pollination. Then read the info box." },
          ],
          howToClose: `Close once a child has described pollen transfer in their own words. Name pollination right then. The class description goes on the board before the info box opens. The info box becomes the label for what children already worked out, not the introduction of a new idea.`,
          writingScaffold: {
            frame: null,
            wordBank: null,
            goDeeper: "The Corpse Flower smells like rotting meat. Which pollinators do you think visit it? What does this tell you about the function-first logic for smell?",
            needsStart: "Before writing Q2 on p.19, draw the two pictures. Label the bee and the flower centre in each. Then fill in: In Picture A the bee has _____ on its body. In Picture B the bee is near _____.",
          },
          classroom: null,
          misconception: {
            label: "Pollination is done intentionally by bees",
            note: "This comes up in the Picture A/B discussion on p.19. Children often describe the bee as deliberately moving pollen. The pollen is a by-product of nectar foraging.",
            probe: "Does the bee know it is carrying pollen?",
          },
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
          keyNote: "Build from what children said. The class sentence comes first; the info box opens afterwards.",
          whatToDo: `The class description of pollen transfer goes on the board in student language. Asking the class to agree on one sentence before you write it keeps it theirs.

Then read the info box together. A useful question: where in the box do you see the idea we just wrote? The word pollination is now a label for something children already understand.

A nice link forward: the info box says pollen must reach the pistil. The pistil was just found in the dissection. Where exactly was it? Drawing the connection on the board lands the link.`,
          childSays: [
            { said: "Q: If flowers did not produce pollen, what would happen?", helps: "No pollen, no transfer, no fertilisation, no seeds, no fruit. Ask: And then what? Push the chain all the way to: no new plant." },
            { said: "Q: How does the sticky part of a flower help it?", helps: "Ask: What would happen if it was not sticky? Pollen would bounce off. The stickiness is a structural adaptation for reproduction." },
          ],
          howToClose: `Close once the class sentence (in student language) sits on the board next to the info box wording, and the link from pistil-in-dissection to pistil-in-info-box is drawn. The pollen-to-pistil-to-seed chain should be at least partly visible.`,
          writingScaffold: null,
          classroom: null,
          misconception: {
            label: "Pollination only involves bees",
            note: "This surfaces around the info box on p.20. Children default to bees as the only pollinator. Wind, other insects, bats, and birds also pollinate.",
            probe: "What do you think pollinates the Corpse Flower?",
          },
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
          keyNote: "A genuinely tricky case to stretch the pollination concept. Children use what they know to reason about something they have not been told.",
          whatToDo: `Show the bougainvillea image from p.18. A good prompt: if petals attract pollinators, what are the bright purple parts doing? Thirty seconds of individual thinking before any talk helps the question land.

The answer: the purple bracts are modified leaves, not petals. The real flowers are the tiny white structures in the centre. The bracts pull pollinators into the area; the true flowers do the reproductive work.

A nice follow-up: does this change how you would use the word petal? It is a genuine classification question and two to three minutes of discussion are usually well spent.

A handy link back: even the bracts serve a function. Every visible feature of a plant that attracts something does so for a reproductive reason.`,
          childSays: [
            { said: "The purple parts are petals. They look like petals.", helps: "Ask: How would you test whether something is a petal? What does a petal do? Then: does this purple part do that thing?" },
            { said: "So bougainvillea does not have real flowers?", helps: "It does. The tiny white structures in the centre are the true flowers. Ask: Which part do you think the pollen comes from?" },
          ],
          howToClose: `Close once the class can articulate that the bracts attract pollinators and the tiny white structures do the reproductive work. The classification question (is a bract a petal?) can stay genuinely open. Naming it as an open question is the close.`,
          writingScaffold: {
            frame: "I used to think bougainvillea petals were _____. Now I think _____. I changed my mind because _____.",
            wordBank: "bract, petal, modified leaf, attract, pollinator, function",
            goDeeper: "Can you think of another plant where the attractive part is not the actual flower? Research one example.",
            needsStart: "Before writing, draw the bougainvillea. Label the bracts and the true flower. Use those labels in your written answer.",
          },
          classroom: {
            place: "From a Grade 5 class in Mumbai",
            story: `A child examining the bougainvillea said: So the plant is tricking the bee? The teacher asked the class: Is it a trick if the bee gets nectar? Is deception the right word? The discussion ran for eight minutes.`,
          },
          misconception: null,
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
    },

    {
      id: "s4",
      number: 4,
      title: "Seed Dispersal",
      pages: "pp. 21-22",
      periods: "1 period of 40 min",
      concept: "Seed structure reflects dispersal mechanism; seeds move so offspring can establish away from the parent.",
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
          phases: ["Emerge", "Engage"],
          time: "20 min",
          builds: { attitude: [2, 4], skills: [5], knowledge: [3] },
          markers: [
            { kind: "read", label: "READ p.20" },
            { kind: "discuss", label: "OPEN QUESTION" },
            { kind: "classify", label: "Q3 CLASSIFY" },
          ],
          summary: "Children consider why fruits fall but do not all grow into trees, then classify seeds by dispersal mechanism (Q3, p.21) by reasoning from physical features.",
          keyNote: "Surface the seeds-fall-grow prior belief. Dandelion features then activate the reasoning pattern for the classification task.",
          whatToDo: `The function-first logic from Section 1 applies straight here. Children who saw that flower features serve a purpose are better placed to see that seed features do too.

For each seed in Q3, a useful prompt: what feature of this seed makes you think it travels by this mechanism? The feature has to be named. A mechanism name without reasoning is worth pushing back on.

The opening question (why have fruits not grown into trees?) gains from staying open for at least two minutes before any answers. Nobin and Nayka both suggest partial answers in the dialogue. Letting children engage with those first keeps the thinking active.`,
          childSays: [
            { said: "Q3: Child says coconut travels by wind.", helps: "Ask: What features of a coconut would help it travel by wind? A coconut is large and heavy. Compare it to the dandelion." },
            { said: "Q3: Child cannot identify how burdock seeds travel.", helps: "Ask: Look at the surface. What do you notice? Have you ever had something stick to your clothes after walking through long grass?" },
          ],
          howToClose: `Close once the class has gone through Q3 with a named feature for each seed. The classification table on the board (mechanism in one column, feature in another) is what carries forward to the next activity. Leaving the "why do seeds need to move at all?" question open is the close. The next activity picks it up.`,
          writingScaffold: {
            frame: "I think this seed travels by _____ because it has _____. This feature helps the seed because _____.",
            wordBank: "light, hook, float, wing, carry, wind, water, animal",
            goDeeper: "A burdock seed hitches a ride on fur or clothing. Is this wind, water, animal, or explosion dispersal? What makes this case tricky to classify?",
            needsStart: "Draw the seed you are describing. Label the one feature that tells you how it travels. Use that label in your written answer.",
          },
          classroom: {
            place: "From a Grade 5 class in Pune",
            story: `A child examining burdock seeds said: This seed is using Velcro. It invented Velcro before humans did. This is historically accurate: Velcro was invented after the engineer George de Mestral observed burdock seeds on his dog. Sharing this takes thirty seconds and validates the observation powerfully.`,
          },
          misconception: {
            label: "Seed structure is unrelated to how the seed moves",
            note: "This shows up in Q3 on p.21. Children may name a dispersal mechanism without linking it to any physical feature of the seed. The probe pulls them back to the seed itself.",
            probe: "What feature of this seed makes you think it travels by wind?",
          },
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
          keyNote: "Class sentence before info box (Explain). Then stretch to seeds children come up with themselves (Elaborate).",
          whatToDo: `Explain: the concept to emerge is that seeds need to move so they do not compete with the parent for light, water, and nutrients. Writing the class sentence first, then reading the info box, keeps the order right.

Elaborate: after the info box, Q4 on p.21 is a good place to land. Can you think of other seeds that could move away from their plants? Children now apply the dispersal reasoning to cases they generate. This is the Elaborate move.

A handy link back to Section 1: the same function-first logic applies. Flower features attract pollinators. Seed features enable dispersal. Both serve reproduction.`,
          childSays: [
            { said: "Q: Why do plants need to disperse seeds?", helps: "Seeds move so they can grow is circular. Ask: What would happen if all seeds fell right below the parent plant? Push toward competition for resources." },
            { said: "Q4: Children name only seeds they have already seen in class.", helps: "Ask: Have you ever had a seed or fruit stuck to your clothes? Or seen something floating in a drain? Push beyond the examples already discussed." },
          ],
          howToClose: `Close once the class sentence captures the why of dispersal (offspring do not compete with parent) and at least two child-generated examples are added to the dispersal table. The Q4 list does not need to be exhaustive; it needs to show the reasoning pattern is now portable.`,
          writingScaffold: {
            frame: "I think this seed travels by _____ because it has _____. The function of this feature is to _____ so that _____.",
            wordBank: "light, hook, float, wing, carry, wind, water, animal, function, disperse",
            goDeeper: "Seeds and flowers both have features that serve a function for the plant. Can you find one more example of a plant feature that serves a specific function?",
            needsStart: "Draw the seed first. Label the one feature that tells you how it travels. Use that label in your sentence.",
          },
          classroom: null,
          misconception: null,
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
    },

    {
      id: "s5",
      number: 5,
      title: "Vegetative Reproduction",
      pages: "pp. 22-27",
      periods: "3-4 periods of 40 min",
      concept: "Plants can reproduce without seeds; different plant parts serve reproductive roles in different species.",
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
          phases: ["Emerge", "Engage"],
          time: "40 min",
          builds: { attitude: [1], skills: [3], knowledge: [4, 5] },
          markers: [
            { kind: "observe", label: "OBSERVE Bryophyllum" },
            { kind: "discuss", label: "Q1-Q4" },
            { kind: "go", label: "SET UP 4 groups" },
            { kind: "write", label: "DAY 1 record" },
          ],
          summary: "Bryophyllum leaf observation (pp.22-23). Q1-Q4. Setup of four-group experiments (p.24).",
          keyNote: "Surface the seeds-only prior belief. The Bryophyllum image opens the productive question.",
          whatToDo: `The prior belief worth surfacing: new plants only come from seeds. The Bryophyllum is the concrete counter-example that opens the productive gap this section will fill.

Q4 (have you seen a new plant growing from any other part?) brings this out: a potato sprouting in the kitchen, a money plant cutting in a vase. These are vegetative reproduction. Children have seen it without knowing what to call it.

Setting up all four experiments on Day 1 carefully matters. Group 1: moong seeds. Group 2: potato with eyes. Group 3: mint stem cutting. Group 4: onion bulb. Each group reads instructions, gathers materials, sets up, and records Day 1 observation and prediction.`,
          childSays: [
            { said: "Bryophyllum: child thinks the plantlets are insects.", helps: "Ask: Look at the shape carefully. What do they have that an insect would not have? The plantlets have tiny leaves." },
            { said: "Day 1: Group 3 mint cutting placed too deep in water.", helps: "The cut end should be submerged but leaves must remain above water. Show the setup image on p.24 and ask them to compare." },
          ],
          howToClose: `Close once all four groups have their setup in place, Day 1 observation and prediction recorded, and a daily check-in time agreed. The class chart on the board has one row per group. The Bryophyllum question (where did those plantlets come from?) stays open. The experiment is the answer.`,
          writingScaffold: {
            frame: "The _____ can grow into a new plant because _____.",
            wordBank: "leaf, stem, root, bulb, eye, cutting, identical, faster",
            goDeeper: "You noticed the Bryophyllum grows new plants from its leaf edges. Can you think of why a plant might need to reproduce without seeds? What is the advantage?",
            needsStart: "Before writing Q1, draw the Bryophyllum leaf and circle the plantlets. Label what you see. Use those labels in your written answer.",
          },
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child doing the onion experiment noticed it had grown both roots and green shoots. She asked: Which part is the new plant, the roots or the shoot? The class discussion that followed produced a distinction between structures that support the plant and structures that become a new independent plant. This is not in the book explicitly but emerged from the experiment.`,
          },
          misconception: {
            label: "New plants only come from seeds",
            note: "This shows up in Q1-Q4. The Bryophyllum is the concrete counter-example. Children have seen vegetative reproduction (potato sprouts, money plant cuttings) without naming it.",
            probe: "Where do you think those plantlets on the leaf edge came from?",
          },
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
          keyNote: "Five-minute daily observation and record. The comparison event depends on a steady stream of data.",
          whatToDo: `A shared class table on the board, one column per group, updated daily with what grew and when, makes the comparison event possible later.

Asking one group per day to report one observation keeps the whole class aware of all four experiments without eating into a full period.`,
          childSays: [
            { said: "Group 2 potato shows no growth by Day 3.", helps: "Check: does each piece have at least one eye? Replace the piece if needed rather than waiting." },
          ],
          howToClose: `No formal close. The check-in is a routine, not an activity. The data builds toward the cross-group comparison.`,
          writingScaffold: {
            frame: null,
            wordBank: null,
            goDeeper: "Your group's plant is growing. Write a prediction for Day 5: what will be different from what you see today?",
            needsStart: null,
          },
          classroom: null,
          misconception: null,
        },
        {
          id: "a5-3",
          title: "Cross-group comparison",
          page: "pp. 26-27",
          phases: ["Explain", "Evaluate"],
          time: "40 min",
          builds: { attitude: [1], skills: [3, 4], knowledge: [4, 5] },
          markers: [
            { kind: "write", label: "BOARD 4 columns" },
            { kind: "discuss", label: "Q5-Q9" },
            { kind: "write", label: "CLASS SENTENCE" },
            { kind: "read", label: "INFO BOX p.27" },
          ],
          summary: "Cross-group comparison (pp.25-26). Q5-Q9. Vegetative reproduction info box (p.27). Runners and rhizomes (p.27).",
          keyNote: "Build the concept from the comparison data on the board. Class sentence before info box.",
          whatToDo: `Four columns on the board, one per group, with what grew first and how long it took. Filling this together before any discussion makes the comparison visual and stops it becoming a contest.

The comparison is the conceptual event. It is not about who grew fastest. It is about what this tells us about the different ways plants reproduce.

Q9 is the key question: can the same plants grow by more than one method? Holding back from answering it works well. A useful prompt: Group 1 grew from seeds. Could that plant also grow from a cutting?

Before reading the info box, the class can complete this sentence on the board: Plants can make new plants from _____, not just seeds. This is the Explain move: concept from student language first.

Then read the vegetative reproduction info box. A nice question: what word does the book use for what we just described?`,
          childSays: [
            { said: "Cross-group: Group 3 (mint) grew much faster than Group 1 (seeds).", helps: "Ask: Why do you think mint grew faster? What did the cutting already have that the seed did not?" },
            { said: "Q8: Child says potato cannot grow from seeds.", helps: "Partially correct. Potatoes do flower and produce seeds, but commercial farmers use tubers because it is faster and produces identical plants." },
          ],
          howToClose: `Close once the class sentence (Plants can make new plants from _____, not just seeds) sits on the board with at least three plant parts named (leaf, stem, root, bulb, eye), and the info box on p.27 has been read against the class sentence. The word vegetative reproduction is now a label, not a new idea.`,
          writingScaffold: {
            frame: "The _____ method of reproduction is useful for a farmer who wants _____ because _____.",
            wordBank: "cutting, seed, identical, faster, variation, certain",
            goDeeper: "Compare your method with one other group. Two advantages of your method, one advantage of theirs.",
            needsStart: "Before the cross-group comparison, fill in this frame for your own group: My group grew _____ from _____. The first thing we observed was _____ after _____ days.",
          },
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child doing the onion experiment asked: Which part is the new plant, the roots or the shoot? The teacher put it to the class rather than answering. The discussion produced a distinction not in the book: structures that support vs structures that become independent. This came from the experiment.`,
          },
          misconception: null,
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
          keyNote: "Stretch the concept into switched cases and edge cases that were not part of the experiment.",
          whatToDo: `Q8 asks children to apply what they have learned to cases they did not observe: can potato grow from seeds? Can mint grow from bulbs? Answering needs reasoning from the concept, not from the experiment.

Q9 is the deepest Elaborate question: can the same plant grow by more than one method? It asks children to hold both sexual and vegetative reproduction in mind together and reason about how they relate.

Holding off on direct answers to Q8 or Q9 works well. A useful prompt: what would you need to know to find out? What does our experiment tell you, and what does it not tell you?

A nice link forward: the tradeoffs between sexual and vegetative reproduction are the most integrative ideas in the chapter. They sit best after this Elaborate discussion. Let's Revise Q10 and Q16 pick them up.`,
          childSays: [
            { said: "Q8a: Potato plants cannot grow from seeds.", helps: "Partially correct. Potatoes do flower and produce seeds. But commercial farmers use tubers because it is faster and produces identical plants. Ask: what would be the advantage of each method?" },
            { said: "Q9: Some plants can grow both ways.", helps: "Good. Ask: which method would you choose if you were a farmer who wanted many identical plants quickly? Which if you wanted genetic variation? This is the tradeoff the chapter has been building toward." },
          ],
          howToClose: `Close once the class has named the tradeoff: vegetative is faster and produces identical plants; seeds are slower but produce variation. A concrete case (rose grower, apple farmer, mint farmer) tied to the tradeoff is the strongest close.`,
          writingScaffold: {
            frame: "Vegetative reproduction is useful when _____ because _____. Seeds are better when _____ because _____.",
            wordBank: "identical, variation, faster, slower, dispersal, certainty",
            goDeeper: "Design a comparison: if you were a farmer growing mint for a restaurant, which method would you use and why? Now change the goal: you want to breed a new variety of mint. Which method now?",
            needsStart: "Before writing, list the advantages of your method first. Then list one disadvantage. Use both lists in your written answer.",
          },
          classroom: {
            place: "From a school in Bengaluru",
            story: `A child asked: which method does nature prefer? The teacher turned it back: what does your experiment tell you about which method produces plants faster? What might nature care about that a farmer does not?`,
          },
          misconception: null,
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
    },
  ],

  // Chapter-level extensions (after all sections).
  extensions: [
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

  misconceptions: [
    { id: "m1", text: "All flowers are colourful, large, and fragrant", section: "s1", page: "p. 12", probe: "Is this true of every flower you have ever seen?", surface: "Section 1 (dialogue and impossible flower)." },
    { id: "m2", text: "Flower colour is for human enjoyment", section: "s1", page: "p. 14", probe: "Who do you think the flower's colour is for?", surface: "Section 1 (Ask a Botanist)." },
    { id: "m3", text: "Fruit forms before or without a flower", section: "s2", page: "p. 16", probe: "Where on the plant did Rizu see the fruit?", surface: "Section 2 (Rizu's tomato farm)." },
    { id: "m4", text: "Flower colour equals fruit colour", section: "s3", page: "p. 17", probe: "What colour was the tomato flower?", surface: "Section 3 (Simba concept check)." },
    { id: "m5", text: "Pollination is done intentionally by bees", section: "s3", page: "p. 19", probe: "Does the bee know it is carrying pollen?", surface: "Section 3 (Picture A/B)." },
    { id: "m6", text: "Pollination only involves bees", section: "s3", page: "p. 20", probe: "What do you think pollinates the Corpse Flower?", surface: "Section 3 (pollination info box)." },
    { id: "m7", text: "Seed structure is unrelated to how the seed moves", section: "s4", page: "p. 21", probe: "What feature of this seed makes you think it travels by wind?", surface: "Section 4 (classification)." },
    { id: "m8", text: "New plants only come from seeds", section: "s5", page: "p. 22", probe: "Where do you think those plantlets on the leaf edge came from?", surface: "Section 5 (Bryophyllum observation)." },
  ],

  letsRevise: [
    { q: "Q3b", tests: "True/False: All flowers are colourful.", good: "False, with a counter-example: Trillium, Corpse Flower, or a small wild flower from the garden walk.", partial: "False but no reason. The Trillium has not shifted the prior belief." },
    { q: "Q3c", tests: "True/False: Fruits can grow before flowers.", good: "False, because the flower must develop and be pollinated before the fruit begins to form.", partial: "False but child says plants produce both at the same time. The tomato sequence has not corrected the spatial model." },
    { q: "Q3d", tests: "Pollination requires pollinators like bees or wind.", good: "True, and the child names a wind-pollinated plant (wheat, grass) in addition to bees.", partial: "True, but only bees named. Bees-only persists even though the answer is technically right." },
    { q: "Q3e", tests: "All seeds need soil to germinate.", good: "False, with a reason: seeds need water, air, and warmth more than soil. Group 1 moong-on-cotton is the counter-example.", partial: "True, or False without a reason. Worth a one-minute revisit of the moong experiment." },
    { q: "Q8", tests: "Why dispersal exists, not just how it happens.", good: "Names competition for space, water, light, or nutrients. References the mango-under-the-tree puzzle.", partial: "Repeats the four methods without saying why they matter." },
    { q: "Q10", tests: "Comparison and trade-offs: seeds vs vegetative.", good: "A balanced comparison: seeds take longer but produce variety; vegetative is faster and predictable but identical to the parent.", partial: "One-sided answer without naming the trade-off." },
    { q: "Q11", tests: "Application: insect-eating plants.", good: "Notices the loop: insect-eating plants attract insects to eat them, but they also need insects to pollinate. Holds the contradiction.", partial: "Skips the contradiction and just says \"bees pollinate them\"." },
    { q: "Q13", tests: "Reasoning on artificial pollination.", good: "Connects artificial pollination to the failure of natural pollination, names brushes/gentle machines, notes some flowers are too small or too many for hand-pollination.", partial: "Names tools but cannot say why a farmer would do this." },
    { q: "Q14", tests: "Diagnostic: many flowers, few apples.", good: "Names pollination failure as the most likely cause: not enough bees, bad weather, missing pollination partner. Suggests beehives or hand-pollination.", partial: "Names \"more water\" or \"more fertiliser\", the flower-fruit-pollination link has not been made." },
    { q: "Q16", tests: "Decision-making: which method should the apple farmer use?", good: "Vegetative (grafting), with reasoning: faster, same variety every time, plannable production.", partial: "Either method named, without the consistency argument." },
  ],

  mullPrompts: [
    "When in the chapter did a child say something that surprised you? What did you do with it?",
    "Which of the four hold-and-release moments was hardest to sit with? Why?",
    "If you taught this chapter again next year, what is the one preparation you would protect?",
    "Where did your class arrive at the concept on their own, and where did you give it to them? What is the difference for the children?",
    "Which misconception ran the deepest in your class? What did the children need before it shifted?",
  ],
};
