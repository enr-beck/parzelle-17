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
      good: [
        "{n} tomato beds. An even number. I counted in pairs and nobody was left over. How nice for the tomatoes.",
        "Tomato beds: {n}. I divided by two and nothing was left over. That sort of thing saves an evening.",
        "{n} tomato beds, all in pairs. I did not disturb them. I merely nodded."],
      bad: [
        "Tomato beds: {n}. An even number is required, two or more. Somewhere out here, a tomato is feeling lonely. Breach.",
        "Tomato beds: {n}. Two, four, six and so forth are permitted. I underlined the “and so forth” specially. Breach.",
        "Tomato beds: {n}. I tried rounding. The statutes do not round. Breach."] },
    red: { name: "Red Thursday", rule: "Red is unwelcome on Thursdays. Neither radishes nor tomatoes may be harvested on Day 4.",
      good: [
        "Nothing red was harvested on Thursday. Thursday is grateful to you. It just will not say so.",
        "No red on Thursday. I myself wore grey, as a precaution.",
        "Thursday passed without red. Only the sunset failed to comply. It will be receiving a letter."],
      bad: [
        "Red produce was harvested on Thursday. Number of incidents: {n}. In front of everyone. That is to say, in front of me. Breach.",
        "Red harvests on Thursday: {n}. The amendment is two lines long. The word “red” is in the first. Breach.",
        "Red harvests on Thursday: {n}. I had briefly hoped to be colour-blind. I am not. Breach."] },
    variety: { name: "Proportional Representation", rule: "At the inspection, radishes, lettuces and tomatoes must all be present in the bed at the same time.",
      good: [
        "Radishes, lettuces and tomatoes are in attendance. The vegetables are therefore quorate.",
        "Three varieties, all present. I called the register. The lettuce nodded. It may have been the wind.",
        "Radishes, lettuces, tomatoes. Proportionality has been preserved. There was not even any need to draw lots."],
      bad: [
        "Varieties growing: {n} of three. The vegetables are not quorate. Breach.",
        "Varieties in attendance: {n} of three. No apologies for absence have been received from the vegetables. Breach.",
        "{n} of three varieties. That is not representation. That is a clique. Breach."] },
    edge: { name: "Ceremonial Strip", rule: "The six squares on the far right, along the fence, must be fully planted. That is where one sees them best.",
      good: [
        "The strip along the fence is complete. I can see it from my kitchen. Purely by chance.",
        "Six of six squares along the fence. This morning I looked at them for the length of two cups of tea. One is customary.",
        "The strip along the fence has no gaps. From my side, it makes the whole association look larger."],
      bad: [
        "Squares planted along the fence: {n} of six. I look over there every morning. Every morning. Breach.",
        "Strip along the fence: {n} of six squares. What it chiefly represents is soil. Breach.",
        "Planted along the fence: {n} of six squares. I have drawn the curtain. I normally do that only in thunderstorms. Breach."] },
    neighbors: { name: "Separation Order", rule: "Radishes and lettuces may not stand directly next to each other. There was an incident in 1962.",
      good: [
        "Radishes and lettuces are keeping their distance. At last 1962 can rest in peace.",
        "There is distance between radishes and lettuces throughout. They greet each other from afar. It is often the best way.",
        "Radishes here, lettuces there. I have measured the peace. It is at least one square wide."],
      loophole: [
        "Radishes and lettuces cannot quarrel if they are not both here. That is … permissible. And a little sad.",
        "No radish next to a lettuce, since at most one of the two has turned up. Family gatherings are resolved in the same manner.",
        "The distance has been observed. It is in fact infinite, one side having failed to appear. Mathematically, that is exemplary."],
      bad: [
        "Radishes directly next to lettuces. Number of locations: {n}. Did 1962 teach us nothing? Breach.",
        "Radishes next to lettuces, places found: {n}. That is exactly how 1962 began. With closeness. Breach.",
        "Radishes and lettuces leaf to leaf, places found: {n}. I asked them to move apart. They have put down roots. Breach."] },
    privacy: { name: "Minimum Privacy", rule: "The hedge must be at least {min} m high. The maximum height continues to apply. The committee sees no contradiction in this.",
      good: [
        "High enough for privacy, low enough for good order. You have hit the window. It is ten centimetres wide.",
        "{h} m. One cannot see in. I tried in three places, to make it official.",
        "{h} m. The privacy screen provides privacy. What I suspect behind it remains my own affair."],
      bad: [
        "{h} m. One can see in. I do not even want to see in. Now I have to. Breach.",
        "{h} m. The requirement is {min} m. The hedgehog looked away as he passed. Out of tact. Breach.",
        "{h} m. That is not privacy, that is an invitation. I accepted it in an official capacity. Breach."] },
    cash: { name: "Non-Profit Status", rule: "At the inspection, the cash box may contain no more than €{max}. We are an association, not a corporation.",
      good: [
        "€{n} in the cash box. Modest. That is how the association started out. And that is how it has stayed.",
        "€{n} in the cash box. I counted twice and sighed once. With relief.",
        "€{n}. That is not a fortune. That is small change with good posture."],
      loophole: [
        "€{n} in the cash box and a remarkably full basket. Vegetables are not cash. Regrettably, I voted for that myself.",
        "€{n} in the cash box. The actual fortune is in the basket and has leaves. There is no column for that. I looked.",
        "€{n} in the cash box. I have seen the basket. The statutes do not see it. One of us will have to give way."],
      bad: [
        "€{n} in the cash box. Beyond a certain sum, one speaks of capital. Breach.",
        "€{n} in the cash box. The limit is €{max}. One could go and do things with the remainder. Breach.",
        "€{n}. The lid of the cash box would no longer close quietly. That is how it starts with corporations, too. Breach."] },
    watering: { name: "Watering Hours", rule: "Watering is permitted before {to} only. One oversight per week will be tolerated.",
      good: [
        "Watering took place during watering hours. The rain barrel wishes it to be known that it slept well.",
        "Watering hours were observed. The watering can has taken up a hobby in the afternoons. It stands.",
        "The afternoon stayed dry, within permitted limits. There are few afternoons of which I can write that."],
      bad: [
        "Waterings after {to}: {n}. Afternoon water is for emergencies. And for tea. Breach.",
        "Waterings after {to}: {n}. Once is an oversight. After that, it is called a habit. Breach.",
        "Waterings after {to}: {n}. I heard the splashing. It sounded lovely. That does not improve matters. Breach."] },
    gifts: { name: "Incorruptibility", rule: "Gifts to the Chair are prohibited this week. Including vegetables. Including kindly meant ones.",
      good: [
        "No gifts. Admirably incorruptible. I had, however, already put out a plate.",
        "Nothing was presented. I looked into my empty apron pocket twice. In an official capacity.",
        "No gifts. For an entire week you gave me nothing, and most attentively."],
      loophole: [
        "No gifts. The fact that we are both keeping quiet about certain matters does not count as a gift. I looked it up. Twice.",
        "No gifts within the meaning of the amendment. No vote was taken on any other meanings.",
        "Nothing was presented. What we both know to be behind the fence is round and not a gift."],
      bad: [
        "Gifts to the Chair: {n}. Very good ones. Nevertheless. Breach.",
        "Gifts to the Chair: {n}. I ate everything so that it would not lie about. There is therefore no evidence. Breach.",
        "Gifts to the Chair: {n}. I ought to have declined. My hands, however, happened to be free. Breach."] },
    showBasket: { name: "Compulsory Show Basket", rule: "At the inspection, there must be at least {pieces} vegetables in the basket. The sight of them is good for morale.",
      good: [
        "Items in the show basket: {n}. Morale has risen measurably. By one point.",
        "Items in the show basket: {n}. I walked around it once. I normally do that only with monuments.",
        "Items in the show basket: {n}. One would like to say “ah”. I said “in order”. It was meant the same way."],
      bad: [
        "Items in the show basket: {n}. Required: {pieces}. That is not a show basket. That is a basket. Breach.",
        "Items in the show basket: {n}. Required: {pieces}. What is chiefly on show is wicker. Breach.",
        "Items in the show basket: {n} instead of {pieces}. Morale looked in and went back to bed. Breach."] },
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
<p>Every action with a tool costs 1 energy and {minutes} minutes. Sleep in the shed and your energy is fully restored by morning. Once a day, the compost gives your seeds a head start at no cost.</p>
<p>Should you prefer things calmer or more pressing, adjust the clock under “Rules” or on the start screen. It stands still during dialogues.</p>`,
    rulesTitle: "What Will Be Inspected",
    rules: `<ul class="situation"><li><b>Hedge:</b> no more than {hedge} m. It grows {growth}&nbsp;cm every night, the shears take off {cut}&nbsp;cm.</li>
<li><b>Bed:</b> at least {required} of the {fields} squares are planted or were harvested this week.</li>
<li><b>Midday Quiet:</b> From {from} to {to}, the hoe and the shears are too loud. One lapse will be tolerated.</li>
<li><b>Amendments:</b> Additional rules apply, and they change. They are listed under “Rules”, together with your current standing.</li>
<li><b>Applications:</b> Once a week, for a fee, you may apply for an exemption in the shed. Frau Kowalke approves, rejects or approves something else.</li>
<li><b>Appeals:</b> A formal warning may be contested once. To do so, one must know what was posted on the board and said at the fence during the week.</li></ul>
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

  appeal: {
    form: `<p><b>One</b> appeal against a formal warning is permitted. It must cite a provision that was posted on the board or spoken at the fence this week. In this association, both have the force of regulations.</p><p><b>Only one</b> of these provisions is quoted correctly. It will turn the warning into a toleration.</p>`,
    verdict: { title: "Ruling of Toleration on Appeal", text: "The formal warning is withdrawn. Everything found wanting remains wanting, but is tolerated with immediate effect. Frau Kowalke punched the holes in the carbon copy of the warning with her own hands and then did not file it. This is without precedent." },
    upheld: [
      "That is … word for word. You read my notices. I had thought only the wind did that. The appeal is upheld.",
      "I have looked it up. You are right. I looked it up again. Nothing had changed. Upheld.",
      "That has no bearing on the matter whatsoever. It is, however, correct. Given the choice, administration prefers what is correct.",
      "You are quoting me against myself. The last person to do so was my husband. He got away with it, too.",
    ],
    dismissed: [
      "Thank you very much indeed for your appeal. It was neatly folded and courteously delivered. It was merely wrong.",
      "I liked your appeal. I should gladly have upheld it. That would, however, require an amendment to reality, and we are out of forms.",
      "With the greatest respect: no. The respect is sincere. So, regrettably, is the no.",
      "It does not say so anywhere. It does sound well, though. I shall put it with the suggestions. The warning stays up in the meantime.",
    ],
    certificate: [
      "There was a breach. Then an appeal was placed on top of it. The appeal was heavier.",
      "I was quoted word for word. The association has no provision against that.",
    ],
    citations: {
      "notices.middle.0": ["The sound of watering must remain recognisable as such.", "The sound of watering must not be recognisable as such."],
      "notices.middle.1": ["Half a garden gnome is permitted per plot.", "One and a half garden gnomes are permitted per plot."],
      "notices.middle.2": ["Visiting bees report to the clubhouse by 10:00.", "Visiting bees report to the clubhouse by noon."],
      "notices.middle.3": ["“Morning” may be used in the morning only, and only once.", "“Morning” may be used all day, but only twice in a row."],
      "notices.middle.4": ["Pumpkins over 5 kg are prohibited without exception.", "Pumpkins over 15 kg are prohibited without exception."],
      "notices.middle.5": ["At night, wheelbarrows are parked with the wheel facing north.", "At night, wheelbarrows are parked with the wheel facing south."],
      "notices.middle.6": ["It is the twelfth earthworm that may be missed.", "It is the twentieth earthworm that may be missed."],
      "notices.middle.7": ["One may talk to plants, provided the plant barely replies.", "One may talk to plants, once the plant has replied."],
      "notices.middle.8": ["Shade cast by clouds must be reported to the committee.", "Shade cast by clouds need not be reported."],
      "notices.middle.9": ["In the matter of the rake, the wall was cautioned.", "In the matter of the rake, the rake was cautioned."],
      "notices.middle.10": ["The smell of bratwurst may cross the boundary if the bratwurst follows.", "The smell of bratwurst may cross the boundary if the bratwurst stays."],
      "notices.middle.11": ["The moles’ decision was posted into Mound 3.", "The moles’ decision was posted into Mound 7."],
      "notices.middle.12": ["A left wellington boot has been found.", "A right wellington boot has been found."],
      "notices.middle.13": ["The compost heap jury consists of one person.", "The compost heap jury consists of three persons."],
      "notices.middle.14": ["Sunflowers turn towards the sun, not towards the Chair.", "Sunflowers turn towards the Chair, not towards the sun."],
      "notices.middle.15": ["Quiet laughter is permitted, giggling must be submitted in writing.", "Giggling is permitted, quiet laughter must be submitted in writing."],
      "notices.middle.16": ["The scarecrow has accepted membership.", "The scarecrow has declined membership."],
      "notices.middle.17": ["Puddles are deemed bodies of water above 40 cm.", "Puddles are deemed bodies of water above 80 cm."],
      "notices.middle.18": ["The association clock is intentionally three minutes fast.", "The association clock is intentionally three minutes slow."],
      "notices.middle.19": ["The previous day’s notice was missing a full stop.", "The previous day’s notice was missing a comma."],
      "notices.middle.20": ["Tall birds in the hedge are requested to sit down.", "Tall birds in the hedge are requested to duck."],
      "notices.middle.21": ["The key to the hook is still being sought.", "The hook for the key is still being sought."],
      "notices.middle.22": ["Water need not be returned after watering.", "Water must be returned after watering."],
      "notices.middle.23": ["The gate squeaks at a higher pitch when opening than when closing.", "The gate squeaks at a higher pitch when closing than when opening."],
      "notices.middle.24": ["Overflight by butterflies has been approved.", "Overflight by butterflies must be applied for."],
      "notices.middle.25": ["Plants need not wear their name tag if they do not wish to.", "Plants must wear their name tag even if they do not wish to."],
      "notices.middle.26": ["The unexplained smell of coffee occurred on Thursday morning.", "The unexplained smell of coffee occurred on Monday morning."],
      "notices.middle.27": ["The dress code no longer applies to slugs.", "The dress code now applies to slugs."],
      "notices.middle.28": ["In the minutes, “unanimously” was replaced by “I”.", "In the minutes, “I” was replaced by “unanimously”."],
      "notices.middle.29": ["Courgettes outside another shed are a change of residence from the third onwards.", "Courgettes outside another shed are a change of residence from the fifth onwards."],
      "notices.middle.30": ["In a hammock, one must appear to be just about to get up.", "In a hammock, one must appear to be fast asleep."],
      "notices.middle.31": ["Outdoor lighting is to be extinguished at full moon.", "Outdoor lighting is to be extinguished at new moon."],
      "notices.middle.32": ["Whistling is permitted up to and including G major.", "Whistling is permitted up to and including A minor."],
      "notices.middle.33": ["The ivy on the clubhouse has reached Window 2.", "The ivy on the clubhouse has reached Window 4."],
      "notices.middle.34": ["The flag is at half-mast because the rope is stuck.", "The flag is at half-mast because of mourning."],
      "notices.middle.35": ["Witnesses are being sought to the fall of a single leaf.", "The owner is being sought of a single fallen leaf."],
      "notices.middle.36": ["No main garden could be proven to exist.", "No front garden could be proven to exist."],
      "notices.middle.37": ["A hovering dragonfly is not parking.", "A hovering dragonfly is deemed to be parking."],
      "notices.middle.38": ["The finder of the marble cake may keep it.", "The finder of the marble cake must hand it in."],
      "notices.middle.39": ["One notice was merely an exercise.", "One notice was merely decorative."],
      "notices.middle.40": ["Wanderlust is to be handed in at the gate.", "Homesickness is to be handed in at the gate."],
      "notices.middle.41": ["There was complete silence on Wednesday at 14:10.", "There was complete silence on Wednesday at 16:10."],
      "notices.last.0": ["Sturdy footwear is requested for the inspection.", "Slippers are requested for the inspection."],
      "notices.last.1": ["The clipboard was oiled before the inspection.", "The clipboard was swept before the inspection."],
      "notices.last.2": ["Spectators are not admitted, except for the hedgehog.", "Spectators are admitted, except for the hedgehog."],
      "notices.last.3": ["One need only bring a plot to the inspection.", "One need only bring a clipboard to the inspection."],
      "notices.last.4": ["The weather was informed of the inspection in writing.", "The weather was informed of the inspection verbally."],
      "notices.last.5": ["No flowers, please, unless they are growing there.", "No flowers, please, even if they are growing there."],
      "notices.last.6": ["The pencil and the eraser are signs of good will.", "The pencil and the eraser are items of evidence."],
      "notices.last.7": ["The inspection is not a threat, it is a date.", "The inspection is not a date, it is a threat."],
      "talks.middle.2": ["Under the statutes of 1974, beds are to be tended with joy.", "Under the statutes of 1974, beds are to be tended with caution."],
      "talks.middle.4": ["Frau Kowalke’s marble cake has twelve slices.", "Frau Kowalke’s marble cake has eight slices."],
      "talks.middle.5": ["Four millimetres of rain had been approved.", "Six millimetres of rain had been approved."],
      "talks.middle.16": ["There was one vote against when the Chair was elected.", "There were three votes against when the Chair was elected."],
      "talks.middle.20": ["The hedgehog is already the fourth Herr Lehmann.", "The hedgehog is already the second Herr Lehmann."],
      "talks.middle.21": ["A tool shed of 1987 was approved retroactively.", "A tool shed of 1987 was demolished retroactively."],
      "talks.middle.22": ["The Chair never has appointments on Tuesdays at four.", "The Chair never has appointments on Fridays at four."],
      "talks.middle.24": ["First names were applied for in 1981.", "First names were adopted in 1981."],
      "talks.middle.25": ["The rainbow appeared with six colours.", "The rainbow appeared with five colours."],
      "talks.middle.27": ["The Chair’s pencil still weighs four grams.", "The Chair’s pencil still weighs nine grams."],
      "talks.middle.30": ["The tap by the path drips nineteen times a minute.", "The tap by the path drips ninety times a minute."],
      "talks.middle.36": ["After eleven minutes without notes, a note was made.", "After eleven hours without notes, a note was made."],
      "talks.middle.40": ["The word “cosy” does not occur in the statutes.", "The word “courgette” does not occur in the statutes."],
      "talks.middle.41": ["There are nine hundred and twelve daisies on the lawn.", "There are nine hundred and twenty daisies on the lawn."],
      "talks.last.2": ["The inspection route measures four hundred paces.", "The inspection route measures forty paces."],
      "talks.last.4": ["Three stern sentences have been prepared for the inspection.", "Ten stern sentences have been prepared for the inspection."],
      "talks.last.5": ["The Chair’s umbrella is sufficient for one and a half persons.", "The Chair’s umbrella is sufficient for three persons."],
    },
  },

  alreadyTalked: ["Today’s conversation has already been minuted.", "Everything necessary has been said for today. There will be more tomorrow.", "I have already spoken more today than in the whole of March.",
    "No more today. I must first file what has been said.",
    "One conversation a day. Otherwise one grows used to it.",
    "We have already had ours today. It was nice. More would be reckless."],

  gift: {
    radish: [
      "Radishes. Small, round, compliant. I shall place them … on file.",
      "A radish. It has the colour of a reprimand and the character of a compliment. Thank you.",
      "Round, red, sharp. Two of those also appear in my reference from 1974.",
      "A radish. I shall not bite into it until you have gone. It crunches so personally."],
    lettuce: [
      "A lettuce. The head is on straight. One rarely sees that. In lettuces or in members.",
      "A lettuce. I shall count the leaves later. At home. To music.",
      "A head of lettuce. It looks as though it has been listening. One cannot say that of every head.",
      "Lettuce. That is enough for two plates. I merely mention the quantity."],
    tomato: [
      "Tomatoes. Home-grown. I must just check something in my eye. Pollen. It is nothing.",
      "A tomato. It is still warm from the sun. I am only holding it for a moment. For inspection purposes.",
      "A tomato. It seems almost a pity to file it.",
      "So red. And nobody told me. … I mean the tomato. It might have made an appointment."],
  },
  giftLimit: [
    "I should have to report more than two gifts a day to the Treasurer. And I am also the Treasurer.",
    "Two a day. A third gift would already constitute a relationship. We do not have the form for that.",
    "I have been given quite enough for today. I hardly know where to put my face."],

  noise: ["QUIET! It is midday!", "I heard that. And wrote it down.", "§ 7! SECTION SEVEN!", "I am asleep! I have not slept in years, but it is the principle!",
    "Noted. With the time. And an exclamation mark.",
    "That was no woodpecker!",
    "The deckchair trembled!",
    "MID-DAY QUI-ET! Four syllables!"],

  fence: ["A fence, 90 cm, spruce, vertical. One senses that somebody has been here with a measuring tape.",
         "Each slat bears a number on the back. None is missing.",
         "Further down, one slat is loose. In this colony, that borders on anarchy.",
    "Exactly one pencil fits between the slats. There is one in there.",
    "The fence has recently been dusted.",
    "At eye level, the wood is a little shinier than elsewhere. At 1.58 m."],
  gapAwake: [
    `<p>A loose slat. Behind it, something large and orange gleams beneath a tarpaulin.</p><p>Suddenly Frau Kowalke is standing in front of it. Nobody heard her coming.</p><p>“There is nothing to see here. <b>Nor is there during the Midday Quiet, incidentally</b>, because that is when I keep my eyes closed.”</p>`,
    "<p>You bend down to the loose slat. Something orange comes into view, then something floral. The floral part is an apron.</p><p>“One is not looking in here at present”, says Frau Kowalke. “<b>Between 13:00 and 15:00, admittedly, I should be unable to prevent it.</b> That is when I rest.”</p>",
    "<p>The slat can be moved by precisely two fingers’ breadth. Behind it: a tarpaulin, a curve, a clearing of the throat.</p><p>“That is an association secret”, says Frau Kowalke. “It is guarded around the clock. <b>Except during the Midday Quiet.</b> I ought not to have said that.”</p>"],
  gapQuiet: [
    `<p>Frau Kowalke is resting. You push the loose slat aside and take a good look.</p><p>Beneath the tarpaulin lies <b>a pumpkin the size of a small car</b>. The limit is 5 kg. It is wearing a hand-knitted hat and a little name tag: “Günther”.</p><p>This could be raised with her. One way or the other.</p>`,
    "<p>Steady breathing can be heard from the deckchair. You push the loose slat aside. The tarpaulin is hanging slightly askew.</p><p>Beneath it rests, equally steadily, <b>a pumpkin as large as a small car</b>. The limit is 5 kg. Its hat is hand-knitted, and the little name tag reads “Günther”.</p><p>One could raise this with Frau Kowalke. Kindly, or otherwise.</p>"],
  gapKnown: [
    "Günther has grown since yesterday. The hat is now a snug fit.",
    "Günther is lying there just as he was yesterday, only more so.",
    "Somebody has polished Günther’s name tag. He is acting as if nothing had happened."],

  pumpkinQuestion: [
    "You saw WHAT? … That is not a pumpkin. That is a … privacy screen. A round one.",
    "Through the slat. I see. … Then you saw a ball. A very calm ball. With a stalk.",
    "A pumpkin? Here? I should have to know about that. … I do know about that. Kindly lower your voice."],
  pumpkinFriend: [
    "His name is Günther. I meant to harvest him at four kilos, as per regulations. Then he gave me such a … look. You are the first person I have ever told. If you like, you may read to him on Tuesdays.",
    "No one? Not even the District Association? … His name is Günther. At four kilos, he was meant for the pot. I already had the lid in my hand. On Tuesdays I read to him. You might do so as well. He likes voices.",
    "That was nicely put. I have not written it down only because nobody must read it. His name is Günther. At four kilos, I ought to have harvested him. So I mislaid the scales. Should you wish to read to him on a Tuesday: he is free."],
  pumpkinLeverage: [
    "I see. So that is the kind of Seventeen you are. … At the inspection, I shall cough at the appropriate point and turn the page. Once. And not a word to Günther, he is sensitive.",
    "You are quoting my own section at me. Correctly, I regret to say. … Very well. At the inspection, I shall be seized by a cough at one point. At one. After that, the page will have been turned. And you have never seen Günther.",
    "I see. I had already put the kettle on. I shall drink it by myself, then. … At the inspection, I shall cough and skip a page. Precisely one. And Günther will not be told that he was a price."],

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
    general: ["Carry on.", "I am only looking. Officially.", "Your hat is crooked. Permissible, but crooked.", "Mhm.", "The bed is at right angles. By and large.", "I am not even here.",
      "I am only counting the clouds. Yours included.",
      "You are permitted to stand up straight now and then.",
      "There was a butterfly. It was in a hurry.",
      "Pencil sharpened. For information only.",
      "I am only raking the path. For the third time.",
      "Pretend that I am a shrub.",
      "I saw that. It was nothing. I saw it.",
      "Interesting. I shall say no more about it."],
    hedge: ["{h} m. I am saying nothing. I am only writing.", "The hedge now has opinions.", "Above the string, lawlessness begins.",
      "{h} m. The string is weeping.",
      "All I can see of you now is the hat.",
      "{h} m. That is not growth, that is ambition.",
      "The hedge has just towered over me. Deliberately."],
    beforeQuiet: ["It is almost time for the Midday Quiet. I merely mention it.",
      "I am now slowly unfolding the deckchair.",
      "A few more minutes of noise. Use them wisely.",
      "The hoe will want to lie down shortly. So shall I."],
    nice: ["You are doing that beautifully … that is, correctly.", "In case you are thirsty: I have made too much tea. On purpose.",
      "I have a slice of cake left over. Purely arithmetically.",
      "You are here four minutes earlier than usual. How nice.",
      "Do not let me disturb you. I like standing here.",
      "The garden looks like you today. That was praise.",
      "When you hum, I do not hum along. Only inwardly."],
  },

  hedgeMin: [
    "That is as low as it goes. Under 80 cm it is no longer a hedge, but an insinuation.",
    "80 cm. Below that, the lawn begins. Legally speaking."],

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
      text: [
        "The committee finds that there is nothing to find. Plot 17 will henceforth be listed as a model plot. Frau Kowalke smiled briefly while signing. There are no known witnesses.",
        "There is nothing to report. The committee has examined the nothing, found it genuine and filed it in triplicate. One copy now hangs in Frau Kowalke’s kitchen.",
        "Plot 17 complies with the regulations. This came as a surprise to the regulations. Frau Kowalke had a quiet word with them, after which they were all right.",
        "No objections. The Chair took the red pencil home again unsharpened. On the way, she gave it away."] },
    pumpkinGodparent: { stamp: "Exemplary", title: "Commendation with Pumpkin Godparenthood",
      text: [
        "No objections. In addition, and off the record, you are hereby appointed godparent to a certain Günther. Reading time is Tuesdays, 16:00. There will be marble cake.",
        "No objections. In addition, you receive a godparenthood that does not exist, for a pumpkin that does not exist. His name is Günther and he is looking forward to Tuesday, 16:00.",
        "The garden is in order. Behind the fence, this was received with relief. The godparent’s certificate is knitted and fits any medium-sized head.",
        "No objections. The committee entrusts you with the godparenthood of Günther. The duties: reading aloud, keeping silent, occasionally straightening the hat."] },
    tolerated: { stamp: "Tolerated", title: "Notice of Toleration",
      text: [
        "There has been a breach. At the relevant moment, the Chair had something in her eye. The left one. She asks that this not be construed as affection, though that is not actually prohibited.",
        "There has been a breach. It was duly noted and then, after brief reflection, handed back. Frau Kowalke does not wish to be asked about it.",
        "There has been a breach. At the relevant line, the pencil was blunt. The committee owns three sharpeners. None could be found.",
        "There has been a breach. At that precise moment, the Chair was identifying a bird. It was a blackbird. Around here it is always a blackbird."] },
    standoff: { stamp: "Tolerated", title: "Notice of Toleration pursuant to Pumpkin",
      text: [
        "For reasons weighing 312 kg, the objections were not pursued further. Both parties agree to keep silent. The pumpkin was present at the negotiations.",
        "The inspection was concluded on grounds that wear a hat. Frau Kowalke coughed, turned the page and coughed again. The second cough was genuine.",
        "No formal warning will be issued. Nor will anyone look any further, least of all behind the fence. This ruling will not destroy itself. Kindly assist it.",
        "Both parties have seen something. Both parties have seen nothing. The committee calls this a balance. It weighs 312 kg and is orange."] },
    warning: { stamp: "Warning", title: "Formal Warning",
      text: [
        "You are hereby issued with your first formal warning. It is to be hung in the shed in a clearly visible position, straight, at the Chair’s eye level (1.58 m). You are strongly advised to repeat the week.",
        "You are hereby issued with a formal warning. The paper has a watermark and a margin, for bad news, too, is entitled to a margin. A fresh week is advised. Frau Kowalke has already opened the file.",
        "A formal warning is hereby issued. Frau Kowalke copied it out three times until the handwriting looked stern enough. It is to be hung straight. The shed is not straight, but that is a separate matter.",
        "Plot 17 is hereby formally warned. The committee regrets this and has enclosed its regret. It is on squared paper. You are welcome to try again next week."] },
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
