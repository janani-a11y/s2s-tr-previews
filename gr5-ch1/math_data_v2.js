// Chapter 1: Blu's Tales Part I | Grade 5 Anubhooti Math
// Schema v2.0 (2026-05-11): restructured from math_data.js to match data_v2.js.
//
// Phase model: 6E (Engage, Explore, Emerge, Explain, Elaborate). Evaluate is
// not a phase but a thread that runs through all phases via activity.evaluationCues[].
//
// Activity schema:
//   phases: array of phases this activity spans (e.g. ["Explore", "Emerge", "Explain"])
//   directive: bold one-line teacher directive at top of activity
//   priorBelief: the prior belief this activity surfaces (Engage rows only)
//   holdRelease: { move: "Hold"|"Surface Ambiguity"|"Record", releaseCondition: "..." }
//   fullGuidance: prose
//   childSays: [{ said, helps }]
//   classroom: { place, story }
//   misconception: { label, note, probe }
//   differentiation: { goDeeper, needsStart }
//   writingScaffold: { frame, wordBank }
//   extension
//   evaluationCues: [strings] - "evaluate as you go" notes
//   letsReviseQs: [Q-IDs]
//
// Section schema:
//   preamble: long opening paragraph
//   thinking: "The thinking behind this section" prose (verbatim from v1)
//   preconditions: ["What needs to happen for this thinking to work" numbered list]
//   conceptCheck: [{ q, tests, good, partial }] - per-section rubric

window.CHAPTER = {
  meta: {
    title: "Blu's Tales Part I",
    chapter: "Chapter 1",
    grade: "Grade 5",
    series: "Anubhooti Math",
    pages: "pp. 10-21",
    periods: "8-10 periods of 40 min",
  },
  bigIdea: `By Grade 5, children can read and write four-digit numbers, and a few have met five-digit numbers in odometers, populations, and prices without quite knowing what they say. The conceptual move in this chapter has two parts. First, when a quantity is too large to count one by one, we group. The school of fish, the lakh of stones, and the rice-grain estimation all push on the same idea: counting is multiplication of a unit, not just enumeration. Second, the Indian system of numeration uses a comma every two digits after the first three (1,00,000) for a reason. It groups numbers into ones, thousands, lakhs, crores so the eye can take in the size at a glance. The arrow cards from the Experiential Learning Materials make this visible. 8,000 and 500 and 20 and 9 are real, separable pieces, and 8,529 is what they look like when stacked.`,
  outcomes: {
    Attitude: [
      "Trusts that very large numbers can be made sense of, not just memorised.",
      "Treats estimation as a real mathematical move, not a guess to be replaced by the right answer.",
      "Notices five- and six-digit numbers in the world (odometers, populations, river lengths) and reads them aloud.",
      "Sees commas in Indian numerals as helpful structure, not as decoration.",
    ],
    Skills: [
      "Reads and writes numbers up to 1,00,000 in figures and words using the Indian system.",
      "Writes a number in expanded form: 8,529 = 8,000 + 500 + 20 + 9.",
      "Forms 4- and 5-digit numbers from given digits and arranges them in ascending or descending order.",
      "Compares two numbers of any size up to 1,00,000 using > and < .",
      "Estimates a large quantity by grouping (10s, 100s, 1000s) rather than counting one by one.",
    ],
    Knowledge: [
      "Names the place values of the Indian system through ones, tens, hundreds, thousands, ten-thousands, lakhs.",
      "Knows that 10 of one place make 1 of the next (10 ones = 1 ten, 10 tens = 1 hundred, 10 thousands = 1 ten-thousand, 10 ten-thousands = 1 lakh).",
      "Places commas correctly in Indian numerals (e.g. 1,24,532 not 124,532).",
      "Reads 1,00,000 as 'one lakh' and writes it as 100000 without the comma.",
      "Identifies which digit holds which place value in any 5- or 6-digit number.",
    ],
  },
  phases: {
    Engage:    { color: "#E8A87C", label: "Engage",    blurb: "Surface children's working idea of size; set up the question 'how do we count when we can't count?'" },
    Explore:   { color: "#7FB069", label: "Explore",   blurb: "Hands-on with arrow cards, number cards, and rice grains. Build numbers physically before naming them." },
    Emerge:    { color: "#4FB39A", label: "Emerge",    blurb: "The moment between Explore and Explain: children begin to describe place value and grouping in their own language before the book names it." },
    Explain:   { color: "#5B8FB9", label: "Explain",   blurb: "Land the place value chart and the Indian comma rule with the children's own examples on the board." },
    Elaborate: { color: "#B07BAC", label: "Elaborate", blurb: "Stretch into stories, hunts, and number-line puzzles where the new ideas have to do real work." },
  },
  evaluateNote: `Evaluate runs through all phases, not as a separate step. Use student responses inside each activity to check whether the concept has genuinely landed, not just been received. Concept Checks and selected Let's Revise questions are the formal anchor points.`,
  holdAndRecord: `Two critical moves embedded in plain language throughout. Hold: stay back, do not name the concept yet. Record: use the board to hold student language and competing ideas in tension, not to summarise.`,

  sections: [
    {
      id: "s1",
      number: 1,
      title: "School of Fish",
      pages: "pp. 10-12",
      periods: "1 period",
      icon: "fish",
      concept: "When a quantity is too large to count one by one, we group it. Counting is not the only way to find a total.",
      preamble: `Children arrive with a Grade 4 confidence: they can count what they can see. This section opens with a quantity they cannot. The Blu story drops them into Octavia's field trip with a school of fish that will not stay still. The follow-up task asks them to list six things in their own world that resist one-by-one counting. The whale shark page hits them with 16,000 kg, the first 5-digit number of the chapter. By the end of the section, children should feel the gap between 'a few' and 'too many', and should have produced their own ideas about grouping before any teacher introduces the place value chart.`,
      thinking: `It is tempting to read the Blu story aloud and move straight to place value. Stay with the question instead. Let children sit with how Octavia's class could count the fish at all, list things they cannot count individually, and produce their own grouping ideas before any teacher hint about tens or hundreds. The big-number language ('1,00,000', 'lakh') will be heard later. First they need to feel the gap between 'a few' and 'too many'.`,
      preconditions: [
        "Do not rescue the frustration of counting too quickly. The stuck-ness is the productive part.",
        "Specifics matter. Push past 'stars in the sky' to 'rice grains in our kitchen jar' and 'autos on Race Course Road'.",
        "Let the 16,000 kg number stay unread for a beat. The stumble over a 5-digit number is what motivates the comma rule later.",
        "Capture children's grouping language on the board so Section 2 can return to it.",
      ],
      activities: [
        {
          id: "a1-1",
          title: "The School of Fish Question",
          page: "p. 10",
          phases: ["Engage"],
          time: "10 min",
          markers: [
            { kind: "read", label: "READ p.10" },
            { kind: "discuss", label: "DISCUSS" },
          ],
          summary: "Read Blu's field-trip moment together and sit with the impossibility of counting.",
          directive: "Do not rescue the frustration of counting. Let the method break in the children's hands.",
          priorBelief: "If you can see it, you can count it one by one.",
          holdRelease: {
            move: "Hold",
            releaseCondition: "Do not name grouping yet. Let children invent the move themselves in the next activity.",
          },
          fullGuidance: `Read the page aloud, or have a child read. Ask: 'If you were one of Blu's classmates, how would you count the fish?' Take three or four answers without commenting. Then try to imagine it as a class. Pretend the children sitting in the front row are fish. Can you count them while they swim around? What if there were ten times as many?`,
          builds: { attitude: [0, 1], skills: [4], knowledge: [] },
          childSays: [
            { said: "I'll count one-two-three really fast.", helps: "Take this seriously and try it. Have children move slowly, then ask them to mill around. The method breaks. The breaking is the point." },
            { said: "Take a photo and count later.", helps: "Genuine and clever. Ask: even in the photo, what would you do? Most will land on grouping (circling tens, marking columns). That's the next idea." },
            { said: "Just guess.", helps: "Don't dismiss this as lazy. Estimation IS a method. 'About how many?' is what we'll do later in 'How Many Fish?'. Note this child's idea as one we will come back to." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Read back the methods the class has put up. 'Aanya said count fast. Rohan said photograph and count. Two of you said guess. One said split into tens and add.'" },
            { label: "Group the ideas", body: "Sort them with the class: methods that count one by one (count fast, photograph) versus methods that don't (guess, group of tens). 'Which kind do you think Octavia's class actually used?'" },
            { label: "Reason together", body: "Test the count-one-by-one methods on a deliberately tricky case: a moving school, a flock of crows on the school roof at evening, a crowd at a wedding. Can one-by-one work? When does it fail?" },
            { label: "Arriving on the concept", body: "Write the class sentence on the board: *'When things are too many or too fast, we count by grouping.'* Then read the textbook line on p.10 about quantities being so vast they cannot be easily counted with our eyes. Ask: 'Where does the textbook say what we just said?' Children will find the matching line." },
          ],
          classroom: {
            place: "From a Bengaluru classroom",
            story: "When a Grade 5 teacher tried this with sparrows on the school compound wall, the children couldn't agree on whether there were 'about twenty' or 'closer to fifty'. Three children walked over to count and the sparrows flew off. The class decided that next time they would each be responsible for a small section of the wall. Two children kept arguing about whether the sparrow that landed twice should be counted twice. The teacher wrote both sides of the argument on the board under the heading 'still figuring out'.",
          },
          extension: null,
          writingScaffold: null,
          differentiation: {
            goDeeper: "Pick a tricky case (a wedding crowd, a flock of crows). Describe in two sentences why one-by-one counting would fail and what you would do instead.",
            needsStart: "Say one method aloud to your partner first. Then write it down in your notebook.",
          },
          evaluationCues: [
            "Listen for: does the child commit to a method, or do they shrug and say 'we can't'?",
            "Watch for: the child who proposes grouping without being prompted. Note their name for Section 2.",
          ],
          letsReviseQs: [],
          misconception: null,
        },
        {
          id: "a1-2",
          title: "Things We Cannot Count",
          page: "p. 10",
          phases: ["Engage"],
          time: "10 min",
          markers: [
            { kind: "discuss", label: "DISCUSS Q1-6" },
            { kind: "write", label: "WRITE 6 ITEMS" },
          ],
          summary: "Children list six things in the world that cannot be counted one by one.",
          directive: "Push past stars-and-sand to items from the child's own street.",
          priorBelief: "Only things in the sky or in the sea are 'too many to count'.",
          holdRelease: {
            move: "Record",
            releaseCondition: "Park the items on the board in two columns (too many vs. too fast) so Section 2 can pull from them.",
          },
          fullGuidance: `Children fill their six items in the textbook. Walk around. The first two are easy ('stars', 'people'); items three to six are where they have to think. Encourage specifics: 'Which people? In your colony? In Bengaluru? In India?' Specifics make the size question real.`,
          builds: { attitude: [0, 2], skills: [4], knowledge: [] },
          childSays: [
            { said: "Hair on a head.", helps: "Beautiful answer. Has anyone tried to count hairs? Why would it be hard? Ties back to grouping by section, perhaps, but each hair is so thin." },
            { said: "Rice grains in one packet.", helps: "Very testable. We will actually do this in the 1-lakh-rice-grains task on p.18. Note the child's name for that day." },
            { said: "Stars.", helps: "Accept it, then push: 'Stars we can see with our eyes? Or all stars?' This sets up the difference between 'a lot' and 'too far to even count'." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Read out a sample of the items children wrote. 'Sneha wrote auto rickshaws on the road. Vikram wrote sand grains on the beach. Three of you wrote stars.'" },
            { label: "Group the ideas", body: "Sort the items into two columns: 'too many to count' (sand, hair, fish) and 'moving so we cannot fix them' (people on a road, autos, birds). Some go in both." },
            { label: "Reason together", body: "Pick one item from each column. Ask: if you HAD to find the number, what would you do? For sand: take a small spoon, count, multiply. For autos: stand at one signal for one minute, count, scale up. The class is inventing estimation by grouping, in their own words." },
            { label: "Arriving on the concept", body: "Write on the board: *'For very big or very fast quantities, we group, count one group, and use that to find the total.'* This is the move the rest of the chapter formalises." },
          ],
          classroom: {
            place: "From a Chennai classroom",
            story: "One Grade 5 child in Chennai wrote 'idli on the steamer at Saravana Bhavan' as her uncountable item. The class disagreed. Surely you could count idlis. She said yes, but not all the idlis Saravana Bhavan made in one day across all branches. Two children tried to estimate it on the back of their notebooks: 50 idlis a steamer, 10 steamers an hour, 12 hours, multiple branches. They got to a number with five digits and stopped because they didn't know how to write it. The teacher left their working on the board for the next day's lesson.",
          },
          extension: `One-week observation diary. Children pick three things in their daily life that they cannot count one by one (auto rickshaws on a road, rice grains in a katori, people walking past the school gate in ten minutes). Each day, they note one and write down a guess of how many. They bring the diary back at the start of Section 5, when the class does estimation by grouping. The diary is the source material for the rice-grain task on p.18.`,
          writingScaffold: {
            frame: "I cannot count _____ one by one because _____. To find about how many, I would _____.",
            wordBank: "group, estimate, scale, multiply, spoon, signal, minute, section",
          },
          differentiation: {
            goDeeper: "For one of your six items, write a rough plan for how you would estimate it. What small thing would you count first, and what would you multiply by?",
            needsStart: "Look around the room. Find three things in front of you that there are too many of to count. Write those down first.",
          },
          evaluationCues: [
            "Listen for: do children give specifics (rice grains in our katori) or only abstractions (stars, sand)?",
            "Watch for: children who add 'about' or 'roughly' to their items. They are already estimating.",
          ],
          letsReviseQs: [],
          misconception: null,
        },
        {
          id: "a1-3",
          title: "Comparing Yourself to a Whale Shark",
          page: "p. 11-12",
          phases: ["Engage", "Explore"],
          time: "15 min",
          markers: [
            { kind: "read", label: "READ p.11-12" },
            { kind: "discuss", label: "DISCUSS" },
            { kind: "write", label: "WRITE" },
          ],
          summary: "16,000 kg, 600 children. Children compare their own weight and height to the whale shark.",
          directive: "Let children stumble over 16,000. Do not read it for them.",
          priorBelief: "A 5-digit number is just a longer 4-digit number; you can read it the same way.",
          holdRelease: {
            move: "Hold",
            releaseCondition: "Do not introduce the comma rule here. That belongs to Section 2. The stumble must stay live until then.",
          },
          fullGuidance: `Children write their own height and weight, then compute how much heavier the whale shark is. Most will struggle with the subtraction (16000 minus their weight). That is fine. Let them estimate first, then do the calculation if they want. The aim is to feel that 16,000 is BIG, not to compute exactly.`,
          builds: { attitude: [0, 2], skills: [0], knowledge: [4] },
          childSays: [
            { said: "I weigh 35. So 16000 minus 35 is... 15,965?", helps: "Excellent. Ask the class: 'Does that feel about right? If you removed one child from the whale shark's weight, how much would be left?' Children will see that the answer barely changes. That insight matters. Small numbers next to big ones almost don't count." },
            { said: "It's 600 of me.", helps: "Reading the textbook claim. Push: 'How would we check that?' If the average child is about 25-30 kg, 600 children is 15,000-18,000 kg. The textbook number works. Children have just done their first sense-check on a published claim." },
            { said: "Sixteen thousand kgs is too big I can't write it.", helps: "Don't supply the answer. Ask 'show me how you would write it'. Some will write 16000, some 16,000, some 16 000. All are fine. We come back to this on p.14." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Pick three children's calculations and put them up. 'Aarav got 15,965. Meera got around 15,970. Pranav said about 15,000 because the child's weight is small compared to the shark.'" },
            { label: "Group the ideas", body: "Sort: those who did exact subtraction, those who estimated by ignoring the small number. Both are valid moves." },
            { label: "Reason together", body: "Ask: 'When the small number doesn't change the big number much, does the exact answer matter?' For the whale shark, no. For your pocket money, yes. Reasoning about *when precision matters* is part of number sense." },
            { label: "Arriving on the concept", body: "Write the class sentence: *'A 5-digit number is much bigger than a 1- or 2-digit number, by so much that the smaller number sometimes disappears next to it.'* This sets up the place value work in the next section." },
          ],
          classroom: {
            place: "From a Pune classroom",
            story: "A Grade 5 child in Pune said her grandmother weighed 65 kg, so to make a whale shark you'd need 'a lot of grandmothers'. Three children tried to work out how many. They divided 16,000 by 65 and got something messy. They tried 60 instead and got around 270. The whole class agreed the answer was somewhere between 240 and 280 grandmothers. Two children stayed back at break to work out the exact answer with paper and a calculator on the teacher's phone.",
          },
          extension: null,
          writingScaffold: {
            frame: "The whale shark weighs _____ kg. I weigh _____ kg. The difference is about _____ because _____.",
            wordBank: "estimate, about, roughly, subtract, ignore, small, compared to",
          },
          differentiation: {
            goDeeper: "If 600 children make one whale shark, how many children make ten whale sharks? Write the number with a comma in the Indian style if you can.",
            needsStart: "Just write your weight, the whale shark's weight, and which is bigger. Then say aloud how much bigger you think it is.",
          },
          evaluationCues: [
            "Listen for: how does the child read 16000 aloud? The stumble is data.",
            "Watch for: children who reach for a comma on their own. They are ready for Section 2's rule.",
          ],
          letsReviseQs: [],
          misconception: {
            label: "16,000 read as 'sixteen-thousand-zero-zero-zero'.",
            note: "Children who have not seen the comma rule may read 16000 digit-by-digit. Let them. We fix this on p.14, not here. Telling them now removes the puzzle.",
            probe: "How would you say this number out loud to someone on the phone?",
          },
        },
      ],
      conceptCheck: [
        {
          q: "Name three things in your own life that you cannot count one by one.",
          tests: "Whether children have internalised the size-too-big-for-counting idea from the section.",
          good: "Names specifics from their own world (rice grains in our katori, autos on the main road, leaves on the neem in our compound). Says why each one resists one-by-one counting.",
          partial: "Lists only sky-and-sea abstractions (stars, sand) without a reason. The 'too fast' vs 'too many' distinction has not landed.",
        },
        {
          q: "The whale shark weighs 16,000 kg. About how many children of your weight would equal one whale shark?",
          tests: "Whether the child can use estimation and division to make sense of a 5-digit quantity.",
          good: "Divides 16,000 by their own weight, rounds sensibly, and arrives at a 3-digit answer between 400 and 700. Reads 16,000 aloud as 'sixteen thousand'.",
          partial: "Reads the number digit-by-digit. Cannot divide a 5-digit number by a 2-digit one and gives up. Or guesses with no working.",
        },
      ],
      extension: `One-week observation diary. Children pick three things in their daily life that they cannot count one by one (auto rickshaws on a road, rice grains in a katori, people walking past the school gate in ten minutes). Each day, they note one and write down a guess of how many. They bring the diary back at the start of Section 5, when the class does estimation by grouping. The diary is the source material for the rice-grain task on p.18.`,
    },

    {
      id: "s2",
      number: 2,
      title: "Deep Blue Sea",
      pages: "pp. 13-14",
      periods: "2 periods",
      icon: "ocean",
      concept: "A multi-digit number can be split into thousands, hundreds, tens, ones, and that split is what makes large numbers readable.",
      preamble: `This is the conceptual centre of the chapter. Children meet five coastline lengths and try to read them, stumbling productively on the 6-digit ones. They then handle the arrow cards from the Experiential Learning Materials kit: 8000, 500, 20, 9. The cards stack physically into 8,529 and pull apart into expanded form. From this hands-on grounding the class arrives at the Indian comma rule. Spend two periods here. The arrow cards do work that no diagram on the board can.`,
      thinking: `This is the conceptual centre of the chapter. The arrow cards from the Experiential Learning Materials are the tool that makes place value visible. 8,000 and 500 and 20 and 9 are physical things you can pick up, stack, and pull apart. Children who 'know' place value from Grade 4 often only know it as a recitation. The arrow cards turn it into a manipulation. Spend two periods here. The temptation is to rush.`,
      preconditions: [
        "The ELM arrow card kit is on the table before the lesson starts. One set per pair, minimum.",
        "The coastline numbers from p.13 are on the board before children open the book. Their first attempt to read them must happen without the comma.",
        "The Indian system rule (comma after hundreds, then every two digits) is built from children's own readings, not introduced cold.",
        "Both systems (Indian and International) are acknowledged. Neither is called 'wrong'.",
      ],
      activities: [
        {
          id: "a2-1",
          title: "Reading the Coastline Numbers",
          page: "p. 13",
          phases: ["Explore"],
          time: "15 min",
          markers: [
            { kind: "read", label: "READ p.13" },
            { kind: "discuss", label: "DISCUSS" },
          ],
          summary: "Five coastline lengths, five chances for children to stumble over big numbers.",
          directive: "Do not read these aloud yourself. The fumble is the engine of the next activity.",
          priorBelief: null,
          holdRelease: {
            move: "Surface Ambiguity",
            releaseCondition: "Hold the rule back until children have produced at least three competing readings.",
          },
          fullGuidance: `Write the five numbers on the board exactly as the textbook has them: 135663, 111866, 66526, 45390, 17968. Ask different children to read each one. Most will read the 4- and lower-digit ones easily and fumble on 135663. Catch the moment of fumbling. Ask: 'What is making this hard?'`,
          builds: { attitude: [0, 2], skills: [0], knowledge: [0] },
          childSays: [
            { said: "One lakh thirty-five thousand six hundred sixty-three.", helps: "A child who already knows the answer. Don't make them feel wrong. Ask: 'How did you split it?' If they used a comma in their head, surface that. That's exactly the move we're about to teach." },
            { said: "One hundred thirty-five thousand six hundred sixty-three.", helps: "International system, common from English content online. Accept it, then ask the class: 'Which way do we usually see big numbers in India?' (newspaper headlines, lakh/crore in adverts). This isn't a wrong-vs-right; it's a where-vs-where." },
            { said: "I don't know how to read it.", helps: "Honest and useful. Ask: 'What if I broke it into smaller pieces? Where would you break it?' Children will try various splits. The split is the discovery." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Three or four children's readings, exactly as they said them. 'Lakshmi said 1-3-5-6-6-3. Kabir said one-lakh-thirty-five-thousand. Devi said one-hundred-thirty-five-thousand.'" },
            { label: "Group the ideas", body: "Sort the readings: the digit-by-digit, the lakh-system, the thousand-system. Note that two of them already use grouping. They just disagree on where the groups go." },
            { label: "Reason together", body: "Ask: 'What problem is the grouping trying to solve?' Children will arrive at: it's hard to hold a line of digits in the head; we need chunks. Then ask: 'Which way is more familiar in India?' Look at a newspaper headline, a price tag, a road distance sign." },
            { label: "Arriving on the concept", body: "Write on the board: *'Big numbers are easier to read when we split them into known-sized groups. In India we group by thousands and lakhs.'* Then read the textbook line on p.14: 'To read large numbers easily, we can separate digits using a comma.' Ask: 'Where does the textbook say what we just said?' Children find the line." },
          ],
          classroom: {
            place: "From a Hyderabad classroom",
            story: "A Grade 5 class in Hyderabad spent ten minutes arguing about the Pacific Ocean number. Three children read it as 'one-thirty-five-six-six-three' very fast. One child read it as 'one lakh thirty-five thousand six hundred sixty-three' because her mother used lakh-language at home. The teacher asked the class to vote on which version was easier to remember. They picked the lakh version, and one child said it sounded like the number was actually shaped like something instead of being a flat line. The teacher wrote the number on the board with breathing-space gaps before introducing the comma the next day.",
          },
          extension: null,
          writingScaffold: null,
          differentiation: {
            goDeeper: "Find two numbers at home from a newspaper or a bill that have six or more digits. Write them with Indian commas.",
            needsStart: "Start with the shortest number on the board. Read it aloud to a partner. Move to the next one only when you can read the first.",
          },
          evaluationCues: [
            "Listen for: which system does the child reach for first? Indian, International, or digit-by-digit?",
            "Watch for: the child who pauses, then breaks the number into chunks with their finger. That is the move we want named.",
          ],
          letsReviseQs: [],
          misconception: null,
        },
        {
          id: "a2-2",
          title: "Arrow Cards: Building 8,529",
          page: "p. 14",
          phases: ["Explore", "Emerge"],
          time: "20 min",
          markers: [
            { kind: "go", label: "GO ELM kit" },
            { kind: "draw", label: "BUILD" },
            { kind: "discuss", label: "DISCUSS" },
          ],
          summary: "Children physically stack arrow cards (8000, 500, 20, 9) to make 8,529.",
          directive: "Hand out the cards before any explanation. The stacking has to be discovered, not told.",
          priorBelief: null,
          holdRelease: {
            move: "Hold",
            releaseCondition: "Do not name 'expanded form' until at least one pair has pulled their card stack apart on their own.",
          },
          fullGuidance: `Each child or pair gets a set of arrow cards from the Experiential Learning Materials kit. Ask them to make the number 8,529. Watch what they do. Then ask one pair to show how they did it. Stack the four cards (8000, 500, 20, 9) so that the smaller cards sit on top of the larger ones. Only the relevant digits show.`,
          builds: { attitude: [0, 3], skills: [1], knowledge: [0, 1, 4] },
          childSays: [
            { said: "I just put 8, 5, 2, 9 next to each other.", helps: "A reasonable interpretation. Ask: 'Does the 8 mean 8 or 8000?' Pick up the 8000 card. 'This card knows what it is. It has the zeros built in.'" },
            { said: "If I take away the 500 card, I get 8,029.", helps: "Excellent. The card-removal lets children *see* what each digit contributes. Have them practise: 'Take away the tens card. What's left? Add the 20 card back. Now what?'" },
            { said: "What if I want a number like 80,000?", helps: "If your kit has a ten-thousands card, perfect. Let them use it. If not, this is a great moment to ask 'What card would we need? What would it look like?' (10000 with one fewer zero than 1,00,000.)" },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Build 8,529 at the front using cards. Ask the class to call out what each card is worth. '8 is 8 thousand. 5 is 5 hundred. 2 is 2 tens. 9 is 9 ones.'" },
            { label: "Group the ideas", body: "Stack the cards on top of each other so 8,529 appears. Then pull them apart so the four pieces show: 8000, 500, 20, 9. This is what 'expanded form' looks like physically." },
            { label: "Reason together", body: "Try with the children's own numbers. 'Pick any 4-digit number. Build it. Now show me its expanded form.' Walk around. Look for children who put 8 in the hundreds slot. They need another minute with the cards." },
            { label: "Arriving on the concept", body: "Write on the board: *'Each digit's place tells you what it is worth. 8,529 is 8 thousands and 5 hundreds and 2 tens and 9 ones, which we write as 8000 + 500 + 20 + 9.'* This is expanded form. The textbook line on p.13 says exactly this. Find it together." },
          ],
          classroom: {
            place: "From a Mysuru classroom",
            story: "A Grade 5 class in Mysuru figured out that you could not make 8,029 if you stacked the cards the obvious way. The tens card had to be invisible. The teacher asked them to talk about it. Two children realised that the 0 wasn't really 'nothing'. It was 'no tens', and that was different. They wrote on the side of the board: '0 is a placeholder, not nothing'. The class kept the sentence up for the rest of the chapter and added to it whenever a 0 caused confusion in a later number.",
          },
          extension: null,
          writingScaffold: {
            frame: "The number _____ is made of _____ thousands, _____ hundreds, _____ tens, and _____ ones. In expanded form it is _____.",
            wordBank: "thousands, hundreds, tens, ones, place, value, expanded, placeholder",
          },
          differentiation: {
            goDeeper: "Build a number with a 0 in the hundreds place. Show your partner what the card stack looks like and why the 0 still matters.",
            needsStart: "Pair with a partner who has built 8,529. Take their stack apart and put it back together. Then build your own 4-digit number with their help.",
          },
          evaluationCues: [
            "Watch for: children who place a low-value card in a high-value slot. They have not yet seen that the card carries its own zeros.",
            "Listen for: 'the zero is a placeholder' or its equivalent. That is the Mysuru insight; record it on the board.",
          ],
          letsReviseQs: ["Q2", "Q3"],
          misconception: {
            label: "Reading 4,067 as 'four-six-seven' (skipping the zero in tens).",
            note: "Children who treat 0 as 'nothing' will skip it when reading. The arrow card for tens not being placed is a powerful counter. It forces them to acknowledge that the tens slot is occupied by zero, not empty.",
            probe: "If I take away the tens card from this stack, what number do you read? What if the tens are zero - is the slot empty or full?",
          },
        },
        {
          id: "a2-3",
          title: "Where the Comma Goes",
          page: "p. 14",
          phases: ["Explain"],
          time: "15 min",
          markers: [
            { kind: "read", label: "READ p.14" },
            { kind: "write", label: "WRITE 5 NUMBERS" },
            { kind: "discuss", label: "DISCUSS" },
          ],
          summary: "Indian-system comma placement: 2,345 and 43,002 and 1,00,000.",
          directive: "Build the rule from children's comma placements. Do not present it first.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `On the board, write 2345, 43002, 100000. Ask children where they would put a comma in each. Try several suggestions. Then introduce the rule: in the Indian system, the first comma goes after the hundreds (between hundreds and thousands), and after that, every two digits.`,
          builds: { attitude: [3], skills: [0], knowledge: [2, 3] },
          childSays: [
            { said: "I'd put the comma after the 1 in 100000.", helps: "International style. Ask: 'How would you read it?' (One hundred thousand.) Then write it the Indian way: 1,00,000. 'How does this read?' (One lakh.) Both are right, in different places." },
            { said: "Why is it different?", helps: "Real, fair question. The short answer: India has a word for 100,000 (lakh) and for 1,00,00,000 (crore). The commas line up with the words we already use. The longer answer is history; tell that story if there's time." },
            { said: "What about 6,52,158?", helps: "From the textbook practice. Read it together: six lakh fifty-two thousand one hundred fifty-eight. The first comma after the hundreds (158), the next two digits up (52), the next two digits up (6 lakh)." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Three or four children's comma placements. Some right, some wrong. 'Sarika put the comma after 134 in 13451. Two of you put it after 1.'" },
            { label: "Group the ideas", body: "Look at the textbook examples on p.14: 2,345 / 43,002 / 1,00,000. What pattern do you see? The first comma sits between the hundreds and thousands. After that, the gap is every two digits." },
            { label: "Reason together", body: "Test the rule on the coastline numbers from yesterday. 1,35,663 / 1,11,866 / 66,526 / 45,390 / 17,968. Children put the commas in their books. Walk around." },
            { label: "Arriving on the concept", body: "Write on the board: *'In the Indian system, the comma goes after the hundreds, then every two digits going left.'* Read the textbook line. Ask: 'Where does our rule sit in what the textbook said?' Children point to the example diagrams." },
          ],
          classroom: {
            place: "From a Bengaluru classroom",
            story: "A Grade 5 child in Bengaluru asked why 1,000 had a comma when it was small and easy. The teacher said it didn't have to. Another child pointed out that in '8,529' on the textbook page, the comma made it easier to see thousands. The class decided commas were optional under 10,000 but useful from then on. One child wrote on the side of her notebook: 'commas are for breathing'.",
          },
          extension: null,
          writingScaffold: {
            frame: "I placed the comma in _____ because the first comma goes after _____ and then every _____ digits.",
            wordBank: "hundreds, thousands, lakhs, every two digits, Indian, International, comma",
          },
          differentiation: {
            goDeeper: "Write three numbers in both Indian and International style. Say each one aloud in both styles. Notice which feels more familiar.",
            needsStart: "Copy the three textbook examples (2,345 / 43,002 / 1,00,000) into your notebook. Underline the comma. Read each one aloud.",
          },
          evaluationCues: [
            "Listen for: when the child says the number aloud, does the comma show up as a pause?",
            "Watch for: children placing a comma every three digits in a 6-digit number. The Indian rule has not yet displaced the International one.",
          ],
          letsReviseQs: ["Q1"],
          misconception: {
            label: "Placing the comma every three digits, even in lakhs (e.g. 1,00,0000).",
            note: "Common when children have seen Indian and International mixed up. The fix: practise reading aloud. 'One lakh' has to come out at the right beat. If the comma is wrong, the reading sounds wrong.",
            probe: "Read this number aloud the way your grandparent would say it. Does the comma sit where you took a breath?",
          },
        },
      ],
      conceptCheck: [
        {
          q: "Write 8,529 in expanded form. Then write 4,067 in expanded form.",
          tests: "Whether expanded form has moved from card-handling to written notation, and whether the 0 placeholder is honoured.",
          good: "Writes 8,529 = 8000 + 500 + 20 + 9 and 4,067 = 4000 + 0 + 60 + 7 (or 4000 + 60 + 7 with a note that the hundreds place is empty). Says aloud that the 0 holds the hundreds place.",
          partial: "Writes 8,529 correctly but writes 4,067 = 4000 + 600 + 7, skipping or misplacing the zero. The placeholder role of 0 has not landed.",
        },
        {
          q: "Place commas in the Indian style: 135663 and 100000.",
          tests: "Whether the comma rule has been internalised, not just memorised.",
          good: "Writes 1,35,663 and 1,00,000. Reads each aloud as 'one lakh thirty-five thousand six hundred sixty-three' and 'one lakh'.",
          partial: "Writes 135,663 and 100,000 (International style) or 13,5663 (commas every two digits from the left). Cannot read either aloud in lakh-language.",
        },
      ],
      extension: `One-week 'big numbers around me' hunt. Children find one big number from each of these places: a wrapper or shopping bill, a road or distance signboard, a newspaper headline, a phone advertisement. They write each one down with its source and put commas in the Indian style (1,24,532 not 124,532). They bring the four numbers back as a folded slip on the day Section 3 ends. Pin all the slips up on a wall. The class will use them as starter material for Section 4 (Largest and Smallest).`,
    },

    {
      id: "s3",
      number: 3,
      title: "Practice Time and Number Story",
      pages: "p. 15",
      periods: "1 period",
      icon: "story",
      concept: "Reading and writing numbers in expanded form, with words, and inside a story. Same number, three different shapes.",
      preamble: `Children consolidate the comma rule and expanded form by fixing misplaced commas and writing words alongside figures. The Number Story is Anubhooti's signature move here: groups of three weave four given numbers (a 1-digit, 2-digit, 4-digit, 5-digit) into a story they invent. The numbers have to count something. They cannot just sit as decoration. The activity reveals which children have made big numbers feel like real quantities and which still treat them as labels.`,
      thinking: `By this point children have the place value chart and the comma rule. Practice Time on p.15 lets them apply both. The Number Story is the activity Anubhooti is known for. Children make meaning by putting numbers into a narrative they invent. Don't shortcut the story. It's where children find that big numbers describe real things in their world: a 4,567-year wait, a code with five digits, an army of 10,000.`,
      preconditions: [
        "The arrow cards stay accessible during Practice Time. Children who fumble a comma should be able to grab a stack.",
        "The reading-aloud rule from Section 2 is in play: if the figure does not sound right, the comma is wrong.",
        "Story groups are three children, not pairs or fours. Three forces a real conversation; four lets one child opt out.",
        "Numbers given to each group span four scales (1-digit, 2-digit, 4-digit, 5-digit) so every group has to handle a big number.",
      ],
      activities: [
        {
          id: "a3-1",
          title: "Correcting the Misplaced Commas",
          page: "p. 15",
          phases: ["Explain", "Elaborate"],
          time: "15 min",
          markers: [
            { kind: "write", label: "WRITE 6 NUMBERS" },
            { kind: "discuss", label: "DISCUSS" },
          ],
          summary: "The textbook gives six numbers with commas in the wrong places. Children fix them.",
          directive: "Do not correct the commas yourself. Push children to read aloud as the test.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Children work alone or in pairs on Q1 (six numbers with misplaced commas). Walk around. Catch the moment when a child fixes 234,51 to 23,451. Ask them how they decided. Make sure they also write the words. Words and figures together force the rule to land.`,
          builds: { attitude: [3], skills: [0], knowledge: [2] },
          childSays: [
            { said: "234,51 should be 2,3451 because the comma was after the third digit and that's wrong.", helps: "Half-right. They've spotted the wrong placement; they haven't applied the every-two-digits rule. Pick up the arrow cards. 'Show me 23451. What pieces is it made of?' (23 thousands, 451). 'Where does that put the comma?'" },
            { said: "10,01,51 - I think it should be 1,00,151.", helps: "Excellent. Ask them to read it aloud: 'one lakh one hundred fifty-one'. The reading confirms the placement." },
            { said: "I don't know how to do this one.", helps: "Pick up the arrow cards. Build the number physically. The cards make where-to-break visible without anyone saying so." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Three children's corrections, including one that's still wrong. Read them as they wrote them, including the wrong one." },
            { label: "Group the ideas", body: "Sort: which corrections sound right when read aloud? Which ones don't? Reading aloud is the test." },
            { label: "Reason together", body: "Take the wrong one and read it as written. The mismatch between the figure and the spoken number is what tells you the comma is misplaced. The rule is just a shortcut for what your ear already knows." },
            { label: "Arriving on the concept", body: "Write on the board: *'When we read a number aloud and the figure doesn't match, the comma is in the wrong place.'* The rule and the reading are the same thing seen two ways." },
          ],
          classroom: {
            place: "From a Coimbatore classroom",
            story: "A Grade 5 child in Coimbatore got 134,51 wrong twice in a row. On the third try, the teacher asked her to read what she had written. She read 'one-three-four-five-one' and stopped, because that wasn't a number anyone said. Then she wrote 13,451 and read it as 'thirteen thousand four hundred fifty-one'. The teacher wrote up on the board: 'if you can't say it, the comma is wrong'. The class adopted that as a checking rule for the rest of the practice.",
          },
          extension: null,
          writingScaffold: {
            frame: "I corrected _____ to _____ because when I read it aloud as _____, it sounded _____.",
            wordBank: "aloud, comma, reads, sounds, lakh, thousand, hundred, breath",
          },
          differentiation: {
            goDeeper: "Write three of your own numbers with wrong commas. Swap with your partner and fix each other's.",
            needsStart: "Pick the easiest of the six (the shortest number). Fix that one first. Use arrow cards if the comma is unclear.",
          },
          evaluationCues: [
            "Listen for: when the child reads their corrected number aloud, does it sound like Indian numeration?",
            "Watch for: children who fix the placement but cannot say the new number aloud. The rule has been mechanically applied, not understood.",
          ],
          letsReviseQs: ["Q1"],
          misconception: null,
        },
        {
          id: "a3-2",
          title: "Number Story",
          page: "p. 15",
          phases: ["Elaborate"],
          time: "30 min",
          markers: [
            { kind: "write", label: "WRITE STORY" },
            { kind: "discuss", label: "GROUP" },
            { kind: "draw", label: "POSTER" },
          ],
          summary: "In groups of three, children weave four given numbers into a story.",
          directive: "Every number has to count something in the story. Decoration does not pass.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Each group gets four numbers: a 1-digit, a 2-digit, a 4-digit, a 5-digit. (You can use the textbook's example numbers or generate fresh ones.) The story has to use all four. Give 20 minutes to draft, then 10 minutes for sharing. Stories can be silly, fantastical, or set in their own school.`,
          builds: { attitude: [0, 2], skills: [0], knowledge: [4] },
          childSays: [
            { said: "Our 5-digit number is 56,789. What can be 56,789 of something?", helps: "Wonderful question. Ask them: when have you seen a 5-digit number? (A car odometer, a house price, a population.) Their story can be about any of those." },
            { said: "Can the same number appear twice?", helps: "Yes. This often makes the story feel more real. The dragon who is 23 years old turns 23 again when she completes one rotation around the cave. Repetition is fine." },
            { said: "Our story doesn't have a 1-digit number anywhere.", helps: "Push them: 'Look at your story. Is anyone a single number? Is there one of anything?' Often the protagonist *is* the 1." },
          ],
          arriveAt: [
            { label: "Surface what each group made", body: "Two or three groups read their stories aloud. Don't evaluate. Just let the numbers land in the room as words." },
            { label: "Group the moves children used", body: "On the board: 'How did Group 1 use 56,789? How did Group 2?' Some used it as a code, some as a population, some as a year. Three different ways into the same number." },
            { label: "Reason together", body: "Ask: 'Which story made the 5-digit number feel biggest?' Children will often pick the one where the number was a count of something they could imagine. Not a code, but a population, a treasure, a step count." },
            { label: "Arriving on the concept", body: "Write on the board: *'A number means more when it counts something we can picture. 56,789 stones is harder to imagine than 56,789 children, and that's why the second one feels bigger.'* This sets up the next section's estimation work." },
          ],
          classroom: {
            place: "From a Pune classroom",
            story: "A Grade 5 group in Pune wrote a story about a snail who walked 56,789 steps to reach the school gate, with 23 friends helping him count. The class kept asking 'how long would that actually take?'. Two children took the calculation home and came back the next day with an estimate of three weeks at the snail's pace. The story stayed up on the wall, and a child added a daily counter underneath: 'snail has now walked 7,560 steps'.",
          },
          extension: `Read your group's story aloud at home to a younger sibling, a grandparent, or a cousin. Note one thing they asked you to explain (a big number, a place name, a missing detail). Bring the story and the question back. The class will start the next period with the questions, not the stories themselves. The aim is to notice that numbers are often the part that needs translation when we share them out loud.`,
          writingScaffold: {
            frame: "Once upon a time, in a place where _____ _____ , there were _____ _____ . Each day _____ . After _____ days, _____ .",
            wordBank: "long ago, far away, treasure, kingdom, steps, coins, soldiers, years, days",
          },
          differentiation: {
            goDeeper: "Add a fifth number to your story: a 6-digit number. It has to count something the 5-digit number does not.",
            needsStart: "Use the starter sentence: 'Once upon a time, in a place where 56,789 ___'. Fill in the blank with the group. Then write the next sentence together.",
          },
          evaluationCues: [
            "Watch for: groups who use a big number as a date or code. Push them to use it as a count instead.",
            "Listen for: whether the 1-digit number genuinely has a job in the story, or whether it was forgotten.",
          ],
          letsReviseQs: [],
          misconception: null,
        },
      ],
      conceptCheck: [
        {
          q: "Pick one of these wrongly-commaed numbers: 234,51 or 10,01,51. Fix the comma and write it in words.",
          tests: "Whether children can apply the comma rule and the reading-aloud check together.",
          good: "Writes 23,451 / 'twenty-three thousand four hundred fifty-one' or 1,00,151 / 'one lakh one hundred fifty-one'. Reads aloud cleanly.",
          partial: "Fixes the figure but cannot write the words. Or writes words that do not match the figure (e.g. fixes to 23,451 but writes 'twenty-three lakh').",
        },
      ],
      extension: `Read your group's story aloud at home to a younger sibling, a grandparent, or a cousin. Note one thing they asked you to explain (a big number, a place name, a missing detail). Bring the story and the question back.`,
    },

    {
      id: "s4",
      number: 4,
      title: "Largest and Smallest",
      pages: "pp. 15-17",
      periods: "2 periods",
      icon: "cards",
      concept: "From a small set of digits, you can make many numbers. Arranging them in order shows what each digit's place is doing.",
      preamble: `Three rounds of card-handling, growing in length: 3-digit, then 4-digit, then 5-digit. Children pick digits from a face-down pile and build numbers. The conceptual move is from 'make a number' to 'make the largest possible number from these digits', which forces them to think about which digit deserves the highest place. Round 3 introduces the > symbol for comparing two 5-digit numbers and the awkward case of a leading 0. Do not give the rule. Let children lose a few rounds and figure out why the biggest digit should sit on the left.`,
      thinking: `Three rounds, increasing in length: 3-digit, 4-digit, 5-digit. The cards are the manipulative. Children pick from a face-down pile, build numbers, compare. The conceptual move is from 'making a number' to 'making the largest possible number from these digits', which forces children to think about which digit should sit in the highest place. Don't tell them. Let them lose a few rounds and figure it out.`,
      preconditions: [
        "Number cards (0-9) are sorted into pair-sized piles and face-down on each table before the lesson starts.",
        "Pairs are mixed: do not put two strong number-sense children together.",
        "The leading-zero question (can 0 sit at the front?) is on the board as an open question from Round 1. Do not resolve it before Round 3.",
        "Reading aloud after writing is required. The reading is the check.",
      ],
      activities: [
        {
          id: "a4-1",
          title: "Round 1 - Three Digits, Four Numbers",
          page: "p. 15-16",
          phases: ["Explore"],
          time: "20 min",
          markers: [
            { kind: "go", label: "GO number cards" },
            { kind: "write", label: "WRITE 4 NUMBERS" },
            { kind: "discuss", label: "COMPARE" },
          ],
          summary: "Pick three cards. Make four different 3-digit numbers. Arrange in ascending order.",
          directive: "Do not name the 'biggest digit on the left' rule. Let pairs lose to each other first.",
          priorBelief: null,
          holdRelease: {
            move: "Hold",
            releaseCondition: "The rule comes from the class, not the teacher. Wait until at least two pairs have lost a round and revised.",
          },
          fullGuidance: `Each pair gets a small pile of number cards (0-9) face down. They pick three. With those three digits, they make four different 3-digit numbers and arrange them in ascending order. Then they compare with their partner. Whose largest is bigger? Whose smallest is smaller? Why?`,
          builds: { attitude: [0], skills: [2], knowledge: [4] },
          childSays: [
            { said: "I picked 3, 5, 8. I made 358, 385, 538, 583, 835, 853 - six numbers, not four.", helps: "Take it. Six is more than four. Ask: 'How many different 3-digit numbers can you make from three different digits?' (Six.) The textbook asks for four; the child has done more. That's a discovery, not an error." },
            { said: "I picked 3, 5, 8 - same as my partner. We have the same numbers.", helps: "Ask: do you have them in the same order? Often pairs will have made different fours from the same six. The order is the variable." },
            { said: "I picked 0, 5, 8. Can I make 058?", helps: "Lovely question. 058 is read as 58, a 2-digit number with a leading zero. So yes, you can write it, but no, it's not really 3-digit. Some children will discover that 0 in the hundreds place is fake." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Three or four pairs' largest and smallest. 'Aanya's largest is 853. Vikram's largest is 982. Whose digits made which?'" },
            { label: "Group the ideas", body: "Pull out the digits each child picked. Compare: who got 9? Who got 8? The largest possible number depends on the digits." },
            { label: "Reason together", body: "Ask: 'If you had any three digits, how would you make the largest possible number?' Most children will say 'put the biggest in front'. Test it: 9, 6, 7 - largest? (976.) Smallest? (679.) The class is inventing the rule." },
            { label: "Arriving on the concept", body: "Write on the board: *'To make the largest number, put the biggest digit on the left (highest place). To make the smallest, put the smallest on the left, but watch out for 0.'* The 0-warning is critical and often missed." },
          ],
          classroom: {
            place: "From a Bengaluru classroom",
            story: "Two Grade 5 children in Bengaluru got into an argument over whose 3-digit number was largest. One had picked 9, 0, 4 and made 940. The other had picked 7, 8, 5 and made 875. The first child insisted she had won because her number had a 9. The class voted and most agreed 940 was bigger than 875. One child stayed unconvinced. She said the 8-7-5 felt bigger because there were 'more big digits'. The teacher wrote both views up under 'still figuring out' and they came back to it the next day with the place value chart.",
          },
          extension: null,
          writingScaffold: null,
          differentiation: {
            goDeeper: "From the same three digits, write all six possible 3-digit numbers. Arrange all six in ascending order. Notice the pattern.",
            needsStart: "Start with two of your three cards. Make two 2-digit numbers in order first. Then add the third card.",
          },
          evaluationCues: [
            "Watch for: pairs who put 0 in the hundreds slot and do not flinch. The leading-zero question has not landed.",
            "Listen for: 'more big digits' reasoning. That misconception is named in the section and needs to be surfaced now.",
          ],
          letsReviseQs: ["Q5", "Q6"],
          misconception: {
            label: "Thinking 'more big digits' makes a bigger number, regardless of place.",
            note: "A common Grade 5 confusion. The fix is the place value chart. 9 in the hundreds is 900; 8 in the hundreds is 800. The hundreds digit decides first, then tens, then ones.",
            probe: "Which is bigger: 940 or 875? Why? What if both numbers had the same first digit?",
          },
        },
        {
          id: "a4-2",
          title: "Round 2-3 - Four Digits, Five Digits",
          page: "p. 16",
          phases: ["Explore", "Emerge"],
          time: "25 min",
          markers: [
            { kind: "go", label: "GO number cards" },
            { kind: "write", label: "WRITE NUMBERS" },
            { kind: "discuss", label: "DESCENDING / COMPARE" },
          ],
          summary: "Pick four cards, make three 4-digit numbers in descending order. Then five cards, two 5-digit numbers, compare with > .",
          directive: "Reading aloud is the check. If two numbers look the same, the spoken version will reveal the difference.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Round 2: pick four cards, make three different 4-digit numbers, arrange in descending order. Round 3: pick five cards, make two different 5-digit numbers, compare with the > symbol. The textbook tables on p.16 are where children record. Make sure they read each number aloud as they write it. The reading is the check.`,
          builds: { attitude: [0], skills: [2, 3], knowledge: [0, 4] },
          childSays: [
            { said: "8053 > 5830 > 5038. I checked the first digit each time.", helps: "Brilliant. That IS the rule for comparing. Start from the highest place. Ask: 'What if the first digits are the same?' (Look at the next.) The child has found the algorithm." },
            { said: "10358 and 15308 - which is bigger?", helps: "Both start with 1. Look at the next digit. 0 vs 5. 5 wins. So 15,308 > 10,358. The reasoning is identical to 4-digit comparison; just one place longer." },
            { said: "I can't compare these - they look the same.", helps: "Read both aloud, slowly, with the comma. 'Twenty-three thousand four hundred eight'. 'Twenty-three thousand eight hundred four.' The reading itself reveals the difference." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Two pairs' descending arrangements. 'This pair has 8053 > 5830 > 5038. This pair has 9871 > 7918 > 1879.' Read each one aloud." },
            { label: "Group the ideas", body: "On the board, write the comparison rule the children used. 'Start from the left. Compare. If equal, move right. If different, the bigger digit wins.'" },
            { label: "Reason together", body: "Try a tricky case: 9999 vs 10000. The first has more digits at the front but only four digits total. Children realise: number of digits matters first. 5-digit > 4-digit always." },
            { label: "Arriving on the concept", body: "Write the class rule on the board: *'To compare two numbers: first, count the digits. More digits wins. If the same, compare from the left, place by place.'* This rule will work for the practice problems on p.18 and the Let's Revise on p.20." },
          ],
          classroom: {
            place: "From a Chennai classroom",
            story: "A Grade 5 pair in Chennai picked 0, 0, 1, 5, 3 in Round 3. They argued for ten minutes about whether 00153 was a 5-digit number. One said yes. Five digits, all there. The other said no. Leading zeros didn't count. The teacher asked the class. Most agreed it was 'really' a 3-digit number wearing a costume. The pair then asked if they could re-pick. They were allowed. They picked 0, 0, 1, 5, 3 again (same digits, by chance) and decided to write 51,300 and 53,100 to use the zeros at the back instead.",
          },
          extension: `Take any three phone numbers from your home (your mother's, an uncle's, the family doctor's). For each one, rearrange the ten digits to make the largest 10-digit number and the smallest 10-digit number that does not start with 0. Write all three pairs in your notebook. Notice: how much bigger is 'largest' than 'smallest' in each case?`,
          writingScaffold: {
            frame: "I compared _____ and _____. The first one has _____ digits, the second has _____ digits. The bigger one is _____ because _____.",
            wordBank: "digits, place value, leftmost, compare, descending, ascending, leading zero",
          },
          differentiation: {
            goDeeper: "Make the largest 4-digit number from five digits (use only four of the five). Then make the smallest 5-digit number from the same five. How are the two numbers different?",
            needsStart: "Fall back to arrow cards. Build both numbers side by side. The taller stack is bigger.",
          },
          evaluationCues: [
            "Listen for: do children check the number of digits first, or jump straight to the leftmost digit?",
            "Watch for: 9999 vs 10000 confusion. That is the misconception the section flags; surface it deliberately.",
          ],
          letsReviseQs: ["Q5", "Q6", "Q12"],
          misconception: {
            label: "Thinking 9999 is bigger than 10000 because '9 is bigger than 1'.",
            note: "This is the misconception that the place value chart fixes. Always check the number of digits first. 9999 is 4-digit, 10000 is 5-digit, and 5-digit is always bigger.",
            probe: "Which is bigger: 9999 or 10000? Count the digits in each before you decide.",
          },
        },
      ],
      conceptCheck: [
        {
          q: "From the digits 3, 7, 8, 9 (each used once), what is the largest 4-digit number? What is the smallest? (Q5 from Let's Revise.)",
          tests: "Whether the biggest-on-the-left rule has landed and whether the 0-warning is automatic.",
          good: "Largest 9,873 (digits in descending order); smallest 3,789 (ascending). If 0 is in the digit set, places it second, not first.",
          partial: "Largest correct, smallest places 0 at the front. The leading-zero warning has not landed.",
        },
        {
          q: "Which is bigger: 9,999 or 10,000? Explain how you decided.",
          tests: "Whether the count-the-digits-first rule has displaced the 'big digit wins' instinct.",
          good: "Says 10,000 because it has 5 digits and 9,999 has only 4. Number of digits decides first.",
          partial: "Says 9,999 because '9 is bigger than 1'. The place value rule has not displaced the surface comparison.",
        },
      ],
      extension: `Take any three phone numbers from your home (your mother's, an uncle's, the family doctor's). For each one, rearrange the ten digits to make the largest 10-digit number and the smallest 10-digit number that does not start with 0. Write all three pairs in your notebook. Notice: how much bigger is 'largest' than 'smallest' in each case? This is the same exercise as the one with cards in class, just stretched to ten digits.`,
    },

    {
      id: "s5",
      number: 5,
      title: "How Many Fish, How Many Lakhs",
      pages: "pp. 17-21",
      periods: "2 periods",
      icon: "lakh",
      concept: "Estimation by grouping is a real method, not a guess. The Indian system through ten-thousands and lakhs lets us write any quantity we have to estimate.",
      preamble: `This is where the chapter closes. The Number Hunt asks children to find items in their environment at each scale from 1 to 1,00,000. The 'How Many Fish?' image is the formal estimation task. The 1-lakh-rice-grains challenge asks them to bring an unimaginable quantity to class. The place value chart through lakhs on p.20 is built only after the rice grain conversation, so it lands as named recognition of what children have already done, not as a fresh introduction.`,
      thinking: `This is where the chapter closes. The Number Hunt asks children to find numbers in their environment from 1 up to 1,00,000. The 'How Many Fish?' image is for estimation by grouping. The 1-lakh-rice-grains task asks them to physically bring an unimaginable number to class. By the end, the place value chart on p.20 (Indian system through lakhs) has its full meaning. Don't introduce the chart cold. Let it arrive after the rice grain conversation.`,
      preconditions: [
        "The Section 1 observation diary and the Section 2 'big numbers around me' hunt are back in class. Children draw on them for the Number Hunt.",
        "The school compound or a walkable area near the classroom is available. The Number Hunt is not a desk task.",
        "The rice-grain challenge has been set at least a week in advance. Bottles or bags arrive on the day this section starts.",
        "The place value chart on p.19-20 stays unseen by the class until after the rice grain conversation.",
      ],
      activities: [
        {
          id: "a5-1",
          title: "Number Hunt: 1 to 1,00,000",
          page: "p. 17",
          phases: ["Elaborate"],
          time: "20 min",
          markers: [
            { kind: "walk", label: "WALK CLASSROOM" },
            { kind: "write", label: "WRITE 5 ITEMS" },
            { kind: "discuss", label: "SHARE" },
          ],
          summary: "Find something that is 1, 10, 100, 10,000, and 1,00,000 in number.",
          directive: "Do not help children past 10,000. The struggle is the lesson.",
          priorBelief: null,
          holdRelease: {
            move: "Hold",
            releaseCondition: "If children cannot find 10,000 of anything, leave it open. The unanswered scale becomes tomorrow's question.",
          },
          fullGuidance: `Walk the classroom and the school compound with the children if you have time. They write down five things, one of each scale. 1 (one teacher, one fan, one flag), 10 (ten benches, ten ceiling tiles), 100 (a hundred tiles on the courtyard floor, perhaps), 10,000 (much harder. Leaves on a tree? Hairs on a head?), 1,00,000 (almost certainly not findable in the school. They'll have to imagine).`,
          builds: { attitude: [0, 2], skills: [4], knowledge: [0, 3] },
          childSays: [
            { said: "I can't find 10,000 of anything.", helps: "Sit with this. Ask: 'Where in your life have you seen the number 10,000?' Maybe a phone bill, a salary, a population sign for a small village. Children realise 10,000 is bigger than what fits in a school." },
            { said: "Pages in all our textbooks together - that's about 10,000.", helps: "Lovely estimation. Make them check: how many textbooks, how many pages each, multiply. The estimation IS the activity." },
            { said: "1 lakh - the population of our village.", helps: "Real-life answer. If a child knows their village's or town's population, this is the moment to honour that knowledge. Most populations are 5- or 6-digit numbers." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Sample items children found at each scale. 'For 10: ten ceiling fans. For 100: roughly a hundred tiles. For 10,000: ?? - three of you said leaves on the school neem tree.'" },
            { label: "Group the ideas", body: "Sort: things we can count exactly (10 fans), things we estimated (10,000 leaves), things we guessed (1 lakh anything). The boundary between counting and estimating moves with size." },
            { label: "Reason together", body: "Ask: 'At which size did you stop being able to count?' Most children will say between 100 and 10,000. That boundary is real and useful. It tells you when grouping or estimation has to take over." },
            { label: "Arriving on the concept", body: "Write on the board: *'Up to about 100, we can count. From 1,000 onwards, we have to estimate, group, or trust someone else's count.'* This sets up the rice grain task and the place value chart that follows." },
          ],
          classroom: {
            place: "From a Mumbai classroom",
            story: "A Grade 5 class in Mumbai walked the school compound for the Number Hunt. For 10,000, three children sat under the gulmohar tree and tried to count fallen flowers in a one-square-metre patch. They got to 47 in the patch and started multiplying by the area of the courtyard. They came up with about 9,000 flowers visible at that moment. The class debated whether to round up to 10,000 or keep the estimate at 9,000. They settled on writing both, with the working underneath, and put the page on the noticeboard.",
          },
          extension: null,
          writingScaffold: {
            frame: "For _____ items, I found _____. For _____ items, I had to _____ because I could not _____.",
            wordBank: "count, estimate, group, multiply, scale, guess, sample, patch",
          },
          differentiation: {
            goDeeper: "For 10,000, do not just name the item; estimate it. How many in a small group? How many groups? Multiply.",
            needsStart: "Start with 1 and 10. Walk around and find one of something and ten of something. Then move on.",
          },
          evaluationCues: [
            "Watch for: children who give up at 10,000 versus children who reach for grouping.",
            "Listen for: a child who knows their town's population. That number anchors the lakh.",
          ],
          letsReviseQs: ["Q1", "Q12"],
          misconception: null,
        },
        {
          id: "a5-2",
          title: "Estimating the School of Fish",
          page: "p. 18",
          phases: ["Explore"],
          time: "25 min",
          markers: [
            { kind: "observe", label: "OBSERVE IMAGE" },
            { kind: "discuss", label: "DISCUSS" },
            { kind: "write", label: "WRITE ESTIMATE" },
          ],
          summary: "The image on p.18 has a lot of fish. Children estimate, compare, defend.",
          directive: "The activity is not 'count the fish'. It is 'estimate and explain how you did it'.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `Show the image on p.18. Give children one minute alone with it. Ask them to write a number. Then ask them to share. Listen for *how* they got the number, not what number they got. Group, count one group, multiply. That's the move we want.`,
          builds: { attitude: [1], skills: [4], knowledge: [] },
          childSays: [
            { said: "About 80, because there are 8 rows of about 10.", helps: "Excellent. Make this visible. Ask the child to come up and circle a row of 10 with chalk on the projection. The grouping is the method." },
            { said: "I think 50.", helps: "Ask: 'How did you decide?' If they say 'I just felt it', that's still a method, just a less explicit one. Push: 'Could you check?' (Yes. Circle a small group, count, scale up.)" },
            { said: "I counted exactly. There are 73.", helps: "Take it. Did anyone else count exactly? Compare. If two careful counts disagree by 2 or 3, the exact answer doesn't actually exist. Different visible fish, different counters. Estimation is the only honest answer for a moving school." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "Five children's estimates. 'Aarav: 80. Sanika: 50. Ravi: 73 (counted). Naina: about 100. Pranav: between 60 and 90.'" },
            { label: "Group the ideas", body: "Sort: those who grouped, those who counted, those who guessed. The grouping methods cluster between 60 and 90. The counts cluster around 70. The guesses are wider." },
            { label: "Reason together", body: "Ask: 'Which method gives a tighter answer? Which is faster? Which would work for 1 lakh fish?' Children realise that for very large numbers, only grouping works. Counting is too slow. Guessing is too rough." },
            { label: "Arriving on the concept", body: "Write on the board: *'To estimate a large quantity: count one small group, then multiply by how many groups there are. The answer is approximate, and that is honest mathematics, not a failure to be exact.'* This is the same idea as the school of fish in Section 1, now formalised." },
          ],
          classroom: {
            place: "From a Hyderabad classroom",
            story: "A Grade 5 pair in Hyderabad estimated the fish on p.18 differently. One said 60, the other said 90. They went back and looked at the image together. The child who said 60 had counted the visible front fish. The child who said 90 had estimated the blurry ones in the back as well. They argued about whether the blurry fish counted. The class voted; most said yes, but a few said no, you can't count what you can't see. The teacher wrote on the board: 'estimating means you have to decide what you're counting'. They added the rule to the comparison chart from Round 2.",
          },
          extension: null,
          writingScaffold: {
            frame: "I estimated _____ fish. My method was _____. I counted _____ in one group and there are about _____ groups.",
            wordBank: "estimate, group, count, multiply, rows, columns, visible, blurry, approximate",
          },
          differentiation: {
            goDeeper: "Now estimate the leaves on a tree visible from the classroom window. Same method: count one branch, multiply by branches.",
            needsStart: "Circle 10 fish on the image with your pencil. Count how many circles of 10 you can make. Multiply.",
          },
          evaluationCues: [
            "Listen for: 'about' and 'roughly' in children's answers. Those words signal that estimation is being honoured.",
            "Watch for: a child who insists on the exact count. Push them to compare counts with a neighbour; the disagreement makes the case.",
          ],
          letsReviseQs: [],
          misconception: {
            label: "Treating an estimate as a wrong answer that needs to be corrected.",
            note: "Children who think 'maths is exact' will resist estimation. Honour the estimate as a real answer. Newton estimated the mass of the moon. Astronomers still estimate. Estimation is mathematics, not its absence.",
            probe: "If two people carefully count the fish and get 71 and 73, which one is right?",
          },
        },
        {
          id: "a5-3",
          title: "The Indian Place Value Chart Through Lakhs",
          page: "p. 19-20",
          phases: ["Emerge", "Explain"],
          time: "20 min",
          markers: [
            { kind: "read", label: "READ p.19-20" },
            { kind: "draw", label: "BUILD CHART" },
            { kind: "discuss", label: "DISCUSS" },
          ],
          summary: "The Indian Place Value Chart: ones, tens, hundreds, thousands, ten-thousands, lakhs.",
          directive: "Build the chart together with the class. Do not draw it on the board first.",
          priorBelief: null,
          holdRelease: null,
          fullGuidance: `On the board, write the digits of a familiar 6-digit number, say, the population of a town the children know. Ask them to label each column. Build out: O, T, H, TH, T-TH, L. Then read the textbook chart on p.19-20 and check it against what the class built.`,
          builds: { attitude: [0, 3], skills: [0, 1], knowledge: [0, 1, 2, 3, 4] },
          childSays: [
            { said: "Why is it not just bigger and bigger? Why is the comma between thousands and lakhs?", helps: "Excellent question. The Indian system groups by lakhs because the word 'lakh' exists in our language. International English doesn't have lakh; it groups by thousands and millions. Both work. Different cultures, different groupings." },
            { said: "What comes after lakh?", helps: "Ten lakhs (10,00,000), then crore (1,00,00,000). Show them. Write the number with all the commas. Many will recognise it from advertisements ('1 crore EMI free!')." },
            { said: "10 of one place makes 1 of the next?", helps: "Yes, and this is the key rule. Test it on the chart. 10 ones = 1 ten. 10 tens = 1 hundred. 10 thousands = 1 ten-thousand. 10 ten-thousands = 1 lakh. The pattern is the system." },
          ],
          arriveAt: [
            { label: "Surface what's on the board", body: "The class-built chart, with each column labelled. Compare it to the textbook chart on p.19. Where do they agree? Where does the textbook have more detail (like 'period' rows)?" },
            { label: "Group the ideas", body: "Pull out the rule each child has been using all chapter: 'each step left is ten times bigger'. Some children might say 'the comma marks where lakhs start'. Both are right, two views of the same structure." },
            { label: "Reason together", body: "Take a 6-digit number, for example 5,43,026. Ask: 'What is the 5 worth? What is the 4 worth?' (5 lakh, 40 thousand.) The chart turns reading the number into a structured task: each digit times its place." },
            { label: "Arriving on the concept", body: "Write on the board: *'In the Indian system, the place value chart goes ones, tens, hundreds, thousands, ten-thousands, lakhs. Each step left is 10 times the one before. The commas mark where the thousands and lakhs begin.'* The textbook line on p.20 says the same. Find it together." },
          ],
          classroom: {
            place: "From a Bengaluru classroom",
            story: "A Grade 5 child in Bengaluru asked why his grandmother said '10 lakh' instead of 'a million' when she talked about house prices. The class talked about it. Two children said their grandparents used lakhs and crores; two others said their parents used millions. The teacher wrote both notations on the board side by side: 10,00,000 = 1 million. The class noticed the same number, two ways of grouping. One child added under the chart: 'the number doesn't change, only how we cut it up'. The sentence stayed up for the rest of the term.",
          },
          extension: `The 1-lakh rice-grains challenge from the textbook (p.18 Q2). Each child tries, at home, to bring approximately 1 lakh rice grains to class. The method is in their hands: count one spoonful, multiply, scale. Bring the rice in a clear bottle or bag with a label saying how it was estimated and how confident the child is in the count.`,
          writingScaffold: {
            frame: "The digit _____ in _____ stands for _____ because it is in the _____ place. 10 of the _____ place make 1 of the _____ place.",
            wordBank: "ones, tens, hundreds, thousands, ten-thousands, lakhs, place value, ten times, comma",
          },
          differentiation: {
            goDeeper: "Extend the chart beyond lakhs. What comes after? Write 1 crore in figures with all commas. Read it aloud.",
            needsStart: "Copy the chart from the textbook into your notebook. Label each column with both the Indian name and a number example.",
          },
          evaluationCues: [
            "Listen for: does the child say 'lakh' fluently, or do they substitute 'hundred thousand'?",
            "Watch for: confusion between 10,000 and 1,00,000. Probe with the comma count.",
          ],
          letsReviseQs: ["Q1", "Q7", "Q8", "Q9", "Q10", "Q11"],
          misconception: {
            label: "Confusing 'ten thousand' (10,000) with 'lakh' (1,00,000).",
            note: "Both are 'big numbers' to many children. The fix is the chart and the commas: 10,000 has one comma; 1,00,000 has two. Make children read both aloud, often. The reading is the discriminator.",
            probe: "How many commas does 10,000 have? How many does 1,00,000 have? Read each one aloud.",
          },
        },
      ],
      conceptCheck: [
        {
          q: "In the number 7,60,941, what does the digit 7 stand for? (Q7 from Let's Revise.)",
          tests: "Whether the place value chart through lakhs has landed and whether the child can read place from comma position.",
          good: "Says 7 stands for 7 lakh, that is 7 x 1,00,000 = 7,00,000. Reads the full number aloud.",
          partial: "Says 7 stands for 7, or says 7 x 1,000 because it 'looks like thousands'. The lakh place has not been distinguished from the thousand place.",
        },
        {
          q: "Estimate how many leaves there are on the neem tree in the school compound. Write your method, not just the number.",
          tests: "Whether estimation by grouping has become a working method, not a guess.",
          good: "Counts leaves on one small branch, estimates branches per tree, multiplies. Writes the working alongside the answer. The number is a 4- or 5-digit figure with a comma.",
          partial: "Gives a number with no method, or says 'I cannot count them'. The grouping move has not transferred from the fish image to a real-world quantity.",
        },
      ],
      extension: `The 1-lakh rice-grains challenge from the textbook (p.18 Q2). Each child tries, at home, to bring approximately 1 lakh rice grains to class. The method is in their hands: count one spoonful, multiply, scale. Bring the rice in a clear bottle or bag with a label saying how it was estimated and how confident the child is in the count. On the day rice arrives in class, line up all the bottles. The class compares: which estimate was tightest? Whose 1 lakh looks biggest? This activity is the conceptual close of the chapter, where 'a lakh' stops being a word and becomes a real volume of stuff.`,
    },
  ],

  // Section-level misconception map (chapter-wide)
  misconceptionMap: [
    { misconception: "16,000 read as 'sixteen-thousand-zero-zero-zero'", section: 1, page: "p. 11", probe: "How would you say this number out loud to someone on the phone?" },
    { misconception: "Reading 4,067 as 'four-six-seven' (skipping the zero in tens)", section: 2, page: "p. 14", probe: "If I take away the tens card from this stack, what number do you read? Is the slot empty or full?" },
    { misconception: "Placing the comma every three digits, even in lakhs (e.g. 1,00,0000)", section: 2, page: "p. 14", probe: "Read this number aloud the way your grandparent would say it. Does the comma sit where you took a breath?" },
    { misconception: "Thinking 'more big digits' makes a bigger number, regardless of place", section: 4, page: "p. 15-16", probe: "Which is bigger: 940 or 875? Why? What if both numbers had the same first digit?" },
    { misconception: "Thinking 9999 is bigger than 10000 because '9 is bigger than 1'", section: 4, page: "p. 16", probe: "Which is bigger: 9,999 or 10,000? Count the digits in each before you decide." },
    { misconception: "Treating an estimate as a wrong answer that needs to be corrected", section: 5, page: "p. 18", probe: "If two people carefully count the fish and get 71 and 73, which one is right?" },
    { misconception: "Confusing 'ten thousand' (10,000) with 'lakh' (1,00,000)", section: 5, page: "p. 19-20", probe: "How many commas does 10,000 have? How many does 1,00,000 have? Read each aloud." },
  ],

  letsRevise: [
    {
      q: "Q1",
      tests: "Read 5-digit numbers in words.",
      good: "Reads 73,856 as 'seventy-three thousand eight hundred fifty-six' fluently. Places commas correctly.",
      partial: "Reads 73856 digit-by-digit or as 'seven-three-eight-five-six'. Misses the thousands break. Comma not placed or placed every three digits.",
    },
    {
      q: "Q2",
      tests: "Expanded form of 4- and 5-digit numbers.",
      good: "Writes 97,527 = 90,000 + 7,000 + 500 + 20 + 7. Each piece independent.",
      partial: "Writes 97527 = 9 + 7 + 5 + 2 + 7 (digit-by-digit, ignoring place). Or stops at 9,000 + 7,000 without breaking down the rest.",
    },
    {
      q: "Q3",
      tests: "Reading the number from its expanded form.",
      good: "From 8000 + 50,000 + 5 + 20, builds 58,025. Notices that the pieces don't have to be given in order.",
      partial: "Adds the pieces as written (8000 + 50,000) but loses the smaller pieces. Or writes 8,005,020 (keeps each piece as separate digits).",
    },
    {
      q: "Q5",
      tests: "Forming the largest and smallest 4-digit numbers from given digits.",
      good: "From 3, 7, 8, 9: largest 9,873 (digits in descending order); smallest 3,789 (ascending). Watches out for 0.",
      partial: "Largest correct, smallest puts 0 at the front (e.g. from 5, 6, 8, 0 writes 0568 instead of 5,068). Or makes a 4-digit number that uses repetition.",
    },
    {
      q: "Q6",
      tests: "Largest 4-digit / smallest 5-digit from a 5-digit set.",
      good: "From 5, 7, 8, 2, 1: largest 4-digit 8,752; smallest 5-digit 12,578. Recognises the smallest 5-digit cannot start with 0.",
      partial: "Uses all 5 digits even when asked for 4. Or uses repetition. Or misplaces 0.",
    },
    {
      q: "Q7",
      tests: "Place value of a digit in a 6-digit number.",
      good: "In 7,60,941, says 7 stands for 7 x 1,00,000 = 7,00,000. Picks (a) confidently.",
      partial: "Says 7 stands for 7. Or picks (b) 7 x 1000 because 'it looks like thousands'.",
    },
    {
      q: "Q8",
      tests: "10 of one place equals 1 of the next.",
      good: "10 tens = 1 hundred. 10 thousands = 1 ten-thousand. Reads the chart fluently.",
      partial: "Gets the small ones right (10 tens = 1 hundred) but stumbles on 10 thousands = 1 ten-thousand. Or writes '10,000 thousands = 1 ten-thousand'.",
    },
    {
      q: "Q9",
      tests: "Writing a complex 7-digit number in words.",
      good: "Writes 21,40,789 as 'twenty-one lakh forty thousand seven hundred eighty-nine'. Comma-by-comma reading.",
      partial: "Reads as '21 lakh 40 thousand 789' (informal but correct) or stumbles between thousand and lakh (e.g. 'twenty-one thousand forty lakh').",
    },
    {
      q: "Q10",
      tests: "Building a number from a non-standard expanded form.",
      good: "From 10,00,000 + 80,000 + 300 + 1000 + 20, builds 10,81,320. Reorders pieces by place before adding.",
      partial: "Adds in the order given (10,00,000 + 80,000 = 10,80,000; then 300 added; then 1000 added separately) and gets a confused answer because pieces collide.",
    },
    {
      q: "Q11",
      tests: "Reverse construction: 'I have 11 thousands, 6 hundreds, and 71 ones - what am I?'",
      good: "Notices 71 ones is not 7 tens 1 one - it's 71 ones, which is 7 tens and 1 one. Builds 11,671. Writes expanded form to confirm.",
      partial: "Treats 71 ones as 71 (just adds 71). Gets 11,671 but unclear on why. Or writes 11,000 + 600 + 71 without expanding the 71.",
    },
    {
      q: "Q12",
      tests: "Making 5-digit numbers more than 50,000 from given digits.",
      good: "From 2, 4, 6, 8, 1: writes 86,421 / 84,621 / 82,641. All greater than 50,000 because the first digit is 8 or higher. Recognises that the first digit decides.",
      partial: "Writes some numbers smaller than 50,000 (e.g. 48,621). Doesn't see that the leading digit determines the bracket.",
    },
  ],

  integrativeCallout: {
    q: "Rice-grain lakh",
    title: "Bring approximately 1 lakh rice grains to class",
    note: "The most integrative task in the chapter. A child who arrives with a labelled bottle, a count from a small sample, and a multiplied estimate has used grouping (Section 1), expanded form (Section 2), comparison (Section 4), and the lakh place (Section 5) in a single home task. When the bottles line up at the front, ask: whose estimate is tightest, and how would we even check?",
  },
};
