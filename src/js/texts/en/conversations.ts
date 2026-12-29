/* Englische Fassung von ../conversations.ts. Reihenfolge und Anzahl müssen genau übereinstimmen.
   Hier stehen nur Texte, Beziehungspunkte kommen aus der deutschen Datei. */
import type { TEXT_POOL } from "../conversations.ts";
import type { Translation } from "../../types.ts";
export const TEXT_POOL_EN: Translation<typeof TEXT_POOL> = {
  talks: {
    first: [
    { says: "So you are the new Number 17. Your predecessor kept this plot “close to nature”. That is no longer what we call it here.",
      answers: [
        { t: "What do you call it, then?", a: "Proceedings." },
        { t: "I am learning the garden regulations by heart.", a: "Which volume?" },
        { t: "Surely a little wilderness is lovely.", a: "Loveliness is dealt with under “Miscellaneous”. At the very back." } ] },
    { says: "You are back. I had already struck you off the list. In pencil. As a precaution.",
      answers: [
        { t: "As a precaution, or in hope?", a: "In pencil." },
        { t: "I missed you too.", a: "I said no such thing. Nor is it written down anywhere." },
        { t: "I thought you would be pleased.", a: "Pleasure is on Thursdays." } ] },
    { says: "New week, old brambles. I served them with a letter over the winter. They have not responded.",
      answers: [
        { t: "Perhaps the deadline was too short?", a: "Fourteen days. The same as everybody else." },
        { t: "Then I shall serve the next one. With the hoe.", a: "Service in person. Legally, that is the cleanest way." },
        { t: "Brambles cannot read.", a: "That is their responsibility." } ] },
    { says: "Good day. I have already viewed your garden. From over here. Since five o’clock this morning.",
      answers: [
        { t: "You can’t see a thing at five in the morning.", a: "One sees the essentials." },
        { t: "May I bring you some tea tomorrow?", a: "Camomile. And I did not order it." },
        { t: "Don’t you have a hobby of your own?", a: "I do. You are standing in it." } ] },
    ],
    middle: [
    { says: "Your watering can squeaks. I say this without judgement. I have merely made a note of it.",
      answers: [
        { t: "I shall oil it today.", a: "Outside the Midday Quiet, I presume." },
        { t: "In what key?", a: "F sharp. It is … quite a clean F sharp." },
        { t: "Do you write everything down?", a: "That question, too." } ] },
    { says: "A hedgehog has entered Plot 9. No application was filed. I have been monitoring the matter since Tuesday.",
      answers: [
        { t: "Did he at least say hello?", a: "He nodded. I am prepared to accept that as a greeting." },
        { t: "Shall I chase him off?", a: "You will do no such thing. His name is Herr Lehmann." },
        { t: "I’ll put some water out for him.", a: "A shallow dish. Room temperature. You did not hear this from me." } ] },
    { says: "The statutes of 1974 state that beds are to be tended “with joy”. That clause was never struck out. I have applied for it repeatedly.",
      answers: [
        { t: "Do you never feel joy?", a: "On Thursdays. Briefly." },
        { t: "Then I shall be joyful as prescribed.", a: "At a reasonable volume, please." },
        { t: "I vote to strike it out.", a: "You … do not have a vote yet. A pity, really." } ] },
    { says: "My late husband always finished the hedge with nail scissors. One could not see it. But one knew.",
      answers: [
        { t: "He sounds like a careful man.", a: "He was. He had a spirit level of his own. For holidays." },
        { t: "That is a form of love, too.", a: "It is a form of hedge maintenance. But … yes." },
        { t: "Nail scissors? Seriously?", a: "Seriously. There is no other setting here." } ] },
    { says: "On Saturdays I bake a marble cake. Twelve slices. I eat one. The association keeps no records on the whereabouts of the other eleven.",
      answers: [
        { t: "That sounds like a lot of cake for one person.", a: "Arithmetically, that is correct. I shall leave a slice on the fence. By accident." },
        { t: "Who eats the other eleven?", a: "Herr Lehmann takes two." },
        { t: "Is cake permitted here?", a: "By me. In 1988." } ] },
    { says: "I have calibrated the rain gauge. Yesterday we had 4.2 millimetres. Four had been approved.",
      answers: [
        { t: "What happens to the other 0.2 millimetres?", a: "They will be deducted in August." },
        { t: "Did you caution the rain?", a: "Verbally." },
        { t: "It’s only weather.", a: "Only weather. That is how people talk who have no rain gauge." } ] },
    { says: "Herr Lehmann, the hedgehog, was out and about again last night. Without lights.",
      answers: [
        { t: "Shall I make him a reflector?", a: "Yellow. Not orange. Orange makes him look pale." },
        { t: "Hedgehogs don’t need lights.", a: "That is what my husband always said. Shortly before the rake." },
        { t: "Why not report him?", a: "I do not report anyone who snuffles." } ] },
    { says: "We used to have an association choir. Four voices. All of them mine.",
      answers: [
        { t: "What did you sing?", a: "The garden regulations. Section 3 has a very fine chorus." },
        { t: "Would you sing something for me?", a: "No. … In the autumn, perhaps. With my back to you." },
        { t: "Thank goodness that’s over.", a: "I have perfect pitch. For remarks of that kind as well." } ] },
    { says: "Your shoes leave prints. Size six to nine. I am still narrowing it down.",
      answers: [
        { t: "I shall walk on tiptoe from now on.", a: "Then I shall be missing the heels." },
        { t: "Do you keep a card index of footprints?", a: "Two drawers. The blackbirds have their own." },
        { t: "I find that slightly unsettling.", a: "So do I. The left one turns inwards." } ] },
    { says: "Somebody has carved a heart into the table at the clubhouse. I have measured it. It is not symmetrical.",
      answers: [
        { t: "Love rarely is.", a: "Please do not write that down. I have already memorised it." },
        { t: "Do you know who it was?", a: "“H. and I., 1979”. I have a suspicion. My name is Ingrid." },
        { t: "That table wants sanding down.", a: "You will do no such thing. … For reasons of heritage conservation." } ] },
    { says: "Today I escorted a snail across the property line. It took two hours.",
      answers: [
        { t: "What did you talk about?", a: "Boundaries. She was really very reasonable." },
        { t: "Couldn’t you have carried her?", a: "Without her consent?" },
        { t: "Two hours for one snail?", a: "Do not rush me. She did not either." } ] },
    { says: "Tell me, do you water from above or from below? Think carefully. It is how we classify people here.",
      answers: [
        { t: "From above. With feeling.", a: "“With feeling” is not an angle. But very well." },
        { t: "Which group would you like me in?", a: "The small one. So far it is only me." },
        { t: "I water whichever way it comes out.", a: "That group meets elsewhere." } ] },
    { says: "I have lost a button. It is presumably on your side. Legally speaking, that puts it abroad.",
      answers: [
        { t: "I shall find it and extradite it.", a: "No form required. That is a token of trust, in case you collect such things." },
        { t: "May I plant it?", a: "Buttons do not take here. I tried in 1983." },
        { t: "Then it belongs to me now.", a: "Wars have started that way. Small ones. With sewing kits." } ] },
    { says: "I have received a postcard from the seaside. The sand there is just lying about, completely unraked.",
      answers: [
        { t: "Would you like to go there one day?", a: "With the rake? Yes. … Very much, in fact." },
        { t: "Perhaps the tide rakes it.", a: "Twice a day. Punctually. That reconciles me somewhat." },
        { t: "Some people like it that way.", a: "Some people like gravel, too." } ] },
    { says: "Since Monday, the blackbird on the roof of your shed has been singing a different verse. No request for amendment was received.",
      answers: [
        { t: "Perhaps it is a draft.", a: "Then I shall expect a watermark." },
        { t: "I like the new verse.", a: "So … do I. The middle section is brave." },
        { t: "I could shoo it away.", a: "Then I should be obliged to shoo you away." } ] },
    { says: "You hum while you hoe. I have written down the tune. It lacks an ending.",
      answers: [
        { t: "What ending do you suggest?", a: "The proper one. Back to the tonic. And wash your hands." },
        { t: "I’m sorry, I’ll stop.", a: "I did not ask for that. I merely missed the ending." },
        { t: "I hum what I like.", a: "Yes. One can hear that." } ] },
    { says: "Forty years ago today I was elected Chair. There was one vote against. That was also mine. For the sake of form.",
      answers: [
        { t: "Many congratulations, Frau Kowalke.", a: "Nobody has ever said that before. I really do not know where to enter it." },
        { t: "Did you win over the opposition?", a: "We are working on it." },
        { t: "Perhaps it is time for someone new.", a: "Somebody said that once, in 1998. He now gardens on a balcony." } ] },
    { says: "No clouds were announced for today. And yet there is one. Do you see it? The one on the right. With that posture.",
      answers: [
        { t: "It looks like a sheep.", a: "Like an unregistered sheep." },
        { t: "It looks like a ring binder.", a: "You have a good eye. I do not say that often. I keep count." },
        { t: "I am busy.", a: "The sheep evidently is not." } ] },
    { says: "I wrote you a reminder and then tore it up. There was a misplaced comma in it.",
      answers: [
        { t: "I would have taken it, comma and all.", a: "That is very decent of you. And quite out of the question." },
        { t: "What was it about?", a: "That no longer matters. The subordinate clause was fundamentally wrong." },
        { t: "Shall I proofread the next one?", a: "You may propose commas. I shall place them." } ] },
    { says: "Sometimes, at night, I can hear the vegetables growing. They make a very quiet, regulation sound.",
      answers: [
        { t: "What sort of sound?", a: "“Hm.” Rather like that. “Hm.” Very soothing." },
        { t: "Do you have trouble sleeping?", a: "Since the house has been so quiet, now and then. But out here I manage." },
        { t: "Perhaps those are slugs.", a: "Now I can hear slugs. Thank you very much." } ] },
    { says: "The hedgehog is the fourth Herr Lehmann, incidentally. The office endures, only the hedgehog changes.",
      answers: [
        { t: "Who was the first?", a: "My husband named him. After his head of department. He snuffled in just the same way and also never appeared until after hours." },
        { t: "Is he elected?", a: "He is found in place. That is the older procedure." },
        { t: "So he’s replaceable.", a: "So are we all. One simply does not say so at breakfast." } ] },
    { says: "In 1987 my husband built a tool shed. Without a permit. I approved it retroactively. At night. By torchlight.",
      answers: [
        { t: "I would call that a love letter.", a: "It was a planning application. Two pages. He framed it all the same." },
        { t: "So such things are possible after all?", a: "With a form, everything is possible. Without a form, it is romance." },
        { t: "That was an abuse of office.", a: "Yes. My only one. I enjoyed it very much." } ] },
    { says: "On Tuesdays at four o’clock I never have appointments. I have not had one for years. Should you ever need one: not on Tuesdays at four o’clock.",
      answers: [
        { t: "What do you do then?", a: "I read to somebody. That is: I read. Aloud. In a certain direction." },
        { t: "I’ll remember that.", a: "Thank you. Until now, everybody has said “why”. I should have had to make up an answer." },
        { t: "So exactly when I would be free.", a: "Yes. Tuesdays are like that." } ] },
    { says: "Every plot is inspected. Except mine. In 1994 I offered myself an appointment, but I was unable to attend.",
      answers: [
        { t: "Shall I come and take a look?", a: "At mine? You? … I should have to sweep first. The lawn." },
        { t: "I’m sure you would pass.", a: "That is what everybody says who is not inspected. I say it, too." },
        { t: "How convenient.", a: "It is lonely. But convenient, yes." } ] },
    { says: "In this association, we use surnames. In 1981 an application was made for first names. It is in my drawer. Rather near the top.",
      answers: [
        { t: "Who submitted it?", a: "That is confidential. The handwriting is very tidy. It is mine." },
        { t: "One shouldn’t rush these things.", a: "Precisely. Forty-five years is no age for an application." },
        { t: "Then just decide it.", a: "“Just”. Nothing in this association has been “just” decided since 1974." } ] },
    { says: "I saw a rainbow early this morning. Six colours. The seventh had presumably called in sick.",
      answers: [
        { t: "Which one was missing?", a: "Indigo. But that is not a colour, that is an assertion." },
        { t: "Were you happy about it all the same?", a: "Six sevenths happy." },
        { t: "You mustn’t take it so literally.", a: "Then it is not a rainbow, then it is wet light." } ] },
    { says: "There was laughter on Plot 4. At half past eight. I looked into it, there was a reason. The case is closed.",
      answers: [
        { t: "What was the reason?", a: "A hat in the pond. It was not my hat. Otherwise it would not have been a reason." },
        { t: "Did you laugh, too?", a: "Once. Inwardly. That is not notifiable." },
        { t: "Is that not allowed?", a: "It is allowed. But not just like that." } ] },
    { says: "I have weighed my pencil. Four grams. In the spring it was still six. Two grams, therefore, are minutes.",
      answers: [
        { t: "And how much of that is about me?", a: "Half a gram. That is more than Number 9 has managed in ten years." },
        { t: "Why not buy a new one?", a: "This one is on the books. In both senses." },
        { t: "You really need a holiday.", a: "I had a holiday. In 1997. It rained, and nobody measured it." } ] },
    { says: "Today somebody greeted me on the path by raising his hat. I had to hold on to the hedge for a moment.",
      answers: [
        { t: "I should like to do that, too.", a: "You wear a straw hat. It counts as half. But the intention is noted." },
        { t: "Who was it?", a: "The wind, as it turned out. The hat came alone." },
        { t: "Hats are old-fashioned.", a: "So am I. We got on very well." } ] },
    { says: "I am reading a detective novel. On page 40, somebody steps into a flower bed in outdoor shoes. I now know who the culprit is.",
      answers: [
        { t: "What if it was the gardener?", a: "A gardener does not wear outdoor shoes to a flower bed. That is precisely what clears him." },
        { t: "Would you read to me some time?", a: "On Tuesdays I already read to somebody. He is a very attentive listener. Round, but attentive." },
        { t: "Please don’t give anything away.", a: "I have just done so. I withdraw it. Forget page 40." } ] },
    { says: "The tap by the path is dripping. Nineteen drops a minute. A week ago it was eighteen. It is becoming reckless.",
      answers: [
        { t: "I’ll tighten it.", a: "A quarter turn. No more. It should not feel ashamed." },
        { t: "Perhaps it’s only getting older.", a: "Then it has my sympathy. Nineteen, nevertheless." },
        { t: "Nineteen drops are nothing.", a: "Try telling that to the twentieth." } ] },
    { says: "I looked at your shed from the side today. It has a kindly profile. I had never noticed that before.",
      answers: [
        { t: "From your side?", a: "From my side. Yes. One has to step a little closer to the fence for it." },
        { t: "Do come in some time.", a: "I was speaking of the profile. One cannot see inside from there. … Unfortunately." },
        { t: "The roof leaks.", a: "One does not say that about somebody who is being complimented." } ] },
    { says: "I have calculated how often in my life I have said “Mhm”. It is a five-digit number.",
      answers: [
        { t: "Mhm.", a: "… That was very cleanly executed. With a short run-up." },
        { t: "And what does it mean?", a: "Depending on the emphasis, “yes”, “no” or “your hedge”." },
        { t: "Why not speak in full sentences?", a: "I save full sentences for formal warnings." } ] },
    { says: "A child asked me today whether I am the queen here. I consulted the statutes. They contain nothing to the contrary.",
      answers: [
        { t: "Then I shall bow.", a: "Only slightly. Otherwise one sees the hat from above, and it is crooked." },
        { t: "What did you tell the child?", a: "“Acting queen.” The child was satisfied." },
        { t: "You are the Chair.", a: "Thank you. I had forgotten it for a morning. It was a lovely morning." } ] },
    { says: "There are two kinds of people. Those who roll up the hose. And those who once had a hose.",
      answers: [
        { t: "I roll it up.", a: "Clockwise or anticlockwise? No, do not tell me. I should like to go on hoping for a while." },
        { t: "I have a watering can.", a: "A third kind. I shall have to extend the card index." },
        { t: "There are more important things.", a: "Yes. Those are then left lying about as well." } ] },
    { says: "For years the postman has brought me the same three brochures. Today there were two. I am concerned.",
      answers: [
        { t: "About the brochure?", a: "About the postman. The third was always the one with the garden furniture. He knows that I like it." },
        { t: "I could write to you.", a: "With a return address? Then I should have to reply. … I do have writing paper." },
        { t: "Less paper is a good thing.", a: "For the trees. I, however, am not a tree." } ] },
    { says: "I tried to spend a whole afternoon without writing anything down. After eleven minutes I wrote down how it was going.",
      answers: [
        { t: "Eleven minutes is a start.", a: "It was ten. I needed the eleventh for the minutes." },
        { t: "And how was it going?", a: "“Restlessly.” Underlined twice. The second line did me good." },
        { t: "That’s hardly an achievement.", a: "Do try it. I shall time you." } ] },
    { says: "Have you ever watched a tomato turn red? One has to be very discreet. It notices.",
      answers: [
        { t: "Where do you look, then?", a: "At the lettuce next to it. And across only out of the corner of my eye." },
        { t: "Perhaps it blushes because of you.", a: "The last time anybody said such a thing to me was in 1978. At an association fête. He had a pocket knife with him." },
        { t: "That’s just the sun.", a: "You do like to take the mystery out of things, do you not?" } ] },
    { says: "I saw a light on at yours yesterday. In the shed. At 21:14. It looked like somebody who is still there.",
      answers: [
        { t: "Did it bother you?", a: "No. On the contrary. I left mine on a little longer, too. Until 21:30." },
        { t: "I was reading the statutes.", a: "Which part? … No, do not tell me. I should like to imagine it." },
        { t: "Do you watch me in the evenings?", a: "I watch the path. Your window merely gets in its way." } ] },
    { says: "The clubhouse is missing a roof tile. One can now see a small piece of sky there. It is not even square.",
      answers: [
        { t: "Perhaps we could leave it that way.", a: "A permanent sky. In the clubhouse. … I shall put it on the agenda. At the very bottom, where it is quiet." },
        { t: "I have a spare roof tile.", a: "What shade? “Red” is not an answer. There are eleven reds." },
        { t: "Then the rain will get in.", a: "It rains on agenda item three. That one was contentious in any case." } ] },
    { says: "I looked for the word “cosy” in our statutes. It does not occur. “Courgette” occurs 114 times.",
      answers: [
        { t: "Alphabetically, the two are neighbours.", a: "I had never noticed that. They live wall to wall. And do not speak to each other." },
        { t: "Shall we apply for it?", a: "“We.” … I should first have to check whether there is a form for that." },
        { t: "Courgettes are enough for me.", a: "For me, too. That was precisely the finding." } ] },
    { says: "There are nine hundred and twelve daisies on my lawn. Yesterday there were nine hundred and eleven. I have welcomed the new one.",
      answers: [
        { t: "What is her name?", a: "912. She has not yet commented on it." },
        { t: "May one pick one?", a: "Then the list would no longer be correct. … One. I shall count in another direction meanwhile." },
        { t: "Something new is growing at mine, too.", a: "Yes. I have seen it. It is called ground elder, and I do not welcome it." } ] },
    ],
    last: [
    { says: "This evening, then. I am not nervous. I have merely sharpened the pencil three times.",
      answers: [
        { t: "I look forward to your visit.", a: "It is an inspection. But I did … hear that." },
        { t: "Should I prepare anything?", a: "Order. And as few surprises as possible." },
        { t: "Couldn’t we skip it?", a: "In 1996 the inspection was skipped. We do not speak of 1996." } ] },
    { says: "Six o’clock, then. I shall be bringing the good clipboard. The one with the spring. Do not read anything into it.",
      answers: [
        { t: "I am honoured.", a: "So you should be. Privately." },
        { t: "What does the spring do?", a: "Click. It is a deeply satisfying click." },
        { t: "Is the old one broken?", a: "The old one is “in reserve”. As am I, on Wednesdays." } ] },
    { says: "Inspection today. I rehearsed the route yesterday. Four hundred paces. You will not enjoy twelve of them.",
      answers: [
        { t: "Which twelve?", a: "You would like to know that, wouldn’t you. The ones by the hedge." },
        { t: "I shall walk those twelve with you.", a: "There is no provision for that. … On my left. In step." },
        { t: "Can’t you take a short cut?", a: "It starts with short cuts. Then comes gravel." } ] },
    { says: "Should I sound strict this evening: that is my official voice. I still have the other one. Somewhere.",
      answers: [
        { t: "I should like to hear the other one some day.", a: "That was it just now. You were not paying attention." },
        { t: "I like the strict one.", a: "Then you are in luck this evening." },
        { t: "Let’s put it behind us.", a: "Before us. Behind us there is only the shed." } ] },
    { says: "I have prepared three stern sentences for this evening. Two of them I should prefer not to need.",
      answers: [
        { t: "And the third?", a: "“Good evening.” I can say that very sternly." },
        { t: "I’m doing my best.", a: "I have seen that. I see it all week, after all." },
        { t: "Are you threatening me?", a: "I am rehearsing. From the outside it sounds similar." } ] },
    { says: "Eighteen hundred hours. Should it rain, the inspection will be held beneath an umbrella. I have one. It is sufficient for one and a half persons.",
      answers: [
        { t: "I’ll be the half.", a: "Then your left shoulder will get wet. I could hold the clipboard over it." },
        { t: "No rain is forecast.", a: "None was forecast when I bought the umbrella, either." },
        { t: "Then I shall stay inside.", a: "The hedge stays outside. Let that be an example to you." } ] },
    { says: "This evening I shall look at the hedge first. I am telling you this although I ought not to. It simply slipped out.",
      answers: [
        { t: "I didn’t hear a thing.", a: "Exemplary. I did not say a thing, either. The hedge first." },
        { t: "Thank you for the hint.", a: "That was not a hint. That was a cough with words in it." },
        { t: "You do that every time.", a: "Yes. But today I told you about it." } ] },
    { says: "Do you know what I like about inspections? One walks side by side and has a reason for it.",
      answers: [
        { t: "One wouldn’t need a reason.", a: "That is easily said. I shall enter one all the same. To be on the safe side." },
        { t: "And the clipboard.", a: "And the clipboard. One would not know what to do with one’s hands otherwise." },
        { t: "I like it when they’re over.", a: "Then we shall walk slowly today." } ] },
    ],
  },
  notices: {
    middle: [
    `<p>Re: <b>Dripping noises.</b> Watering cans are to be operated in such a manner that the sound of watering remains recognisable as such.</p>`,
    `<p>Re: <b>Garden gnomes.</b> The permitted maximum remains zero point five per plot. Applications for half gnomes are to be addressed to the committee.</p>`,
    `<p>Re: <b>Bees.</b> Visiting bees must report to the clubhouse by 10:00. To date, no bee has complied.</p>`,
    `<p>Re: <b>Greetings.</b> Members are reminded that “Morning” may be used in the morning only, and only once. “Morning, morning” constitutes a speech.</p>`,
    `<p>Re: <b>Oversized vegetables.</b> Pursuant to § 14 b, the cultivation of pumpkins over 5 kg is prohibited <b>without exception</b>. Signed, Kowalke. <i>(The words “without exception” have since been underlined somewhat more faintly.)</i></p>`,
    `<p>Re: <b>Wheelbarrows.</b> At night, wheelbarrows are to be parked with the wheel facing north. Wheelbarrows unable to find north are to be accompanied.</p>`,
    `<p>Re: <b>Earthworms.</b> The population has been recounted. It stands at 4,012. Would whoever is missing the twelfth please come forward. He is quite well.</p>`,
    `<p>Re: <b>Conversations with plants.</b> These are permitted, provided the plant does not reply to any material extent.</p>`,
    `<p>Re: <b>Clouds.</b> Shade cast by clouds must be reported to the committee. Forms are available in the shade.</p>`,
    `<p>Re: <b>The missing rake.</b> The association rake has been found. It was against the wall the entire time. The wall has been cautioned.</p>`,
    `<p>Re: <b>Barbecue smells.</b> The smell of bratwurst may only cross a plot boundary if the bratwurst follows.</p>`,
    `<p>Re: <b>Moles.</b> The application to extend the tunnel network has been refused. The decision was posted into Mound 3.</p>`,
    `<p>Re: <b>Lost property.</b> The following have been found: one glove (left), one wellington boot (left) and one very tidy hairpin. The hairpin has already been collected. By me.</p>`,
    `<p>Re: <b>“Most Beautiful Compost Heap” competition.</b> The jury was unable to agree. The jury consists of one person.</p>`,
    `<p>Re: <b>Sunflowers.</b> Sunflowers are to turn towards the sun, not towards the Chair. It was flattering, but inappropriate.</p>`,
    `<p>Re: <b>Quiet laughter.</b> Quiet laughter is permitted all day. Giggling must be submitted in writing.</p>`,
    `<p>Re: <b>Scarecrows.</b> The scarecrow by the clubhouse was twice invited to become a member, in error. It has accepted.</p>`,
    `<p>Re: <b>Puddles.</b> Puddles over 40 cm are deemed bodies of water and must be equipped with a lifebelt. The lifebelt may be a doughnut.</p>`,
    `<p>Re: <b>The time.</b> The association clock is three minutes fast. This is intentional. Punctuality is not an upper limit.</p>`,
    `<p>Re: <b>Correction.</b> Yesterday’s notice was missing a full stop. It is hereby supplied: <b>.</b></p>`,
    `<p>Re: <b>Hedge birds.</b> Nesting in the hedge is permitted, provided this does not take the hedge above 1.25 m. Tall birds are requested to sit down.</p>`,
    `<p>Re: <b>Keys.</b> The key to the clubhouse is hanging on the hook. The key to the hook is still being sought.</p>`,
    `<p>Re: <b>Water.</b> Water used for watering need not be returned afterwards. This has become established practice.</p>`,
    `<p>Re: <b>Gate.</b> The gate squeaks at a higher pitch when opening than when closing. It has been resolved to regard this as a greeting.</p>`,
    `<p>Re: <b>Butterflies.</b> Overflight has been approved. A comprehensible direction of flight is requested.</p>`,
    `<p>Re: <b>Name tags.</b> Plants must be labelled on demand. The plant need not wear the name if it does not wish to.</p>`,
    `<p>Re: <b>Smell of coffee.</b> The smell of coffee on Thursday morning could not be attributed to any plot. The committee will gladly investigate it again, should the opportunity arise.</p>`,
    `<p>Re: <b>Slugs.</b> The dress code has been dropped. Nobody could be found who was willing to serve it on them.</p>`,
    `<p>Re: <b>Minutes.</b> In the minutes of the last meeting, “unanimously” has been struck out and replaced by “I”.</p>`,
    `<p>Re: <b>Courgettes.</b> The depositing of courgettes outside other members’ sheds is deemed a change of residence from the third courgette onwards.</p>`,
    `<p>Re: <b>Hammocks.</b> Hammocks are permitted, provided the person lying in them gives the impression at all times of being just about to get up.</p>`,
    `<p>Re: <b>Moon.</b> At full moon, outdoor lighting is to be extinguished. Double lighting is uneconomical.</p>`,
    `<p>Re: <b>Whistling in the garden.</b> Whistling is permitted up to and including G major. Minor keys require an occasion.</p>`,
    `<p>Re: <b>Ivy.</b> The ivy on the clubhouse has reached Window 2 and has been asked to knock there.</p>`,
    `<p>Re: <b>Association flag.</b> The flag is at half-mast. There is no cause for mourning. The rope is stuck.</p>`,
    `<p>Re: <b>Falling leaves.</b> Yesterday, a single leaf fell without prior notice. Witnesses are asked to come forward.</p>`,
    `<p>Re: <b>Front gardens.</b> The term “front garden” is misleading, as no main garden could be proven to exist. The matter is in abeyance.</p>`,
    `<p>Re: <b>Dragonflies.</b> Hovering does not constitute parking. The Chair was mistaken and apologises to the dragonfly.</p>`,
    `<p>Re: <b>Marble cake.</b> A slice of marble cake has been found on a fence post near Plot 17. The finder may keep it. The finder knows who that is.</p>`,
    `<p>Re: <b>Notices.</b> This notice is an exercise. Please move along. Thank you, that was very orderly.</p>`,
    `<p>Re: <b>Wanderlust.</b> Wanderlust is to be handed in at the gate and may be collected again on leaving the grounds.</p>`,
    `<p>Re: <b>Silence.</b> On Wednesday, between 14:10 and 14:12, there was complete silence. The committee thanks all those involved.</p>`,
    ],
    last: [
    `<p>Re: <b>Inspection of Plot 17.</b> Today, 18:00. Sturdy footwear and inner composure are requested.</p>`,
    `<p>Re: <b>Inspection, today, 18:00.</b> The path has been swept, the clipboard oiled. There is no cause for concern. There is, however, opportunity.</p>`,
    `<p>Re: <b>Today’s inspection of Plot 17.</b> Spectators are not admitted. The hedgehog is exempt. He has a season ticket.</p>`,
    `<p>Re: <b>Inspection, 18:00.</b> Please bring: one plot. Everything else will be provided.</p>`,
    `<p>Re: <b>Inspection, today, 18:00.</b> The weather has been informed in writing. A reply is pending, but it is expected to be accommodating.</p>`,
    `<p>Re: <b>Inspection of Plot 17, today.</b> The Chair requests that no flowers be brought. Unless they are growing there.</p>`,
    `<p>Re: <b>Inspection, 18:00.</b> The pencil has been sharpened, the eraser is at the ready. Both are to be understood as signs of good will.</p>`,
    `<p>Re: <b>Today, 18:00.</b> The inspection will take place. That is not a threat, that is a date with regulations.</p>`,
    ],
  },
  noticeEffects: {
    rain: [
    `<p>Re: <b>Rain, approved.</b> The application submitted by the sky yesterday evening has been granted. The hedge has got wind of it and is taking advantage.</p>`,
    `<p>Re: <b>Precipitation.</b> It has rained, and on all plots equally. The committee has seldom seen so fair a distribution. The hedge took seconds.</p>`,
    ],
    openDay: [
    `<p>Re: <b>Open Gate Day.</b> The gate is open today. Outsiders may be recognised by their enthusiasm and will pay accordingly.</p>`,
    `<p>Re: <b>Visitors.</b> A skittles club is touring the grounds today. It takes every radish for a rarity. Members are requested not to correct it.</p>`,
    ],
    choir: [
    `<p>Re: <b>Association choir practice.</b> The choir is rehearsing in the clubhouse today, exceptionally at midday. All four verses are to be expected. Beside that, nothing else will signify.</p>`,
    `<p>Re: <b>Singing during the Midday Quiet.</b> The choir applied for an exemption and sang the application to the committee. The committee consented after the first verse in order to avoid the second. In vain.</p>`,
    ],
    compost: [
    `<p>Re: <b>Compost, special allocation.</b> The stocktaking has revealed a surplus. It is steaming. Prompt collection is requested.</p>`,
    `<p>Re: <b>Overtime worked by the compost.</b> The compost worked through the night. It was offered time off in lieu. It fermented.</p>`,
    ],
    heat: [
    `<p>Re: <b>Heat leave.</b> Owing to the warmth, the following have the day off: the hedge. Everybody else will rest somewhat earlier. Shade is to be shared fairly.</p>`,
    `<p>Re: <b>Temperature.</b> The clubhouse thermometer has exceeded the permitted maximum and has been cautioned. The hedge has suspended growth as a precaution, and the committee will be lying down early.</p>`,
    ],
  },
};
