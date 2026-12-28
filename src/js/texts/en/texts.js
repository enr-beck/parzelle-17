/* Englische Fassung von ../texts.js. Listen müssen gleich lang sein und dieselben Platzhalter enthalten. */
export const TEXTS_EN = {
  start: `<p>Dear New Member,</p>
<p>You are hereby assigned Plot 17. Its condition is deemed <b>overgrown within the meaning of the garden regulations</b>. Your predecessor called it “close to nature”. He is no longer with us. He lives in Bielefeld now.</p>
<p>On the <b>evening of Day 7</b>, an inspection will be carried out by the Chair, Frau Kowalke. It will be verified that:</p>
<ol><li>The hedge is no more than <b>1.25 m</b> high.</li><li>At least <b>16 of the 48 squares</b> are planted or were harvested this week.</li><li>The Midday Quiet (<b>13:00 to 15:00</b>) was disturbed no more than once.</li></ol>`,
  startAgain: `<p>Dear Member, by now known to the files,</p>
<p>Plot 17 is overgrown once more. The committee is at a loss to explain this and has put you down for it as a precaution. This is your week no. {number}.</p>
<p>The following continues to apply: hedge no more than <b>1.25 m</b>, at least <b>16 squares</b> planted, Midday Quiet disturbed no more than once.</p>`,
  incompatibleSave: "Your old saved game no longer fits this version. Please start afresh.",
  amendments: "By amendment, the following also applies this week:",

  extraRules: {
    even: { name: "Tomato Parity", rule: "At the inspection, tomato beds are permitted in even numbers only, with a minimum of two.",
      good: "{n} tomato beds. An even number. I counted in pairs and nobody was left over. How nice for the tomatoes.",
      bad: "Tomato beds: {n}. An even number is required, two or more. Somewhere out here, a tomato is feeling lonely. Breach." },
    red: { name: "Red Thursday", rule: "Red is unwelcome on Thursdays. Neither radishes nor tomatoes may be harvested on Day 4.",
      good: "Nothing red was harvested on Thursday. Thursday is grateful to you. It just will not say so.",
      bad: "Red produce was harvested on Thursday. Number of incidents: {n}. In front of everyone. That is to say, in front of me. Breach." },
    variety: { name: "Proportional Representation", rule: "At the inspection, radishes, lettuces and tomatoes must all be present in the bed at the same time.",
      good: "Radishes, lettuces and tomatoes are in attendance. The vegetables are therefore quorate.",
      bad: "Varieties growing: {n} of three. The vegetables are not quorate. Breach." },
    edge: { name: "Ceremonial Strip", rule: "The six squares on the far right, along the fence, must be fully planted. That is where one sees them best.",
      good: "The strip along the fence is complete. I can see it from my kitchen. Purely by chance.",
      bad: "Squares planted along the fence: {n} of six. I look over there every morning. Every morning. Breach." },
    neighbors: { name: "Separation Order", rule: "Radishes and lettuces may not stand directly next to each other. There was an incident in 1962.",
      good: "Radishes and lettuces are keeping their distance. At last 1962 can rest in peace.",
      loophole: "Radishes and lettuces cannot quarrel if they are not both here. That is … permissible. And a little sad.",
      bad: "Radishes directly next to lettuces. Number of locations: {n}. Did 1962 teach us nothing? Breach." },
    privacy: { name: "Minimum Privacy", rule: "The hedge must be at least {min} m high. The maximum height continues to apply. The committee sees no contradiction in this.",
      good: "High enough for privacy, low enough for good order. You have hit the window. It is ten centimetres wide.",
      bad: "{h} m. One can see in. I do not even want to see in. Now I have to. Breach." },
    cash: { name: "Non-Profit Status", rule: "At the inspection, the cash box may contain no more than €{max}. We are an association, not a corporation.",
      good: "€{n} in the cash box. Modest. That is how the association started out. And that is how it has stayed.",
      loophole: "€{n} in the cash box and a remarkably full basket. Vegetables are not cash. Regrettably, I voted for that myself.",
      bad: "€{n} in the cash box. Beyond a certain sum, one speaks of capital. Breach." },
    watering: { name: "Watering Hours", rule: "Watering is permitted before {to} only. One oversight per week will be tolerated.",
      good: "Watering took place during watering hours. The rain barrel wishes it to be known that it slept well.",
      bad: "Waterings after {to}: {n}. Afternoon water is for emergencies. And for tea. Breach." },
    gifts: { name: "Incorruptibility", rule: "Gifts to the Chair are prohibited this week. Including vegetables. Including kindly meant ones.",
      good: "No gifts. Admirably incorruptible. I had, however, already put out a plate.",
      loophole: "No gifts. The fact that we are both keeping quiet about certain matters does not count as a gift. I looked it up. Twice.",
      bad: "Gifts to the Chair: {n}. Very good ones. Nevertheless. Breach." },
    showBasket: { name: "Compulsory Show Basket", rule: "At the inspection, there must be at least {pieces} vegetables in the basket. The sight of them is good for morale.",
      good: "Items in the show basket: {n}. Morale has risen measurably. By one point.",
      bad: "Items in the show basket: {n}. Required: {pieces}. That is not a show basket. That is a basket. Breach." },
    symmetry: { name: "Symmetry Clause", rule: "At the inspection, the left and right halves of the bed must be planted as mirror images. What counts is the variety, not the size.",
      good: "Left matches right. I stood in the middle and, for the first time in years, felt balanced.",
      loophole: "Nothing is growing on the left, nothing is growing on the right. That is perfectly symmetrical. I had merely pictured it greener.",
      bad: "Left and right do not match. Points of divergence: {n}. I had to tilt my head. It has stayed that way. Breach." },
    greeting: { name: "Compulsory Greeting", rule: "Members shall hold one conversation a day with the Chair at the fence, including on the day of the inspection. The subject is optional.",
      good: "You greeted me every single day. I kept a tally. It is on the refrigerator. For evidentiary purposes.",
      bad: "Days without a greeting: {n}. I was at the fence. I had even prepared a remark about the weather. Breach." },
    afterHours: { name: "Tools-Down Order", rule: "From {from}, all tools are at rest. One final touch per week will be tolerated. Harvesting is permitted, as it is done with one’s bare hands.",
      good: "From {from}, all tools were at rest. The hoe looks refreshed. One can tell by the handle.",
      bad: "Uses of tools after {from}: {n}. Even a watering can has a private life. Breach." },
  },

  controlsTouch: `<div class="keys"><b>Tap</b><span>Walk, use, harvest, talk</span>
<b>Swipe</b><span>Look towards the shed or the fence</span>
<b>Rules</b><span>Association rules and pause. The dots show whether everything is currently in order.</span>
<b>Files</b><span>Folder with all your rulings</span></div>`,
  controls: `<div class="keys"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrows</span><span>Walk</span>
<span><kbd>E</kbd> or click</span><span>Use, harvest, talk</span>
<span><kbd>1</kbd> to <kbd>4</kbd></span><span>Choose a tool (<kbd>3</kbd> again: other seeds)</span>
<span><kbd>R</kbd></span><span>Association rules and pause</span>
<span><kbd>F</kbd></span><span>Folder with all your rulings</span></div>`,
  growing: `<p><b>How to grow vegetables:</b> hoe, sow, water every day, sleep, harvest. Every action with a tool costs 1 energy.</p>`,

  guide: {
    goal: `<p>You have <b>{days} days</b> to make an overgrown plot presentable. On the last day, at {inspection}, Frau Kowalke arrives for the inspection. She will be bringing a clipboard.</p>`,
    growingTitle: "How to Grow Vegetables",
    growing: `<ol class="guide-steps"><li><i data-tool="hoe"></i><span><b>Hoe.</b> Weeds require one pass, brambles require two.</span></li>
<li><i data-tool="seed"></i><span><b>Sow.</b> Seeds cost money. Radishes are quick, tomatoes fetch more.</span></li>
<li><i data-tool="can"></i><span><b>Water,</b> and do so every day. Dry vegetables do not grow overnight.</span></li>
<li><i data-tool="basket"></i><span><b>Harvest,</b> free of charge. Vegetables are sold or given away in the shed.</span></li></ol>
<p>Every action with a tool costs 1 energy and {minutes} minutes. Sleep in the shed and your energy is fully restored by morning. Once a day, the compost gives your seeds a head start at no cost.</p>`,
    rulesTitle: "What Will Be Inspected",
    rules: `<ul class="situation"><li><b>Hedge:</b> no more than {hedge} m. It grows {growth}&nbsp;cm every night, the shears take off {cut}&nbsp;cm.</li>
<li><b>Bed:</b> at least {required} of the {fields} squares are planted or were harvested this week.</li>
<li><b>Midday Quiet:</b> From {from} to {to}, the hoe and the shears are too loud. One lapse will be tolerated.</li>
<li><b>Amendments:</b> Additional rules apply, and they change. They are listed under “Rules”, together with your current standing.</li>
<li><b>Applications:</b> Once a week, for a fee, you may apply for an exemption in the shed. Frau Kowalke approves, rejects or approves something else.</li></ul>
<p><b>The notice</b> goes up every morning and usually changes nothing. On some days, however, it is actually in force, for instance when rain has been approved. That, too, is then listed under “Rules”.</p>`,
    kowalkeTitle: "Frau Kowalke",
    kowalke: `<p>She stands by the fence on the right. One conversation a day and the occasional vegetable will soften her, noise during the Midday Quiet will not. If she is benevolent, she will overlook one breach at the inspection. She would never admit to it.</p>`,
    seasonTitle: "One Week or One Season",
    season: `<p>The single week ends with a ruling. In a season, garden, money and reputation carry over for {weeks} weeks, and new varieties and decorations are added. At formal warning number {warnings}, the plot is gone. Your progress is saved automatically.</p>`,
    controlsTitle: "Controls",
  },

  applications: {
    form: `<p>In the drawer lies a pad of forms with carbon paper. <b>One</b> application per week is permitted. An exemption is valid up to and including the inspection.</p><p>The fee is <b>{fee}</b>. It is charged for the examination, not for the result.</p>`,
    urgent: "This includes an express surcharge. Frau Kowalke is writing faster today. One can tell from the handwriting. She regrets this.",
    kinds: {
      hedge: { name: "Hedge, {n} cm more freedom of expression, temporary", effect: "hedge up to {n}\u00a0m permitted",
        granted: "Approved. The hedge may think a little louder. I have raised the string. It has never been so high up. It is being very brave." },
      squares: { name: "Recognition of {n} squares as scenery", effect: "{n} planted squares suffice",
        granted: "Approved. Until the inspection, the squares are deemed to be scenery. Kindly look moved from time to time." },
      quiet: { name: "Midday Quiet, {n} additional noise", effect: "{n} disturbances permitted",
        granted: "Approved. I shall await the noise in my deckchair. Nothing too original, if you please." },
      even: { name: "Single status for one tomato", effect: "odd numbers permitted, from {n} tomato beds",
        granted: "Approved. Not every tomato need be one of a pair. I used to see that differently. Then I was an odd number myself for a while." },
      red: { name: "Red on a Thursday, in moderation", effect: "{n} red harvests on Day 4 permitted",
        granted: "Approved. Thursday has been informed. It took the news with composure." },
      variety: { name: "Excused absence of one variety", effect: "{n} of the three varieties suffice",
        granted: "Approved. One variety is deemed excused. No doctor’s note is required. I should not know who would write it." },
      edge: { name: "Gaps in the Ceremonial Strip", effect: "{n} of the six squares along the fence suffice",
        granted: "Approved. At breakfast I shall look past the gaps. It will take some getting used to. For the egg as well." },
      neighbors: { name: "Meeting of radishes and lettuces", effect: "{n} points of contact permitted",
        granted: "Approved. Under supervision only. And 1962 is not to be mentioned, please." },
      privacy: { name: "Privacy, {n} cm more transparency", effect: "hedge from {n}\u00a0m permitted",
        granted: "Approved. Should our eyes happen to meet: a nod will do. Mine takes about one second." },
      cash: { name: "Temporary prosperity", effect: "up to {n} in the cash box permitted",
        granted: "Approved. You may be wealthy until the inspection. Kindly do not let it show." },
      watering: { name: "Afternoon watering, on compassionate grounds", effect: "{n} late waterings permitted",
        granted: "Approved. Thirst does not abide by the regulations. I have read them to it." },
      gifts: { name: "Gifts without ulterior motive", effect: "{n} gifts permitted",
        granted: "I have a conflict of interest in this matter. I therefore examined it with particular severity. Approved. The plate is still out." },
      showBasket: { name: "Show basket, partly imaginary", effect: "{n} items in the basket suffice",
        granted: "Approved. I shall imagine the missing vegetables. I shall imagine them very neatly." },
      symmetry: { name: "Artistic licence in the mirror image", effect: "{n} differences between left and right permitted",
        granted: "Approved. My own face is a little sterner on the left than on the right. Nobody has objected so far." },
      greeting: { name: "Walking past in silence, once only", effect: "days on which the greeting may be omitted: {n}",
        granted: "Approved. On that day I shall do the greeting for both of us. I know your lines by now." },
      afterHours: { name: "Overtime for the tools", effect: "{n} uses of tools after hours permitted",
        granted: "Approved. The watering can is to be given time off in lieu. Kindly let it sleep in." },
    },
    rejected: [
      "Rejected. The statement of reasons runs to four pages. In summary: no.",
      "Rejected. The box marked “Reason” had been filled in. That sort of thing arouses suspicion.",
      "Rejected. If I allowed this, everybody would come. Nobody does come. But they might.",
      "Rejected. I read the application twice. The second time, I felt sorry for it.",
      "Rejected. I am unable to refund the fee. It has already settled into the cash box.",
      "Rejected, with regret. The regret is free of charge. Do take it with you.",
    ],
    changed: [
      "In this form, your application could not be approved. In another form, it could. I took the liberty of choosing the other.",
      "The box you wanted is very small on the form. I approved the one next to it. Nobody had ever ticked it before. It was delighted.",
      "Approved. That is, not that. But something. I did not wish to send you away empty-handed.",
      "You applied for one thing. In my assessment, you needed another. My assessment is included in the fee.",
      "The carbon paper had slipped. The association stands by its carbon copies. What it says is what applies.",
      "I approved the spirit of your application. The spirit is mine.",
    ],
    exempt: [
      "That would be a breach. There is, however, an exemption, signed by myself. I have examined the signature. It is genuine.",
      "Impermissible, but approved. Administration knows no lovelier state.",
      "I had already drawn breath. Then I remembered your application. I have kept the breath.",
      "A breach according to the rules. Not according to the files. The files win. I compiled them myself.",
      "Your exemption applies here. I have brought it along, in a clear plastic sleeve. I own two, for special documents.",
      "My pencil was about to write the word “breach”. I showed it the ruling. It apologised.",
    ],
  },

  alreadyTalked: ["Today’s conversation has already been minuted.", "Everything necessary has been said for today. There will be more tomorrow.", "I have already spoken more today than in the whole of March."],

  gift: {
    radish: "Radishes. Small, round, compliant. I shall place them … on file.",
    lettuce: "A lettuce. The head is on straight. One rarely sees that. In lettuces or in members.",
    tomato: "Tomatoes. Home-grown. I must just check something in my eye. Pollen. It is nothing.",
  },
  giftLimit: "I should have to report more than two gifts a day to the Treasurer. And I am also the Treasurer.",

  noise: ["QUIET! It is midday!", "I heard that. And wrote it down.", "§ 7! SECTION SEVEN!", "I am asleep! I have not slept in years, but it is the principle!"],

  fence: ["A fence, 90 cm, spruce, vertical. One senses that somebody has been here with a measuring tape.",
         "Each slat bears a number on the back. None is missing.",
         "Further down, one slat is loose. In this colony, that borders on anarchy."],
  gapAwake: `<p>A loose slat. Behind it, something large and orange gleams beneath a tarpaulin.</p><p>Suddenly Frau Kowalke is standing in front of it. Nobody heard her coming.</p><p>“There is nothing to see here. <b>Nor is there during the Midday Quiet, incidentally</b>, because that is when I keep my eyes closed.”</p>`,
  gapQuiet: `<p>Frau Kowalke is resting. You push the loose slat aside and take a good look.</p><p>Beneath the tarpaulin lies <b>a pumpkin the size of a small car</b>. The limit is 5 kg. It is wearing a hand-knitted hat and a little name tag: “Günther”.</p><p>This could be raised with her. One way or the other.</p>`,
  gapKnown: "Günther has grown since yesterday. The hat is now a snug fit.",

  pumpkinQuestion: "You saw WHAT? … That is not a pumpkin. That is a … privacy screen. A round one.",
  pumpkinFriend: "His name is Günther. I meant to harvest him at four kilos, as per regulations. Then he gave me such a … look. You are the first person I have ever told. If you like, you may read to him on Tuesdays.",
  pumpkinLeverage: "I see. So that is the kind of Seventeen you are. … At the inspection, I shall cough at the appropriate point and turn the page. Once. And not a word to Günther, he is sensitive.",

  reading: {
    morning: "<b>Today is Tuesday.</b> From {from}, Günther will be waiting at the loose slat. He has not said anything, but one can tell.",
    call: "It is Tuesday, past four. I am merely stating it. Loudly.",
    otherDay: "Günther has grown since yesterday. Reading takes place on Tuesdays from {from}, which is to say on day {day}.",
    early: "Günther is already waiting. Reading begins at {from}. He cannot tell the time, but he is practising.",
    late: "Günther is already asleep. He waited until six. Next Tuesday again, from {from}.",
    done: "Günther is still thinking about the chapter. One should not interrupt him.",
    intro: `<p>You slide the loose slat aside. On an upturned bucket lie three books, arranged by size. Günther’s hat is sitting particularly straight today.</p><p>Three paces away, Frau Kowalke is raking a spot where there is nothing to rake.</p><p class="speech">“Do not let me disturb you. I am not listening. A little louder, please.”</p>`,
    books: {
      novel: { name: "The Trail in the Spinach", chapters: [
        `<p>A detective novel. On the night before the prize-giving, a pumpkin named Adalbert vanishes from the Morning Rest colony: forty kilos, unmarried, universally liked. Inspector Thistle finds an empty bed and a door that has been raked from the inside.</p><p>Günther stops growing. He is now only listening.</p><p class="speech">“Forty kilos”, says Frau Kowalke. “He considers that slim.”</p>`,
        `<p>Page 40. Somebody has stepped into the spinach in outdoor shoes, size nine. Inspector Thistle questions the gardener. He wears wellingtons and has an alibi: he was watering. The lettuce confirms this.</p><p>Behind the fence, the raking has stopped.</p><p class="speech">“I know who did it. I shall say nothing. Mind the shoelaces. Now I have said something after all.”</p>`,
        `<p>The treasurer confesses. Unfortunately to something else: in 1962, he planted radishes next to lettuce. Inspector Thistle thanks him for his candour and discovers a pot in his shed. Eighty litres. Freshly scrubbed.</p><p>A hand comes through the slat and turns two pages at once.</p><p class="speech">“There is nothing there. Merely a recipe.”</p><p>Günther’s hat has slipped down over his eyes. He leaves it there.</p>`,
        `<p>A witness saw a wheelbarrow in the night, and in it a very round passenger under a blanket. It was being pushed by the Chair of the colony. In outdoor shoes. Inspector Thistle knocks at her door, three times, at equal intervals. The Chair opens and says: “Adalbert was never …”</p><p>Here the chapter ends.</p><p class="speech">“You cannot possibly leave it like that”, says Frau Kowalke. Then she looks at her watch. “You can. The hour is up. But it is most impolite of the chapter.”</p>`,
        `<p>“… never safe”, says the Chair. After the prize-giving, he was to go into the pot. She did not steal him. She took him along. Inspector Thistle looks at the blanket, the hat, the cushion. Then she closes her notebook.</p><p>The last page is not printed. It has been pasted in, perfectly flush, and written in pencil: “Adalbert was given a place in the morning sun. Nobody filed an objection. The End.”</p><p>It is quiet for a while. Then the raking resumes, very thoroughly.</p><p class="speech">“The original was weaker. It ended with parsley.”</p>` ] },
      bylaws: { name: "The Statutes of 1974", chapters: [
        `<p>§ 1: “The association is an association.” § 2 governs the exceptions. You read in a calm voice and pause after every paragraph, so that it may settle.</p><p>Günther listens like somebody who hopes not to be mentioned.</p><p class="speech">“§ 1 is the most personal one”, says Frau Kowalke.</p>`,
        `<p>§ 3, the one with the chorus. The first time, you read it alone. The second time, somebody behind the fence hums along. The third time there are four voices, and all of them belong to Frau Kowalke.</p><p>Günther does not clap. But a leaf has dropped off, and it sounded appreciative.</p>`,
        `<p>§ 7, Midday Quiet. One reads such things in a whisper. Frau Kowalke whispers the second paragraph along with you, without looking. At “lawnmower”, she pulls Günther’s hat down over his ears. Over the place where she presumes ears.</p><p>After that he is asleep. One can tell because nothing changes.</p>`,
        `<p>§ 14 a is followed by § 14 c. In between, two paper clips are holding three pages together. A note is attached: “Stuck.”</p><p class="speech">“That is due to age”, says Frau Kowalke. “Simply read on. § 14 c is very beautiful. It concerns runner beans.”</p><p>You read about runner beans. Günther looks like somebody who is, for once, not being accused of anything.</p>` ] },
      catalog: { name: "Seed Catalogue, Spring", chapters: [
        `<p>Pages 1 to 20, radishes. “Round, tender, early.” – “Round, crisp, steadfast.” – “Round.” With every entry, Günther sits up a little straighter.</p><p class="speech">“He feels addressed”, says Frau Kowalke. “Read the part with ‘round’ again.”</p>`,
        `<p>The pumpkins, with pictures. “Handy, one and a half kilos, suits every household.” You hold the page up to the slat so that Günther can see.</p><p class="speech">“Not so close”, says Frau Kowalke. “The one on page 34 is his cousin. On his mother’s side. They lost touch when he left the windowsill.”</p>`,
        `<p>Roses. You read: “Number 114. Repeat-flowering, fragrant, also suited to partial shade.” The raking stops.</p><p class="speech">“Number 114 once more, please. Günther did not quite catch it.”</p><p>You read number 114 three more times. Günther catches it a little better each time.</p>`,
        `<p>Finally, the order form: name, address, quantity. The three of you fill it in together. The order is for one packet of meadow flowers, mixed.</p><p class="speech">“Mixed”, says Frau Kowalke. “Then one has no idea what will come up.” She considers this. “Make it two packets.”</p><p>Günther does not sign. He is, however, in favour.</p>` ] },
    },
    memory: {
      once: "You read to Günther once. He still speaks of it. In his own way.",
      several: "You read to Günther {n} times. Each time, I raked the same spot. It is now very tidy.",
      finished: "You read The Trail in the Spinach to the end. Including the last page. You said nothing about the handwriting. Thank you.",
    },
  },

  calls: {
    general: ["Carry on.", "I am only looking. Officially.", "Your hat is crooked. Permissible, but crooked.", "Mhm.", "The bed is at right angles. By and large.", "I am not even here."],
    hedge: ["{h} m. I am saying nothing. I am only writing.", "The hedge now has opinions.", "Above the string, lawlessness begins."],
    beforeQuiet: ["It is almost time for the Midday Quiet. I merely mention it."],
    nice: ["You are doing that beautifully … that is, correctly.", "In case you are thirsty: I have made too much tea. On purpose."],
  },

  hedgeMin: "That is as low as it goes. Under 80 cm it is no longer a hedge, but an insinuation.",

  inspection: {
    opening: [
      "18:00. I hereby open the inspection of Plot 17. Present: myself. And you. We shall proceed point by point.",
      "It is 18:00. I shall now establish that we are quorate. I am quorate. Please walk on my left and breathe normally.",
      "Good evening. This is not a visit. If it were, I should have brought cake. … The cake in my bag is a coincidence. Let us begin.",
      "18:00 precisely. I have been standing at the gate since ten to, but that does not count. Clipboard. Pencil. Posture. If you please.",
      "It is 18:00. Today I am wearing the belt with the tool pouch. Folding rule on the left, confidence on the right. Let us begin.",
      "Good evening. On the way here I resolved to be impartial. It lasted as far as the gate. I shall try again. Good evening.",
      "18:00. The pencil is sharpened, the glasses are polished, the head is empty. That is: clear. I meant clear. Let us begin.",
      "It is 18:00. In case you are nervous: so am I. I have merely filed it better.",
    ],
    hedge: {
      close: [
        "{h} m. Centimetres to spare below the string: {slack}. You like to live dangerously. But you live.",
        "{h} m. That is {slack} cm below the limit. I turned the folding rule round twice. It stands by its statement.",
        "{h} m. That is permissible. It is the sort of permissible that makes me get up in the night to check.",
        "{h} m. Another {slack} cm to go. The hedge knows where the string is. One can see it in its face.",
        "{h} m. Clearance: {slack} cm. A letter would fit in between. I verified it with a letter. It was yours.",
        "{h} m. The string is {slack} cm away. It was holding its breath. I have told it that it may exhale.",
        "{h} m. Remaining: {slack} cm. You cut hedges the way others cut cake: to just short of the plate.",
        "{h} m. Distance: {slack} cm. I used to call that close. Today I call it: with feeling.",
      ],
      good: [
        "{h} m. In order. I measured twice, because I did not want to believe it.",
        "{h} m. A hedge with manners. I nodded to it. Kindly keep that out of the minutes.",
        "{h} m. Straight on top, green underneath. The statutes ask no more, and I ask no more of life.",
        "{h} m. I had set aside a quarter of an hour for this item. Now here we are. Lovely hedge.",
        "{h} m. The hedge kept still while I measured. They only do that for people they like.",
        "{h} m. I estimated the figure from the path and was right. One of us has grown accustomed to the other.",
        "{h} m. I bent down to take the reading and smiled on the way up. The two are connected in time, nothing more.",
        "{h} m. My husband would have had nothing left to trim. He would have fetched the nail scissors all the same.",
      ],
      bare: [
        "{h} m. Permissible. Although we now see a great deal of one another.",
        "{h} m. The basic regulations specify no minimum height. Until now, nobody has had cause to miss one.",
        "{h} m. That is not so much a hedge as a reference to a hedge. But the reference is compliant.",
        "{h} m. The hedgehog can now see over it. He seems a little overwhelmed by the view.",
        "{h} m. I can now watch you having breakfast. I do not. You had marmalade.",
        "{h} m. So low that I had to go down on my knees to measure it. A hedge one bows to. Also acceptable.",
        "{h} m. My deckchair is now visible from your side. I have put out the good cushion.",
        "{h} m. One could shake hands across this hedge. I am merely stating it.",
      ],
      bad: [
        "{h} m. That is not a hedge, that is a tower block with leaves. Breach.",
        "{h} m. I looked up. Up! At a hedge! Breach.",
        "{h} m. The string is not there for decoration. It has feelings, too. Breach.",
        "{h} m. At this height I ought really to be notifying air traffic control. Breach.",
      ],
    },
    bed: {
      good: [
        "{n} of 48 squares. Things are growing where things should grow. Almost everywhere.",
        "{n} of 48 squares. The required third has been achieved. I greeted each square individually, it makes counting easier.",
        "{n} of 48 squares. Somebody has been working here. I can tell from the soil. And from your knees.",
        "{n} of 48 squares. The requirement has been met. The remaining squares are welcome to learn from it.",
        "{n} of 48 squares. I counted only once. That is how far things have gone with us.",
        "{n} of 48 squares. It is not much over, but it is over. That is the attitude that made me Chair.",
        "{n} of 48 squares. All freshly planted. The soil looks as if it has plans.",
        "{n} of 48 squares. That is a third and a little good will. I have noted both.",
      ],
      many: [
        "{n} of 48 squares! That is no longer a garden, that is devotion to duty.",
        "{n} of 48 squares. I had to turn the page while counting. That has never happened to me here before.",
        "{n} of 48 squares. Only {required} were required. Did you sleep at all? I ask purely for the statistics.",
        "{n} of 48 squares. If this catches on, we shall have to raise the ceiling in the statutes. I am already taking a run-up.",
        "{n} of 48 squares. I have brought a second sheet for you. These days I always carry one.",
        "{n} of 48 squares. Earthworm number twelve has requested a transfer here.",
        "{n} of 48 squares. That is more than I have fingers, toes and patience. Very good.",
        "{n} of 48 squares. I read the result aloud. Somebody snuffled in appreciation. Presumably Herr Lehmann.",
      ],
      fresh: [
        "{n} of 48 squares. Most of it was sown conspicuously today. The statutes say “planted”. Regrettably, they do not say since when.",
        "{n} of 48 squares. The soil is still quite flustered. Some of these seeds have not yet been told that they are sown.",
        "{n} of 48 squares, chiefly from today. I do not call that a trick. I call it “within the deadline”, and I am enunciating very clearly.",
        "{n} of 48 squares. There is nothing to see yet, but it is there. Much like my good mood.",
      ],
      bad: [
        "{n} of 48 squares. Required: {required}. The rest is, and I quote my clipboard, “countryside”. Breach.",
        "{n} of 48 squares. There should be {required}. I even looked under the brambles. There were brambles. Breach.",
        "{n} of 48 squares. The words “close to nature” are on the tip of my tongue. I am swallowing them. They taste of dandelion. Breach.",
        "Squares planted: {n} instead of {required}. Your predecessor had no success in Bielefeld either, incidentally. He has a houseplant now. Breach.",
      ],
    },
    quiet: {
      good: [
        "Not a single disturbance of the Midday Quiet. I rested so well that I became concerned.",
        "Midday Quiet: no incidents. On Wednesday I heard a feather drop. A caution was issued. Not to you. To the feather.",
        "No noise between 13:00 and 15:00. It was so quiet that I could hear myself think. It was about you. Nothing serious.",
        "Zero disturbances. I went over the zero twice to make it nice and round.",
        "No disturbance. I woke up once because it was so quiet. Then I went on resting. Out of gratitude.",
        "Midday Quiet: observed. Through my closed eyes I saw you walking on tiptoe. It was charming.",
        "No noise. For the first time in years, the deckchair did not creak. It did not wish to disturb, either, I suppose.",
        "Zero disturbances. I could get used to this. I have already begun.",
      ],
      once: [
        "One disturbance. One is permitted. I was just dreaming of the clubhouse. It had been freshly painted.",
        "One disturbance. The rules allow for it because in 1974 somebody had to sneeze. You have now used up your sneeze.",
        "One disturbance of the Midday Quiet. I was not startled. My tea was startled. Permissible.",
        "It was loud once. Once is allowed. I made a note of it all the same, but in my best handwriting.",
        "One disturbance. I recognised it by its key. You hoe in D minor. Permissible.",
        "One disturbance. It was the blackbird that complained, not I. I referred it to the rules.",
      ],
      bad: [
        "{n} disturbances of the Midday Quiet. I have filed each one separately. With the time. Breach.",
        "{n} disturbances. At the second, I still hoped it was a woodpecker. It was not a woodpecker. Breach.",
        "{n} disturbances of the Midday Quiet. The deckchair and I have talked it over. We are both disappointed. Breach.",
        "Noise during the Midday Quiet, {n} times. I could tap out the rhythm for you. I shall not. But I could. Breach.",
      ],
    },
    impression: {
      empty: [
        "As to the overall impression: it is very … uncluttered.",
        "As to the overall impression: plenty of space. One could grow things here splendidly.",
        "As to the overall impression: the garden is keeping its options open. Every single one of them.",
        "As to the overall impression: it is quickly formed. That, however, is the only thing I have written down about it.",
        "As to the overall impression: cleared up. This is what a garden looks like when it has just breathed out.",
        "As to the overall impression: most of it has presumably been harvested. I imagined the rest. It was standing in very good order.",
        "As to the overall impression: soil. Honest soil. It has nothing to show, but also nothing to hide.",
        "As to the overall impression: there is a great deal of sky in this garden. I have not included it in the count.",
      ],
      rows: [
        "As to the overall impression: rows of a single variety. I need to sit down for a moment. It is the orderliness.",
        "As to the overall impression: one variety per row. One could lay a ruler against it. I have laid a ruler against it. Thank you.",
        "As to the overall impression: rows. Actual rows. I stole a glance at them early this morning and went straight back for another.",
        "As to the overall impression: every vegetable here knows its place. Not many can say that of themselves.",
        "As to the overall impression: rows, and rows again. I left the ruler at home. For the first time. It feels light.",
        "As to the overall impression: one could set a clock by these rows, if clocks were made of vegetables.",
        "As to the overall impression: the last thing to have rows this straight was the multiplication table. And that had fewer leaves.",
        "As to the overall impression: I walked along the rows. Then I walked back again. I had no reason to.",
      ],
      mirrored: [
        "As to the overall impression: laid out in mirror image. My husband would have reached for his spirit level. For joy.",
        "As to the overall impression: the left is the same as the right. I verified it with a hand mirror. Afterwards my hair was in order, too.",
        "As to the overall impression: symmetrical. One does not do that by accident. One does that for somebody who will notice. … I noticed.",
        "As to the overall impression: one could fold this garden down the middle and it would match. Please do not fold it.",
        "As to the overall impression: left equals right. I stood exactly in the middle. One feels very just there.",
      ],
      colorful: [
        "As to the overall impression: radishes, lettuces and tomatoes side by side. Colourful. I mean that as a statement of fact. Not only.",
        "As to the overall impression: all three varieties. It looks like a salad that has not been told yet.",
        "As to the overall impression: red, green, another red. One more colour and I should have had to convene a festivities committee.",
        "As to the overall impression: diverse. Until now I had no box for that word. I have drawn one in.",
        "As to the overall impression: it looks like the cover of a seed catalogue. The front. Not the back, as with Number 9.",
        "As to the overall impression: mixed and yet peaceful. I am considering inviting the vegetables to a meeting.",
        "As to the overall impression: three varieties, no disputes. I have known committees with fewer members that did not manage that.",
        "As to the overall impression: colourful. Since today, incidentally, I have been wearing a colourful button. On the inside. There is no connection.",
      ],
      mono: [
        "As to the overall impression: exclusively {crop}. Consistent. One might also say stubborn. I value both.",
        "As to the overall impression: {crop}. And next to them: {crop}. I completed the minutes using ditto marks.",
        "As to the overall impression: only {crop}. You have made a decision. Most people cannot even manage that with cake.",
        "As to the overall impression: {crop}, as far as the eye can see. It can see as far as the fence. Beyond that, there is me.",
      ],
      normal: [
        "As to the overall impression: one can discern an intention. That is more than can be said for Plot 9.",
        "As to the overall impression: it is a garden. I know that does not sound like much. You have not seen the others.",
        "As to the overall impression: tidy enough to say nothing. Untidy enough to take a look. I took a look.",
        "As to the overall impression: something has been attempted here. I respect that. Within the limits of what is possible. For you.",
        "As to the overall impression: this garden looks as if somebody will be coming back tomorrow. I do not write that often.",
        "As to the overall impression: it seems as if somebody here knows every leaf by name. I do not expect a list. But I would accept one.",
        "As to the overall impression: unmistakably Number 17. That used to be a complaint.",
        "As to the overall impression: I spent a long time looking for the right word. It is written down now. I shall not read it out.",
      ],
    },
    pumpkinQuestion: [
      "The result is regrettable. Do you wish to state for the record why I should not issue a formal warning?",
      "As matters stand, this is heading for a formal warning. You have the last word. It may also be a sentence.",
      "I am about to take out the red form. It is slightly stuck in my bag. Is there anything you wish to say in the meantime?",
    ],
    pumpkinLate: [
      "Günther. … You know about Günther. Well. It has just struck me that one of these pages was illegible to begin with.",
      "How do you know his … Lovely weather today. A gust of wind has just torn a sheet from my clipboard. You felt it, too.",
      "Keep your voice down. He can hear you. … One of these objections may turn out to be an arithmetical error. I am suddenly very bad at arithmetic.",
    ],
    silence: [
      "No objection. That, at least, is correct.",
      "No excuses. I have had that only twice in forty years. It changes nothing. But I noticed.",
      "You stand by it. Upright, even. I shall enter that under “Miscellaneous”. It is the nicest section.",
    ],
  },

  outcomes: {
    exemplary: { stamp: "Exemplary", title: "Commendation",
      text: "The committee finds that there is nothing to find. Plot 17 will henceforth be listed as a model plot. Frau Kowalke smiled briefly while signing. There are no known witnesses." },
    pumpkinGodparent: { stamp: "Exemplary", title: "Commendation with Pumpkin Godparenthood",
      text: "No objections. In addition, and off the record, you are hereby appointed godparent to a certain Günther. Reading time is Tuesdays, 16:00. There will be marble cake." },
    tolerated: { stamp: "Tolerated", title: "Notice of Toleration",
      text: "There has been a breach. At the relevant moment, the Chair had something in her eye. The left one. She asks that this not be construed as affection, though that is not actually prohibited." },
    standoff: { stamp: "Tolerated", title: "Notice of Toleration pursuant to Pumpkin",
      text: "For reasons weighing 312 kg, the objections were not pursued further. Both parties agree to keep silent. The pumpkin was present at the negotiations." },
    warning: { stamp: "Warning", title: "Formal Warning",
      text: "You are hereby issued with your first formal warning. It is to be hung in the shed in a clearly visible position, straight, at the Chair’s eye level (1.58 m). You are strongly advised to repeat the week." },
  },

  certificate: {
    outcomes: {
      exemplary: [
        "I found nothing. I looked twice. The second time was for pleasure.",
        "One could calibrate a ruler against this hedge. I have done so.",
        "Kindly change nothing. Not even by accident.",
      ],
      pumpkinGodparent: [
        "No objections. Tuesday, 16:00. The minutes say no more than that, and neither shall I.",
        "You are a person one can rely upon. I verified this while you were looking elsewhere.",
        "Exemplary. The marble cake is unrelated. Largely.",
      ],
      tolerated: [
        "I had something in my eye. It was roughly the size of the breach.",
        "Tolerated does not mean approved. It means that I happened to be facing the other way.",
        "I have seen the breach, and have decided that it has not seen me.",
      ],
      standoff: [
        "I have nothing to object to. You have nothing to tell. Good evening.",
        "I shall not disclose the grounds for this ruling. I have not disclosed them to myself.",
        "Some matters weigh more than a hedge. Kindly do not ask how much more.",
      ],
      warning: [
        "Kindly hang it straight. I shall be bringing the spirit level.",
        "I am not angry. I am in writing.",
        "Do not take it personally. It merely has your plot on it.",
      ],
    },
    endings: {
      friendship: ["I have read the form three times. There is nothing to be said against it. There is even something to be said for it."],
      deputy: ["Welcome to the committee. Your clipboard has no spring. The spring has to be earned."],
      neighborly: ["One further year. I have entered it in ink."],
      standoff: ["We have agreed to remain silent. It was an excellent conversation."],
      probation: ["Four weeks on probation. I have known people for less time and regretted it for longer."],
    },
  },
};
