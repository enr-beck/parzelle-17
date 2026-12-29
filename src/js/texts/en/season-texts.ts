/* Englische Fassung von ../season-texts.ts: nur die Texte. Bilder, Bedingungen und Punkte kommen aus der deutschen Datei.
   Reihenfolge und Länge der Listen müssen genau übereinstimmen. */
import type { SEASON_TEXTS } from "../season-texts.ts";
import type { Translation } from "../../types.ts";
export const SEASON_TEXTS_EN: Translation<typeof SEASON_TEXTS> = {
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
    practice: "<b>Practice is paying off:</b> from now on you have {energy} energy and {compost} portions of compost every day. The committee attributes this to itself.",
  },
  weekChange: {
    2: "The grace period has expired. The committee met again last night. It was present in full, sat in a deckchair and adopted an amendment.",
    3: "The committee has met again and is developing a taste for it. There are now two amendments. They have been introduced to one another.",
    4: "With the third amendment, the board is full. No more than three will fit on it at once. The committee applied for a larger board and rejected the application. It was relieved.",
    5: "Half-time. To mark the occasion, the committee has put a second cushion on the deckchair. An old amendment goes, a new one comes. It remains at three.",
    6: "As of today, the display case contains a site plan of all the plots. Number 17 is coloured in green. It is the only one. The committee speaks of a printing error. One can see the crayon.",
    7: "Two more weeks until the Grand Inspection. Frau Kowalke has swept the path, oiled the gate and then explained to the gate why it sounds different now.",
    8: "The final week. On Sunday at 18:00 there will be the <b>Grand Inspection</b>. The criteria are the same as ever, only grander. The committee slept badly and has recorded this in due form.",
  },

  verdicts: {
    exemplary: [
      "The committee finds that there is nothing to find. The minutes of this inspection are the shortest since the association was founded. They are being framed.",
      "Once again, no objections. Frau Kowalke turned the clipboard over twice to be on the safe side. There was nothing on the back either.",
      "Nothing again. The Chair has filed the matter under “Habit”. Until now, that folder existed only for the hedgehog.",
      "No objections. Frau Kowalke hummed on the way home. It was Section 3, the chorus.",
      "No objections. The pencil came back without needing to be sharpened. It seemed well rested.",
      "No objections. The Chair used the empty line for “Defects” to draw a small flower. Scale 1 : 1.",
      "No objections. With immediate effect, the form will be printed with less space for objections. This saves paper and palpitations.",
      "No objections. It was the last opportunity, and Frau Kowalke let it pass. On purpose, she stresses.",
    ],
    pumpkinGodparent: [
      "No objections. Off the record, you are to be informed that a certain Günther followed the inspection attentively and is satisfied.",
      "No objections. Günther sends his regards. He would also like to know how Tuesday’s book ends.",
      "No objections. The Chair notes that two of the three present smiled today. The third is a pumpkin.",
      "No objections. Günther voted in favour. As a matter of principle he never votes against, but this time it was clearer.",
      "No objections. To mark the day, the hat was straightened. His. Hers was already straight.",
      "No objections. The minutes will be read aloud on Tuesday. They are short, but he likes happy endings.",
      "No objections. Somebody clapped behind the fence. Twice, muffled. Günther has no hands.",
      "No objections. Günther bore the Grand Inspection with composure. And with a hat.",
    ],
    tolerated: [
      "There has been a breach. At the relevant moment, the Chair had something in her eye. The left one. Her goodwill is thereby exhausted for the time being.",
      "There has been a breach. This time it was the right eye. You are advised that the Chair has no further eyes.",
      "There has been a breach. The Chair saw it, took a deep breath and talked about the weather. There was no weather.",
      "There has been a breach. At the relevant moment, the Chair was tying her shoelace. She wears wellington boots.",
      "There has been a breach. It has been filed under “Optical Illusions”. The folder is slim, but it exists.",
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
    4: "P.S.: Next week I must speak to you about § 14 b. He is round. The section, I mean.",
    5: "P.S.: This coming Tuesday at four o’clock I have no appointment. I never do. I merely wished to tell you so at long last.",
    6: "P.S.: Next week I shall require your eyes. Both of them. And a clipboard, but I shall bring that.",
    7: "P.S.: The District Association has written again. The envelope is conspicuously thin. Thin envelopes are the worst.",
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
    squash: "Guaranteed under five kilos. One simply has to know when to stop. The committee knows somebody who did not.",
    rainBarrel: "Collects rain and hands it out in the morning. No questions are asked about whom the rain belonged to before.",
    strawberry: "The Chair does not eat strawberries. The Chair inspects strawberries. Very thoroughly. Repeatedly, if need be.",
    lantern: "A lantern, out at 21:00. It shines on your plot only. Anything next door that becomes brighter as a result is a coincidence.",
    kohlrabi: "Always comes out of the ground in pairs. One of the two is in charge.",
    birdBath: "For local birds. Arrival and departure times are fluid, which for once is meant literally.",
    cress: "Sown yesterday, ripe today. The committee finds this pace unsettling. It approved it nevertheless, but by then it was already finished.",
    roseArch: "An arch that leads nowhere. Approved as a “gate without a fence”. Please process through it, do not walk.",
  },

  decor: {
    pot: { shout: "A flowerpot. One. I have three. I say this without ulterior motive.", look: "A geranium. It is standing to attention. One feels the urge to tell it “at ease”." },
    gnome: { shout: "Half a gnome. Exactly the permitted amount. It quite warms the statutes of my heart.", look: "The half gnome gazes ahead with resolve. From the belt down, he is a matter of trust." },
    hedgehogHouse: { shout: "For Herr Lehmann? With a name plate? … I have pollen in my eye.", look: "Two crumbs of marble cake are missing inside. Herr Lehmann does not receive visitors during the day." },
    bench: { shout: "A bench. With two seats. I only notice because I can count.", look: "You have already sat down today. The bench needs a rest now, too." },
    rainBarrel: { shout: "A rain barrel. Full to the brim. My rain gauge feels passed over.", look: "A piece of sky is reflected in the water. It is yours until somebody waters the plants." },
    lantern: { shout: "A lantern. Then one can see in the evening whether somebody is still there. … That is good to know.", look: "A warm light. Since yesterday a book has been lying ready over by the fence. Open, and facing your side." },
    birdBath: { shout: "A bird bath! I shall draw up bathing regulations at once. Lenient ones.", look: "A blackbird has bathed here. Outside bathing hours, but with a great deal of joy." },
    roseArch: { shout: "A rose arch. I am not moved. I merely happen to be standing still.", look: "One walks through it and is on the same plot afterwards. And yet something about it was solemn." },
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
    carrot: [
      "A carrot. Straight as a die. I own rulers that are more crooked.",
      "A carrot. With the greens still on. You let it keep its hat. That is decent of you.",
      "A carrot. It has been making an effort in the dark for some time. I know that feeling from the treasurer’s report."],
    zucchini: [
      "A courgette. Thank you. I shall put it with the others. There are always others.",
      "A courgette. I have by now set aside a compartment for them. It is the sitting room.",
      "A courgette. I accept it. One must also be able to accept what one already has."],
    pea: [
      "A pea. You have presented me with a single pea. I shall have to … keep it.",
      "A pea. I shall put it under the mattress. Merely to find out whether I notice.",
      "A pea, hand-picked. I have been given bouquets that had less thought put into them."],
    squash: [
      "Four point nine kilos? … You stopped in time. I admire that. I could not.",
      "A squash of permissible size. I had better not show it to everyone. There are sensitivities here.",
      "A small squash. I shall not give it a name. I have learned my lesson."],
    strawberry: [
      "A strawberry. I must inspect it. … I should need to inspect a second one to be certain.",
      "A strawberry. The inspection was over too quickly. I swallowed the findings.",
      "A strawberry. Kindly look away for a moment. … Thank you. It was flawless."],
    kohlrabi: [
      "A kohlrabi. It looks like a satellite. I shall treat it with respect.",
      "A kohlrabi. Its arms are drooping. I shall stand it up and give it some encouragement.",
      "A kohlrabi. A vegetable that has never pushed itself forward. I value that greatly."],
    cress: [
      "Cress. From yesterday. I mean that as a compliment. Everything else here is from 1974.",
      "Cress. It weighs next to nothing. I shall carry it in both hands all the same.",
      "Cress. It grew faster than my resolve to accept it. Thank you."],
  },

  donation: {
    before: "<p>A tin with a slot and a padlock. It is labelled “Clubhouse, Miscellaneous”. Below that, in smaller letters: “Will be counted.”</p>",
    table: "<p>Somebody has pasted over the label: <b>“Table Fund. Target: €{target}.”</b> The table in the clubhouse is to be preserved, including a certain spot. Sanding will commence no earlier than after the Grand Inspection in Week 8.</p>",
    reached: "<p>There is a new note on the tin: “Target reached. The table stays.” Further donations go to the clubhouse. It is in urgent need of clipboards.</p>",
    goalThanks: "The Table Fund is full. Over by the fence, somebody is polishing her glasses for a very long time.",
    choose: "<p>Next to the square tin there is now a round one. It is wearing a small knitted hat. Both are looking at you, as far as tins are able.</p>",
    tableBox: "Table Fund", pumpkinBox: "Günther’s tin",
    pumpkin: "<p>A round tin with a hat. It is labelled <b>“Günther. Target: €{target}.”</b> The sum must be raised <b>by the Grand Inspection in Week 8</b>, otherwise § 14 b applies.</p>",
    pumpkinReached: "<p>There is a note on the round tin: “Thank you. G.” The handwriting is remarkably tidy for a pumpkin.</p>",
    pumpkinGoalThanks: "Günther’s tin is full. Behind the fence, somebody is being read something very beautiful.",
    thanks: "€{n} donated. The tin rattles appreciatively.",
  },

  monday: {
    appealed: [
      { says: "I have given your appeal further thought. It is still correct. I had hoped that would wear off overnight.",
        answers: [
          { t: "Your notices are simply well written.", a: "Nobody has … ever said that. I write each one three times. The first two are for the drawer." },
          { t: "I read the board every morning.", a: "I know. Your lips move. Somewhat more slowly at the good parts." },
          { t: "I suppose I won, then.", a: "In this association, one does not win. One is right. It is lonelier." } ] },
    ],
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
      { says: "After yesterday’s inspection I stood at the gate for another ten minutes. There was nothing left to do. It was … not unpleasant.",
        answers: [
          { t: "You could have stayed.", a: "Without a clipboard? In what capacity?" },
          { t: "Ten minutes of time off.", a: "So that is what it is called. I had entered it under “idle running”." },
          { t: "Don’t you have anything better to do?", a: "I do. But that was at home and very quiet." } ] },
      { says: "The District Association has enquired whether everything is all right with Number 17. They no longer receive any complaints from there. They are worried.",
        answers: [
          { t: "What did you reply?", a: "“It is growing.” I felt that covered everything." },
          { t: "I can gladly supply one.", a: "After office hours, please." },
          { t: "They shouldn’t make such a fuss.", a: "They should. That is what they are for. It says so above the door." } ] },
      { says: "I have now hung your empty report on the wall. Visitors ask what it represents. I have no visitors. But in case.",
        answers: [
          { t: "I should like to see it.", a: "It is a white sheet in a frame. One needs to take one’s time over it. I would have tea." },
          { t: "Modern art.", a: "Administrative art. It is older, and comes with carbon copies." },
          { t: "What a waste.", a: "It is blank on both sides. I can still turn it over." } ] },
      { says: "Last night I dreamt that I found a fault at yours. I woke up and was disappointed. In both directions.",
        answers: [
          { t: "What sort of fault?", a: "A crooked carrot. Underground. In the dream I could see through the soil. A lovely dream, in fact." },
          { t: "Do you often dream about me?", a: "About the plot. You were merely standing in it. … And waving." },
          { t: "You work too much.", a: "When one is asleep, it does not count as working time. Regrettably." } ] },
      { says: "The box for “no objections” has worn through. I have ticked it too often on your account. It is being replaced. By a larger one.",
        answers: [
          { t: "I almost feel sorry for it.", a: "It had a full life. The other boxes are pale." },
          { t: "With room for a comment?", a: "For a short one. “Lovely” fits. I have tried it." },
          { t: "Then tick more gently.", a: "I tick as I feel. That is precisely the problem." } ] },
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
      { says: "My shoelace is done up again, by the way. In case anybody was wondering yesterday. Myself, for example, given the wellington boots.",
        answers: [
          { t: "It was very thoroughly tied.", a: "A double knot. It takes exactly as long as looking away thoroughly once." },
          { t: "I am in your debt.", a: "There is still room there. But do not make yourself too comfortable." },
          { t: "I didn’t notice anything.", a: "Then it was all for nothing." } ] },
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

  amendmentsAgain: {
    loophole: {
      neighbors: ["Once again, radishes and lettuces were not present at the same time this week. They are avoiding each other. One knows how it is.", "One of the two is missing again. By now I am mentally putting out two chairs. Far apart."],
      cash: ["€{n} in the cash box, and the basket is bulging. I looked it up a second time. Vegetables are still not cash.", "€{n} and a basket like a vault. Should there ever be courgette inflation, we shall speak again."],
      gifts: ["Again, no gifts. And again, we are keeping silent. We have become quite good at it.", "No gifts. This time I have entered our joint silence under “Social Activities”."],
      symmetry: ["Again, nothing on the left and nothing on the right. The emptiness is developing a distinct style.", "Both halves are empty, and equally so. I measured. It did not take long."],
    },
    even: ["An even number again, {n}. The tomatoes have linked arms. It looks like a small wedding.", "{n} tomato beds. I did not even count any more. I only looked out for lonely faces."],
    red: ["This Thursday, too, remained free of red. It has grown used to the attention.", "Thursday: no red. Friday has enquired about the terms."],
    variety: ["All three varieties have turned up again. The vegetables now have a seating plan.", "Radishes, lettuces, tomatoes: all present. This time they even passed a resolution. They would like water."],
    edge: ["The strip along the fence is complete once more. I have now rehung the kitchen lamp so that there is no glare.", "The strip along the fence: six of six. These days I have breakfast standing up. At the window."],
    neighbors: ["Radishes and lettuces continue to keep their distance. There was eye contact, but no incident.", "Radishes and lettuces: calm. 1962 telephoned yesterday to say thank you."],
    privacy: ["{h} m. In the window again. Between too high and too low there evidently lives somebody who is serious about it.", "{h} m. High enough. I no longer see in. I have memorised what it looks like."],
    cash: ["€{n} in the cash box. Non-profit once more. The corporation has been averted.", "€{n} in the cash box. You spend your money like somebody who would like to stay."],
    watering: ["Watering hours were observed again. The rain barrel now sleeps through the night.", "Watering took place in the morning. The vegetables are setting their alarm for half past seven."],
    gifts: ["Again, no gifts. The plate is still there. I water it along with the rest.", "No gifts. I have looked up when this amendment expires. For purely professional reasons."],
    showBasket: ["Items in the show basket: {n}. Morale is slowly becoming self-supporting.", "Items in the show basket: {n}. I looked at one of them from the side. It looked back. Impeccable."],
    symmetry: ["Left and right match once more. A butterfly stayed for a while. It took the bed for a relative.", "A mirror image again. It moved me to rearrange my teacups at home. Unfortunately, there are five."],
    greeting: ["Again, a greeting every day. I now arrive at the fence five minutes early. That does not mean anything.", "Seven days, seven greetings. The tally requires a second sheet. I chose the good paper."],
    afterHours: ["This week, too, work ended at {from}. The shears have taken up a hobby. They lie down.", "After {from}, all was quiet in the tool cupboard. I listened briefly. In an official capacity."],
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
    4: {
      title: "Missing Person Report",
      pages: [
        { text: `<p>There is a knock before dark. Frau Kowalke has a torch in one hand and a list in the other. There is one name on the list.</p><p class="speech">“Herr Lehmann is overdue. By two nights. He did not sign out. That is not like him.”</p>` },
        { text: `<p>A knock. Frau Kowalke is standing at the prescribed distance from the door, reading from a slip of paper.</p><p class="speech">“Official enquiry. Have you seen a hedgehog? Medium-sized, snuffles, answers to the name of Lehmann. That is to say, he hears it. Nothing more.”</p>` },
        { text: `<p class="speech">“I have already knocked at his house. The one on your plot. There was only the post inside. He had not opened it. He never does open it, but this time it worried me.”</p>` },
        { text: `<p class="speech">“They say that hedgehogs simply move on. That may be. But since 2009 I have been keeping a record of who is still there in the evening. There are not so many lines in it that one could be missing.”</p>` },
      ],
      answers: [
        { t: "I’ll get my lamp. We’ll go and look for him.", a: "A search party. … You take the left, I take the right, we meet at the compost. I have never had a search party before. I was only ever one person with a lamp." },
        { t: "We’ll put out some cake and wait.", a: "Waiting. It is a long time since I last did that in company. Marble cake, two crumbs. He is not a glutton." },
        { t: "Hedgehogs come and go.", a: "Yes. It is chiefly the second part that I have noticed." },
      ],
      after: [
        { text: `<p>At 23:04 there is a snuffling behind the compost. Frau Kowalke does not shine the lamp at it. Out of decency.</p><p class="speech">“That is him. I recognise him by the reproach.”</p><p>She enters the time. After it she writes, very small: “Thank God”. And below that, smaller still: “Search party: 2 persons”.</p>` },
        { text: `<p>You are sitting on the step outside the shed, between you a plate with two crumbs and a regulation distance. At 23:04 the plate is empty.</p><p class="speech">“Did you hear anything?”</p><p>You heard nothing. But something snuffled as you said so.</p>` },
        { text: `<p>The next morning there is a note wedged in your door: “Herr L. is back. 23:04. For information only. K.” One can tell that somebody stood in the wet grass for a very long time.</p>` },
      ],
    },
    5: {
      title: "Section 14 b",
      pages: [
        { text: `<p>A knock. Frau Kowalke looks around, although nobody is there.</p><p class="speech">“Under the tarpaulin there is no tarpaulin. … Come with me. And tread softly. He goes to sleep early.”</p>` },
        { text: `<p>He is the size of a small car and is wearing a hand-knitted hat and a little name tag: “Günther”.</p><p class="speech">“I meant to harvest him at four kilos. Then he gave me such a look.”</p>` },
        { text: `<p>A knock. Frau Kowalke speaks more quietly than usual.</p><p class="speech">“You have seen him. Through the slat. I know, he was so quiet afterwards. Then I may as well speak openly. His name is Günther.”</p>` },
        { text: `<p>A knock. Frau Kowalke has brought a folding rule and a slice of marble cake. The folding rule is not for the cake.</p><p class="speech">“Günther sends his regards. He has put on weight again since yesterday. It is the excitement.”</p>` },
        { text: `<p>A knock. Only two this time.</p><p class="speech">“You of all people are the one I ought not to ask. But nobody knows except you. That is the trouble with secrets: they leave one so little choice.”</p>` },
        { text: `<p class="speech">“You said that we would find a place for him. I have entered the ‘we’ in my calendar. For today.”</p>` },
        { text: `<p class="speech">“And please, not the word beginning with S again. He has been sleeping badly ever since.”</p>` },
        { text: `<p class="speech">“The Grand Inspection is in three weeks. He weighs three hundred and twelve kilos. Five are permitted. I weighed him three times. The third time, I held my breath. It was not enough.”</p>` },
      ],
      answers: [
        { t: "Then we’ll re-register him. As an outbuilding.", a: "As an … § 14 b applies to pumpkins. Outbuildings come under § 9. He has a footprint. He has a hat, that is a roof. … Either you are very clever or you have been here too long." },
        { t: "Then he’ll have to move. To the association meadow.", a: "§ 14 b applies to plots. The meadow is not a plot. The meadow is merely … meadow. One would have to take the gate off its hinges. For him, I shall take a gate off its hinges." },
        { t: "I’ll forget what I know. We’ll register him as a building.", a: "You are simply giving that back to me? Without a receipt? … As a building. He has a footprint. He has a hat, that is a roof. I need to sit down." },
        { t: "I’ll forget what I know. He’s moving to the association meadow.", a: "You are simply giving that back to me? Without a receipt? … The meadow is not a plot. § 14 b does not apply there. One would have to take the gate off its hinges. I shall fetch the screwdriver." },
        { t: "I’m afraid I can’t help you there.", a: "No. I thought as much. I cannot, either, after all. And I wrote the statutes." },
        { t: "I’m afraid I can’t help you there.", a: "No. I thought as much. I cannot, either, after all. And I wrote the statutes." },
      ],
      after: [
        { text: `<p>In the morning there is a round donation tin in your shed next to the square one. It is wearing a small hat.</p><p><b>Günther: €{pumpkinTarget}</b> for the planning application, the survey and a house number, due <b>by the Grand Inspection in Week 8</b>. Donations can be made in the shed.</p>` },
        { text: `<p>In the morning there is a round donation tin in your shed next to the square one. It is wearing a small hat.</p><p><b>Günther: €{pumpkinTarget}</b> for a trolley, straw and an unhinged gate, due <b>by the Grand Inspection in Week 8</b>. Donations can be made in the shed.</p>` },
        { text: `<p>In the morning there is a second tin in your shed all the same. It is round and is trying not to attract attention.</p><p>It is labelled <b>“Miscellaneous, round. €{pumpkinTarget}.”</b> Below that: “By Week 8. It is only a tin.”</p>` },
      ],
    },
    6: {
      title: "Tuesday, Four O’Clock",
      pages: [
        { text: `<p>A knock. Frau Kowalke reads from a slip of paper.</p><p class="speech">“Do you have a moment? … That is all it says. I was not sure that you would say yes.”</p>` },
        { text: `<p>A knock. Frau Kowalke holds up a key.</p><p class="speech">“I am returning the key to the clubhouse. You have not lost it. I merely needed an occasion.”</p>` },
        { text: `<p>You walk the few steps to the clubhouse. A lamp, a table, two chairs. “H. and I., 1979”, crooked in the tabletop. There is a seal on the table leg: “Stays.”</p>` },
        { text: `<p>You walk the few steps to the clubhouse. A lamp, a table, two chairs. “H. and I., 1979”, crooked in the tabletop. The sander is already leaning against the wall. There is a note on it: “After the Grand Inspection. Unless the fund is full.”</p>` },
        { text: `<p class="speech">“Horst died on a Tuesday. At four o’clock. Ever since, there has always been so much time left over on Tuesdays at four o’clock.”</p><p>She straightens the left-hand chair. It was straight.</p><p class="speech">“At some point I began to read aloud. Günther was the first who did not tell me that things would look up.”</p>` },
      ],
      answers: [
        { t: "May I sit in the right-hand seat?", a: "Since 2009 it has … It wobbles. Horst always put a beer mat under it. … Wait. I have one with me. I always have one with me." },
        { t: "What did you do together on Tuesdays?", a: "He read me the garden regulations. In different voices. I was the hedge. I did not have many lines, but he looked up at every cue." },
        { t: "I’m sorry. I’m afraid I still have to do the watering.", a: "Of course. Watering comes first. That is what I said at the time, too." },
      ],
      after: [
        { text: `<p>The chair does not wobble. You sit there for a while and say nothing that would need to be minuted.</p><p class="speech">“From there, one sees the heart the right way round. I did not know that. I always sat here, you see.”</p>` },
        { text: `<p>Then she reads Section 3 to you. The chorus really is beautiful. At the hedge, she looks up briefly.</p>` },
        { text: `<p>When you look out again later, there is a light on in the clubhouse. It stays on for a long time.</p>` },
      ],
    },
    7: {
      title: "Dress Rehearsal",
      pages: [
        { text: `<p>A knock. Frau Kowalke holds out the clipboard to you. The good one. With the spring.</p><p class="speech">“Next week, my plot is to be inspected, too. I know every rule. I have simply never seen them from below. Take it. You are now me.”</p>` },
        { text: `<p class="speech">“I could have asked Number 9. But Number 9 thinks a folding rule is a toy. In your case, I at least know that you are familiar with the rules. In part from breaches.”</p>` },
        { text: `<p class="speech">“On my left, please. And breathe normally. … I beg your pardon. That is your line now.”</p>` },
        { text: `<p>For the first time, you are standing on the other side of the fence. The lawn is striped, the pots are evenly spaced. Frau Kowalke stands beside you and tries not to look at your pencil.</p>` },
        { text: `<p>A sign hangs from the hat: “Outbuilding 17 a. Application pending.” Günther looks as if he has sat down in order to appear larger. Like a building.</p>` },
        { text: `<p>Next to Günther there is a trolley with fresh straw. A luggage label hangs from the hat: “Meadow, second left”. He seems ready to travel.</p>` },
        { text: `<p>Günther is lying under his tarpaulin, making an effort to weigh less. The round tin is still short of money.</p>` },
      ],
      answers: [
        { t: "Your hedge is one centimetre too high.", a: "One … Indeed. One centimetre. For forty years I have been waiting for somebody to notice. I was beginning to think that nobody looked." },
        { t: "No objections, Frau Kowalke.", a: "You did not even measure. … That was exceedingly unprofessional. Thank you." },
        { t: "One pumpkin over five kilos. Breach.", a: "Yes. That is what it says there. I had merely hoped that you would have to cough at that point." },
      ],
      after: [
        { text: `<p>She takes a pair of nail scissors from her apron. It takes four minutes. Afterwards the hedge is exactly right, and so is Frau Kowalke.</p>` },
        { text: `<p>She takes back the clipboard and reads your tick. Then she reads it again. Then she does not file it, but puts it in her pocket.</p>` },
        { text: `<p>She signs for the breach herself, neatly, with the date. Then she straightens the tarpaulin again, the way one tucks somebody in.</p>` },
      ],
    },
    8: {
      title: "In Case of Emergency",
      pages: [
        { text: `<p>A knock. The envelope in her hand really is very thin.</p><p class="speech">“The District Association is indisposed. All eleven persons, on the same day, with the same cold. The Grand Inspection is therefore delegated to the local Chair. That is me.”</p>` },
        { text: `<p class="speech">“So on Sunday I shall inspect you. And after that, me. I have already given myself an appointment. I am very strict, you know. I know me.”</p>` },
        { text: `<p class="speech">“Perhaps I shall bring the lamp. Things went better with the lamp the other day. And with two of us.”</p>` },
        { text: `<p>She puts the form down in front of you. It has been completed in full, apart from one box.</p><p class="speech">“‘In case of emergency, please notify.’ On mine it has been empty since 2009. One is not allowed to skip it. I have tried seventeen times.”</p>` },
      ],
      answers: [
        { t: "Put me down.", a: "You. … Not in pencil. I have a fountain pen here somewhere. It is Horst’s. For things that are to stay." },
        { t: "Put down “Plot 17”.", a: "An address and no name. That is tactful. One would find it at once, too. It is twelve paces. I have never counted them." },
        { t: "Why not just leave it empty?", a: "Yes. I have had practice at that." },
      ],
      after: [
        { text: `<p>She writes slowly. Then she blows on the ink until it is dry, and then a little longer.</p><p class="speech">“There. If anything is the matter, you now have to come. But nothing needs to be the matter.”</p>` },
        { text: `<p>She writes it in block capitals. After the 17 she puts a full stop. It turns out somewhat larger than necessary.</p>` },
        { text: `<p>She draws a line in the box. It is perfectly straight. At the door she turns round once more, but only to close it quietly.</p>` },
      ],
    },
  },

  finale: {
    title: "The Grand Inspection",
    opening: "Sunday, 18:00. I hereby open the Grand Inspection. The District Association is represented by me, as is this association. We have greeted one another. Your plot first. After that … the other one.",
    recordTitle: "Your File",
    record: `<p>Frau Kowalke sits down on the step of your shed and opens the folder. It has grown thicker.</p>`,
    memoriesTitle: "Under “Miscellaneous”",
    memories: `<p>She turns the page. Behind the rulings there is one more section. It has been labelled by hand.</p>`,
    neighborTitle: "The Plot Next Door",
    neighbor: [
      { text: `<p>Then Frau Kowalke walks through the gate to her own plot, knocks at her own shed and introduces herself.</p><p class="speech">“Kowalke. This is an official matter.” – “I know”, she says. “I have been expecting you.”</p>` },
      { text: `<p>Günther’s place is empty and raked. He now lives on the association meadow, in the straw, with a view of the unhinged gate. The meadow is not a plot. <b>No objections.</b></p><p>On Tuesdays, there are two folding chairs there.</p>` },
      { text: `<p>Under “Pumpkins over 5 kg” she enters a zero. Under “Buildings” she enters: “Günther, single-storey, roof knitted, house number 17 a.” <b>No objections.</b></p><p>Günther now has a letterbox.</p>` },
      { text: `<p>The round tin did not fill up. Frau Kowalke writes “One pumpkin, 312 kg. Breach” and issues herself with a formal warning. She hangs it at eye level.</p><p>On Monday there is soup in the clubhouse, for all the plots. She does not have a bowl. She keeps the hat. And the seeds, in an envelope: “Günther, next year. Four kilos this time.”</p>` },
      { text: `<p>In the clubhouse, there is nothing to object to. The table is standing. The heart is still not symmetrical. Under “Defects” she writes: “Thank God”.</p>` },
      { text: `<p>The clubhouse smells of sawdust. The Table Fund did not fill up, the tabletop is smooth. Beforehand, Frau Kowalke traced the heart onto greaseproof paper. It is now kept in the statutes. At § 1.</p>` },
    ],
  },

  endings: {
    friendship: {
      title: "First-Name Ruling", stamp: "First names",
      pages: [
        { text: `<p>It is already dark when there is one more knock. Not three. Just a knock.</p><p class="speech">“This is not an official matter. I have checked whether it is an official matter. I do not even have a clipboard with me.”</p>` },
        { text: `<p>She looks at the threshold. Then she is standing in your shed, right in the middle of it, and sits down.</p><p class="speech">“I do not enter sheds. … I do. This one.”</p><p>She checks the table with the spirit level. It leans two millimetres to the left. She puts the spirit level aside and lets it be.</p>` },
        { text: `<p>From her apron she takes a sheet of paper. Its edges have gone soft.</p><p class="speech">“The application of 1981. For first names. I approved it today. There were no votes against. … I am Ingrid.”</p>` },
      ],
      text: `<p>The tenancy of Plot 17 is extended <b>indefinitely</b>. Reading aloud is compulsory on Tuesdays at 16:00. There will be marble cake, twelve slices. She eats two.</p><p>On the form, under “Relationship to member”, there is no box that fits. She has drawn one in.</p>`,
      farewell: [
        { text: "At the table in the clubhouse, both seats are now taken again. The right-hand one no longer wobbles." },
        { text: "If anything is the matter, you will be notified. Nothing is the matter. You are notified all the same, usually towards four." },
        { text: "Herr Lehmann has taken note of the ruling and snuffled. It sounded like approval." },
      ],
    },
    deputy: {
      title: "Appointment as Deputy Chair", stamp: "Appointed",
      pages: [
        { text: `<p>Frau Kowalke counts the pages without objections. She counts twice. Then she stands up straight.</p><p class="speech">“The office of Deputy Chair has been vacant since 1974. Nobody was ever found who would have let me sleep soundly at night.”</p>` },
      ],
      text: `<p>You are hereby unanimously appointed to the committee. You will receive <b>a clipboard of your own</b> (without a spring), a pencil and the right to be kept informed about the rain gauge.</p><p>The Chair asks that this not be construed as affection. It is trust, she says. That is rarer.</p>`,
    },
    neighborly: {
      title: "Extension of Tenancy", stamp: "Extended",
      pages: [
        { text: `<p>Frau Kowalke closes the folder and keeps her hand on it.</p><p class="speech">“You were not always in the right. But you were always there. That sets you apart from most regulations.”</p>` },
      ],
      text: `<p>The tenancy of Plot 17 is extended by <b>one further year</b>. In the morning there is a slice of marble cake on the fence post. By accident, according to the note beside it.</p><p>You now greet one another. In the morning, with “Morning”. Once.</p>`,
    },
    standoff: {
      title: "Standstill Agreement", stamp: "Tolerated",
      pages: [
        { text: `<p>Frau Kowalke closes the folder. The two of you are conspicuously not looking towards the fence.</p><p class="speech">“For eight weeks, you had something on me. For eight weeks, I took notes. I propose that we leave it at that.”</p>` },
      ],
      text: `<p>The tenancy of Plot 17 is extended <b>for as long as both parties keep silent</b>. The agreement is one page long. On the back it says: “A pity, really.” This has been crossed out, but in pencil.</p>`,
    },
    probation: {
      title: "Extension on Probation", stamp: "On probation",
      pages: [
        { text: `<p>Frau Kowalke shuts the folder. It gives off a little dust.</p><p class="speech">“Legally, there is a good deal to be said against you. On the human side, I have not yet completed my review. It may take some time. I am thorough.”</p>` },
      ],
      text: `<p>The tenancy of Plot 17 is extended by <b>four weeks on probation</b>. After that, a new decision will be made, in all likelihood the same one.</p><p>Bielefeld has already enquired. Frau Kowalke replied that Number 17 could not be spared at present.</p>`,
    },
  },

  memories: {
    invited: "You invited me in. I stayed on the threshold. You left the door open all the same.",
    asked: "You asked about Horst. Nobody asks about Horst. People ask about the rake.",
    turnedAway: "Two millimetres. It was all the same to you. I straightened them later on my own. In my thoughts.",
    collect: "You wanted to raise money for a table at which you had never sat.",
    horst: "You wanted to know who H. and I. are. I said it out loud. It was all right.",
    tableIndifferent: "“A table is a table.” I have filed that sentence. It does not lie comfortably.",
    curious: "You wanted to take a look at the tarpaulin. That midday I kept my eyes closed especially tightly.",
    followedUp: "You asked why I was telling you. I am still thinking about it.",
    promised: "You said “we”. And “promise”. Both in one evening.",
    reconciled: "You apologised. I have opened a new section for that. There is still plenty of room in it.",
    soup: "Soup. Today I read the word out without emphasis.",
    rulesAreRules: "“Rules are rules.” You were quoting me. I have seldom been so unhappy to be right.",
    searched: "Search party, two persons. Missing: one hedgehog. Found: one hedgehog. And quite a few other things.",
    waited: "We waited for a hedgehog. I should not have minded if he had come even later.",
    shrugged: "Hedgehogs come and go, you said. He wishes it to be known that he is still here.",
    building: "You turned Günther into a building. Planning law is seldom so beautiful.",
    moving: "You found a meadow for Günther. I have lived next to it for forty years and had not seen it.",
    noHelp: "You were unable to help with Günther. That is not a breach. I looked it up specially.",
    satDown: "You sat down in the right-hand seat. Before that, you asked. Both were right.",
    listened: "You asked what happened on Tuesdays. I was the hedge. Nobody knows that but you.",
    excused: "You had to do the watering. It rained that evening. I measured it.",
    honest: "One centimetre. You looked.",
    praised: "You acquitted me without measuring. I still carry the slip with me. By accident.",
    strict: "You found a breach at mine. It was there. That does not make things any rounder. Actually, it does.",
    contact: "In case of emergency, please notify: you. In ink.",
    address: "In case of emergency, please notify: Plot 17. Twelve paces.",
    blank: "In case of emergency, please notify: a line.",
  },
  lost: {
    title: "Reassignment of Plot 17",
    text: "<p>Following the third formal warning, your tenancy is terminated. Please leave the key under the mat. Please leave the mat straight.</p><p>Frau Kowalke accompanies you to the gate. She says it is required by the rules. There is no such rule.</p><p class=\"speech\">“They say Bielefeld is quite nice, too. Should you change your mind: I shall put you down in pencil.”</p>",
  },
};
