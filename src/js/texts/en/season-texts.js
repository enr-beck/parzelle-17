/* Englische Fassung von ../season-texts.js: nur die Texte. Bilder, Bedingungen und Punkte kommen aus der deutschen Datei.
   Reihenfolge und Länge der Listen müssen genau übereinstimmen. */
export const SEASON_TEXTS_EN = {
  start: `<p>Dear New Member,</p>
<p>You are hereby assigned Plot 17 for <b>one season of eight weeks</b>. Whatever you plant will stay. So will the hedge. So will the impression you make.</p>
<p>Every week ends on the <b>evening of Day 7</b> with an inspection by the Chair, Frau Kowalke. It will be verified that:</p>
<ol><li>The hedge is no more than <b>1.25 m</b> high.</li><li>At least <b>16 of the 48 squares</b> are planted. Planted means <b>sown during the current week</b>.</li><li>The Midday Quiet (<b>13:00 to 15:00</b>) was disturbed no more than once.</li></ol>
<p>After the <b>third formal warning</b>, the plot is gone. No amendments apply in Week 1. The committee calls this a grace period. The hedge is not familiar with the term.</p>`,

  newAmendment: "new",
  expired: "The amendment “{name}” has expired. It was seen off with a minute’s silence. The minute lasted forty seconds.",
  transition: {
    weeds: "Empty squares overgrown at the turn of the week: {n}. The weeds are citing customary law.",
    gnome: "All around the half gnome, the ground has stayed clear. He was watching the entire time.",
    carriedOver: "Plants left in the bed from last week (marked with a pennant): {n}. You may harvest them, but they no longer count as “planted”.",
    subsidy: "Your cash box has been topped up to €{n}. This is the seed subsidy, not pity. Pity requires a separate application.",
    decor: "<b>New: decorations</b> (key 5). Flowerpots are permitted with immediate effect, on bare soil and on the lawn. Frau Kowalke notices such things. Frau Kowalke notices everything.",
    donationBox: "There is now a <b>donation tin</b> in the shed. It is labelled “Clubhouse, Miscellaneous”. The association put it there. The association wears glasses and a bun.",
  },
  weekChange: {
    2: "The grace period has expired. The committee met again last night. It was present in full, sat in a deckchair and adopted an amendment.",
    3: "The committee has met again and is developing a taste for it. There are now two amendments. They have been introduced to one another.",
  },

  verdicts: {
    exemplary: [
      "The committee finds that there is nothing to find. The minutes of this inspection are the shortest since the association was founded. They are being framed.",
      "Once again, no objections. Frau Kowalke turned the clipboard over twice to be on the safe side. There was nothing on the back either.",
      "Nothing again. The Chair has filed the matter under “Habit”. Until now, that folder existed only for the hedgehog.",
    ],
    pumpkinGodparent: [
      "No objections. Off the record, you are to be informed that a certain Günther followed the inspection attentively and is satisfied.",
      "No objections. Günther sends his regards. He would also like to know how Tuesday’s book ends.",
      "No objections. The Chair notes that two of the three present smiled today. The third is a pumpkin.",
    ],
    tolerated: [
      "There has been a breach. At the relevant moment, the Chair had something in her eye. The left one. Her goodwill is thereby exhausted for the time being.",
      "There has been a breach. This time it was the right eye. You are advised that the Chair has no further eyes.",
      "There has been a breach. The Chair saw it, took a deep breath and talked about the weather. There was no weather.",
    ],
    standoff: [
      "For reasons weighing 312 kg, the objections were not pursued further. Frau Kowalke coughed and turned the page. Once, as agreed. <b>That makes you even. She will not cough a second time.</b>",
    ],
    warning: [
      "You are hereby issued with your <b>first formal warning</b>. It is to be hung in the shed, straight, at the Chair’s eye level (1.58 m). Two more, and Plot 17 will be reassigned.",
      "You are hereby issued with your <b>second formal warning</b>. Please hang it next to the first, evenly spaced. There is no room on that wall for a third. Nor in the association.",
      "You are hereby issued with your <b>third formal warning</b>. Frau Kowalke wrote it out twice, because a drop had fallen on the first version. Rain, she says. It had not been raining.",
    ],
  },
  warningTitles: ["First Formal Warning", "Second Formal Warning", "Third Formal Warning"],
  leniency: "Your relations with Frau Kowalke have suffered measurably as a result.",

  outlook: {
    1: "P.S.: There is a table in the clubhouse that will need to be discussed next week. I merely bring it to your attention. It is a very ordinary table.",
    2: "P.S.: A letter has arrived from the District Association. I have not opened it yet. It is lying there, looking decidedly official.",
    3: "P.S.: Five weeks until the Grand Inspection. I have done the sums. He does not fit through the gate.",
  },

  unlock: {
    title: "Privilege pursuant to § 21",
    text: "<p>For an inspection without a formal warning, you are entitled to <b>one</b> privilege. The application not chosen is deemed withdrawn and will not be mentioned again for the rest of the season.</p>",
    carrot: "Carrots grow downwards and bother nobody in the process. The committee wishes that were true of more members.",
    zucchini: "Courgettes do not stop. The association accepts no liability for the quantity.",
    pea: "Peas leave the soil better than they found it. Frau Kowalke has underlined that.",
    gnome: "Half a gnome is permitted per plot. The upper half will be supplied. The lower half is on Plot 9.",
    hedgehogHouse: "Quarters for Herr Lehmann. With a name plate, so that his post arrives.",
    bench: "A bench for two. No reason need be given for the second seat.",
  },

  decor: {
    pot: { shout: "A flowerpot. One. I have three. I say this without ulterior motive.", look: "A geranium. It is standing to attention. One feels the urge to tell it “at ease”." },
    gnome: { shout: "Half a gnome. Exactly the permitted amount. It quite warms the statutes of my heart.", look: "The half gnome gazes ahead with resolve. From the belt down, he is a matter of trust." },
    hedgehogHouse: { shout: "For Herr Lehmann? With a name plate? … I have pollen in my eye.", look: "Two crumbs of marble cake are missing inside. Herr Lehmann does not receive visitors during the day." },
    bench: { shout: "A bench. With two seats. I only notice because I can count.", look: "You have already sat down today. The bench needs a rest now, too." },
  },
  benchBreak: "You are sitting. Beyond the fence, somebody moves a deckchair three centimetres closer.",
  design: {
    none: "As to the decoration: there is none. That is not a breach. It is just a little quiet here.",
    some: "As to the decoration: somebody has put something here that nobody asked for. I do not know which column that belongs in. I have written “lovely”.",
    many: "As to the decoration: I walked past twice today, although once would have sufficed. One of those times was private.",
    row: "Three pots in a row. The spacing is correct. I also have three at home. They ought to get along.",
  },
  limit: "Under the statutes, no further closeness is provided for in Week {week}.",

  gift: {
    carrot: "A carrot. Straight as a die. I own rulers that are more crooked.",
    zucchini: "A courgette. Thank you. I shall put it with the others. There are always others.",
    pea: "A pea. You have presented me with a single pea. I shall have to … keep it.",
  },

  donation: {
    before: "<p>A tin with a slot and a padlock. It is labelled “Clubhouse, Miscellaneous”. Below that, in smaller letters: “Will be counted.”</p>",
    table: "<p>Somebody has pasted over the label: <b>“Table Fund. Target: €{target}.”</b> The table in the clubhouse is to be preserved, including a certain spot.</p>",
    reached: "<p>There is a new note on the tin: “Target reached. The table stays.” Further donations go to the clubhouse. It is in urgent need of clipboards.</p>",
    goalThanks: "The Table Fund is full. Over by the fence, somebody is polishing her glasses for a very long time.",
    thanks: "€{n} donated. The tin rattles appreciatively.",
  },

  monday: {
    good: [
      { says: "Your report from yesterday was empty. I looked at it again in the evening. It was still empty. One does not get used to it.",
        answers: [
          { t: "Shall I do something wrong next time?", a: "Nothing major. A crooked lettuce, perhaps." },
          { t: "I’m glad to hear it.", a: "I am not. That is, I am. But I have nothing to file." },
          { t: "Then you could stop doing inspections.", a: "And what would I do on Sundays at six o’clock?" } ] },
      { says: "Good morning, Seventeen. I praised you last night. Out loud. Nobody was there, but I wanted to hear it once.",
        answers: [
          { t: "How did it sound?", a: "Unpractised. I am working on it." },
          { t: "You are welcome to repeat it.", a: "Once a quarter. It ought to remain something special." },
          { t: "Talking to yourself, then.", a: "I call it a committee meeting." } ] },
    ],
    tolerated: [
      { says: "My eye is in order again. I can now see everything. I merely mention it.",
        answers: [
          { t: "Thank you for yesterday.", a: "I do not know what you are talking about. You are welcome." },
          { t: "It won’t happen again.", a: "That is what the hedge of 1986 said." },
          { t: "Perhaps you need new glasses.", a: "These glasses saved your file yesterday." } ] },
      { says: "Since yesterday I have been keeping silent about your breach without interruption. It is exhausting. I have eaten cake against it twice.",
        answers: [
          { t: "Did it help?", a: "Not against the silence. Against the cake, yes." },
          { t: "I’ll make it up to you.", a: "Start on the left. That is where I look first." },
          { t: "It wasn’t that bad.", a: "You see, now I have to start keeping silent all over again." } ] },
    ],
    warning: [
      { says: "Is the warning up? Straight? … Good. I used very nice paper for it, by the way.",
        answers: [
          { t: "I noticed at once.", a: "A hundred and twenty grams. I normally keep that for Christmas." },
          { t: "This week will be better.", a: "I have already made a note of that. In pencil. Turn it into ink." },
          { t: "I thought it was unfair.", a: "You may lodge an appeal. With me. I shall then reject it." } ] },
      { says: "I took your file home with me yesterday. It lay on the kitchen table looking unhappy.",
        answers: [
          { t: "The file, or you?", a: "It was a small table. It was hard to tell us apart." },
          { t: "What can I do?", a: "Sow, trim, keep quiet. In that order. I shall keep my pencils crossed for you." },
          { t: "Perhaps gardening isn’t for me.", a: "That is decided here by three formal warnings, not by you. Carry on." } ] },
    ],
  },

  scenes: {
    1: {
      title: "Two Millimetres",
      pages: [
        { text: `<p>Half past seven. You are about to put out the light when there is a knock at the shed. Three knocks, evenly spaced.</p><p class="speech">“Kowalke. This is an official matter. Your shed is leaning. Two millimetres. To the left.”</p>` },
        { text: `<p>She is holding a spirit level, its wooden edges worn smooth by use.</p><p class="speech">“I shall leave the instrument with you until tomorrow. Against a receipt. It belonged to my husband. He is deceased. The spirit level is not.”</p>` },
        { text: `<p>She is holding a spirit level, its wooden edges worn smooth by use. She is holding it very level.</p><p class="speech">“It was my husband’s. The one for holidays. It has been to Büsum twice, and on both occasions the sea was crooked. … Otherwise it just lies about. Perfectly straight, I grant you. But about.”</p>` },
      ],
      answers: [
        { t: "Would you like to come in for a moment?", a: "I do not enter sheds. It might be mistaken for a visit. I shall remain on the threshold. The threshold is neutral." },
        { t: "Will you tell me about him?", a: "He never hung a picture until the wall was straight. We had very few pictures. … It was a lovely wall." },
        { t: "Nobody can see two millimetres.", a: "No. One does not see it. One merely knows. … Good night, Seventeen." },
      ],
      after: [
        { text: `<p>She stands there for exactly as long as it takes to brew a pot of tea that nobody has made. Then she leaves. The spirit level is on the windowsill. The bubble is in the middle.</p>` },
        { text: `<p>She takes the spirit level away with her. All the way down the path she holds it level, although nobody is checking.</p>` },
      ],
    },
    2: {
      title: "Re: A Table",
      pages: [
        { text: `<p>A knock. Three times, evenly spaced. Her gaze goes first to the spirit level on the windowsill. It is still level.</p><p class="speech">“The table in the clubhouse is to be sanded down. The application dates from 1991. It has now been approved.”</p>` },
        { text: `<p>A knock. Three times, a little softer than last week. This time there is nothing in her hand.</p><p class="speech">“This is not about your shed. It is still leaning. This is about the table in the clubhouse. It is to be sanded down. The application dates from 1991 and has now been approved.”</p>` },
        { text: `<p class="speech">“The applicant was me. The approving authority was also me. In 1991 I was very orderly and very cross about a coffee stain. I did not think of the heart. … “H. and I., 1979”. It is carved into the top. Crookedly.”</p>` },
        { text: `<p class="speech">“I cannot reject the application. I have a conflict of interest. I looked it up, and then I looked up whether one is allowed to have just a small one.”</p>` },
        { text: `<p class="speech">“I am only informing you because your shed is on my way. It is not on my way. But I was already walking.”</p>` },
      ],
      answers: [
        { t: "Then we’ll raise money to preserve it.", a: "A fund. With a tin. A preservation fund takes precedence over a sanding application, Section 31. I … had no idea I knew that section by heart." },
        { t: "Who are H. and I.?", a: "Horst. And Ingrid. That is not a disclosure, that is an inventory. … He had only his pocket knife with him, and no stencil. It bothered him for thirty years." },
        { t: "A table is a table.", a: "Yes. That is what it says in the application. In my handwriting." },
      ],
      after: [
        { text: `<p>The next morning there is a new note on the donation tin in your shed. It was put on with the aid of a spirit level.</p><p><b>Table Fund: €{target}</b>, and the table stays as it is. Donations can be made in the shed.</p>` },
        { text: `<p>In the morning there is a new note on the donation tin in your shed all the same. In very small writing.</p><p><b>Table Fund: €{target}</b>, and the table stays as it is.</p>` },
      ],
    },
    3: {
      title: "The Letter",
      pages: [
        { text: `<p>A knock. You open the door. Frau Kowalke looks at the threshold, then at you, then takes one step.</p><p class="speech">“I do not enter sheds. I am merely standing somewhat further in.”</p>` },
        { text: `<p>A knock. Frau Kowalke is standing on the threshold, her coat buttoned up wrong. By exactly one button. For her, this is an emergency.</p>` },
        { text: `<p>A knock, just the one. Frau Kowalke is standing two metres from the door. That is the prescribed distance for bad news.</p>` },
        { text: `<p class="speech">“The good news first. The table stays. I sat at it for a while today. In the left-hand seat. The right-hand one was … I sat in the left-hand one.”</p>` },
        { text: `<p class="speech">“The Table Fund is not full yet. I have told the sander that his sandpaper is the wrong grit. That will hold him up for a while.”</p>` },
        { text: `<p>She holds out a letter. The paper is thicker than paper needs to be.</p><p class="speech">“From the District Association. In <b>Week 8</b> there will be a <b>Grand Inspection</b>. All plots. Mine included. Pursuant to § 14 b, pumpkins over five kilos are to be removed by then.”</p>` },
        { text: `<p class="speech">“Naturally, that does not concern me. I only have a tarpaulin. Under the tarpaulin there is … tarpaulin. Should you wish to verify that: during the Midday Quiet I keep my eyes closed. The loose slat is at the bottom right.”</p>` },
        { text: `<p class="speech">“You know. The loose slat was the other way round the other day. I said nothing. You said nothing. We have been saying nothing very loudly.”</p>` },
        { text: `<p class="speech">“I have not read it to him yet. He thinks it is junk mail. … He weighs three hundred and twelve kilos. I cannot simply put him in the vegetable drawer.”</p>` },
        { text: `<p class="speech">“You had me in the palm of your hand because of him. Now the District Association has us both. I thought you ought to know. From me. Not from the noticeboard.”</p>` },
      ],
      answers: [
        { t: "I’ll take a look at that tarpaulin.", a: "I did not hear that. Between one and three o’clock I never hear that sort of thing." },
        { t: "Why are you telling me this?", a: "Because one has to tell somebody. The hedgehog has taken note. There was nothing more to be got out of him." },
        { t: "We’ll find a place for him. I promise.", a: "“We.” The last time I wrote that on a form was in 2009. … His name is Günther. On Tuesdays he is read to." },
        { t: "We’ll find a place for him. I promise.", a: "“We.” The last time I wrote that on a form was in 2009. … I shall tell Günther. He will pretend he was never worried." },
        { t: "I take back what I said about § 14 b. I am sorry.", a: "Apologies require no particular form. It is only that I have never received one, and now I do not know where to put it. … You may bring vegetables again." },
        { t: "And if he simply … became soup?", a: "Soup. … Please do not say that word in the direction of the fence." },
        { t: "Rules are rules. That’s what you always say.", a: "Yes. That is what I always say. It sounds different when one is standing on the other side of it." },
      ],
      after: [
        { text: `<p>She folds the letter, edge exactly to edge, and puts it away.</p><p class="speech">“Five weeks. That is a long time. For a radish harvest. … Good night.”</p>` },
      ],
    },
  },

  pause: {
    title: "Interim Ruling",
    text: "<p>Week {week} is complete. Weeks {from} to {weeks} are still awaiting approval. <b>Your garden, your cash box and your decisions are in safekeeping</b> and will be ready as soon as the committee has resolved to continue.</p>",
    open: "Outstanding at this time:",
    questions: ["What will become of Günther when the District Association arrives?", "Will the heart in the table stay?", "Will Frau Kowalke ever enter a shed, and will she admit it?"],
    tableStays: "Who will sit in the right-hand seat at the table?",
  },
  lost: {
    title: "Reassignment of Plot 17",
    text: "<p>Following the third formal warning, your tenancy is terminated. Please leave the key under the mat. Please leave the mat straight.</p><p>Frau Kowalke accompanies you to the gate. She says it is required by the rules. There is no such rule.</p><p class=\"speech\">“They say Bielefeld is quite nice, too. Should you change your mind: I shall put you down in pencil.”</p>",
  },
};
