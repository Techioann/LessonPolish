/* Texts for the interface of the extra pages, and the reading texts.
   Each text: title, picture, text (paragraphs separated by a new line), slowa = help for hard words {word as it appears (lower case): [picture, base form, meaning]},
   pytania = [[question, correct answer, wrong, wrong]] */
KURS.napisy = {
  loc: 'en',
  wykres: { tytul: 'Your last 14 days', opis: 'Days when you studied:', cel: 'goal 20' },
  polecone: 'Your next lessons:',
  czyt: {
    tytul: 'Reading', intro: 'Short texts for every level. Click a word you do not know and add it to your flashcards. Then answer the questions.',
    slowZapisanych: 'Words added from reading', doPowtorek: 'Go to review', slow: 'words',
    klik: 'Click any word in the text to see its meaning.', panelPusty: 'The meaning of the word you click will appear here.',
    pytania: 'Questions', zaliczone: 'Well done! Score:', jeszczeRaz: 'Read the text again and try once more. Score:',
    wszystkie: 'All texts', nastepny: 'Next text', dodaj: 'Add to my flashcards', dodano: 'Added!', juzJest: 'Already in your flashcards',
    brakHasla: 'No entry for this word yet.', doSlownika: 'Search the dictionary', wlasna: 'Write your own note (the meaning)'
  },
  pis: {
    tytul: 'Writing', intro: 'One small task a day. Write, check yourself with the list, then compare with an example.',
    dzis: 'Today’s task', zadanie: 'Task', minimum: 'Write at least', zdan: 'sentences', slow: 'words', zacznij: 'Start writing here…',
    twojTekst: 'Your text', lista: 'Self-check list', koniec: 'I am done', juzGotowe: 'Done', zaMalo: 'Write at least',
    brawo: 'Well done! This writing day is counted.', wzor: 'An example text',
    porownaj: 'Do not copy it. Compare: what did you do in the same way? What can you add next time?',
    inne: 'Other tasks at this level', zapis: 'Your text is saved only in this browser.'
  },
  bl: {
    tytul: 'Common mistakes', intro: 'These are mistakes that learners make very often, especially speakers of Polish. Read the wrong sentence, try to correct it in your head, then check.',
    pokaz: 'Show the correct sentence', ukryj: 'Hide', testTytul: 'Test yourself', start: 'Start (8 questions)', jeszczeRaz: 'Try again',
    ktore: 'Which sentence is correct?', wynik: 'Score:'
  }
};

KURS.napisy.feed = {
 "tytul": "Feed",
 "dlaczego": "Why is it wrong?",
 "znaczy": "means",
 "pasuje": "fits here",
 "przewin": "Next",
 "slowo": "Word",
 "pokazDef": "Show the meaning",
 "ukryjDef": "Hide the meaning",
 "zapisz": "Save to flashcards",
 "zapisano": "Saved",
 "wSlowniku": "Dictionary",
 "ktoreSlowo": "Which word?",
 "uzupelnij": "Fill the gap",
 "cwiczenie": "Exercise",
 "wskazowka": "Tip",
 "uwaga": "Careful",
 "blad": "Common mistake",
 "popraw": "Show the correct sentence",
 "ukryj": "Hide",
 "czytanie": "Reading",
 "dobrze": "✅ Correct!",
 "zle": "❌ The answer is:",
 "licznik": "Cards seen:",
 "wszystkie": "All",
 "odNowa": "You have seen every card for this level! Starting again, in a new order."
};

KURS.teksty = {
  A1: [
    {
      obrazek: '🌅', tytul: 'My morning',
      tekst: 'My name is Anna. I am twenty years old. I live in a small flat with my brother.\nI get up at seven o’clock. I have breakfast: bread, eggs and tea. Then I go to school by bus. I like my school. My teacher is very kind.',
      slowa: { 'o’clock': ['⏰', 'o’clock', 'used when the time is exactly on the hour'] },
      pytania: [['What time does Anna get up?', 'At seven o’clock.', 'At eight o’clock.', 'At six o’clock.'], ['How does Anna go to school?', 'By bus.', 'On foot.', 'By car.'], ['Who lives with Anna?', 'Her brother.', 'Her sister.', 'Her mother.']]
    },
    {
      obrazek: '☕', tytul: 'In the café',
      tekst: 'Tom is in a café. He is hungry and thirsty. The waiter comes.\n“Good afternoon. What would you like?”\n“I’d like a coffee and a sandwich, please.”\n“Here you are. That is eight dollars.”\nTom pays and says, “Thank you!” He sits near the window and looks at the street.',
      slowa: { 'waiter': ['🧑‍🍳', 'waiter', 'a person who brings food in a café'], 'pays': ['💵', 'pay', 'give money for something'] },
      pytania: [['What does Tom order?', 'A coffee and a sandwich.', 'Tea and soup.', 'Juice and an egg.'], ['How much does Tom pay?', 'Eight dollars.', 'Five dollars.', 'Eighteen dollars.'], ['Where does Tom sit?', 'Near the window.', 'Near the door.', 'In the garden.']]
    }
  ],
  A2: [
    {
      obrazek: '🏖️', tytul: 'A weekend by the sea',
      tekst: 'Last weekend my friends and I went to the sea. We left home at six o’clock in the morning and took the train. The journey was long, but we were happy.\nWe arrived at ten. The weather was sunny, so we swam in the sea and played volleyball on the beach. In the evening we ate fish and drank lemonade. I took a lot of photos.\nOn Sunday it rained, so we visited a museum. I want to go there again next summer.',
      slowa: { 'volleyball': ['🏐', 'volleyball', 'a team game with a ball and a net'], 'lemonade': ['🍋', 'lemonade', 'a sweet drink made from lemons'], 'museum': ['🏛️', 'museum', 'a place where you see old or important things'] },
      pytania: [['How did they travel to the sea?', 'By train.', 'By bus.', 'By plane.'], ['What did they do on Sunday?', 'They visited a museum.', 'They swam in the sea.', 'They played volleyball.'], ['What was the weather like on Saturday?', 'Sunny.', 'Rainy.', 'Windy.']]
    },
    {
      obrazek: '📱', tytul: 'My new phone',
      tekst: 'I bought a new phone yesterday. My old phone was five years old and very slow. The new phone is smaller, faster and cheaper than I expected.\nThe camera is much better than the camera on my old phone. I can take beautiful photos and send them to my family. The battery is also longer: I only need to charge it every two days.\nMy sister says I am always on the phone. She is probably right!',
      slowa: { 'battery': ['🔋', 'battery', 'it gives power to a phone'], 'charge': ['🔌', 'charge', 'fill a battery with power'], 'expected': ['🤔', 'expect', 'think that something will happen'] },
      pytania: [['When did the writer buy the phone?', 'Yesterday.', 'Last week.', 'Five years ago.'], ['What is better about the new phone?', 'The camera.', 'The colour.', 'The price of the old one.'], ['How often must the writer charge the phone?', 'Every two days.', 'Every day.', 'Every week.']]
    }
  ],
  B1: [
    {
      obrazek: '🌍', tytul: 'Learning a language',
      tekst: 'I have been learning English for three years, and I have made a lot of progress. At the beginning I was afraid to speak because I thought that I would make mistakes. Now I know that mistakes are normal. If I had not made so many mistakes, I would not have learnt so much.\nMy advice for other learners is simple. Study a little every day, read things that interest you, and talk to people whenever you can. Don’t wait until you feel perfect: nobody ever does.\nLast year I travelled to London, where I used English every day. It was difficult at first, but I got used to it quickly.',
      slowa: { 'progress': ['📈', 'progress', 'improvement over time'], 'whenever': ['🕐', 'whenever', 'at any time when'], 'learnt': ['📚', 'learn', 'past form of learn (British spelling)'] },
      pytania: [['How long has the writer been learning English?', 'Three years.', 'One year.', 'Ten years.'], ['What does the writer say about mistakes?', 'They are normal.', 'They should be avoided.', 'They are always dangerous.'], ['Where did the writer use English every day?', 'In London.', 'In Warsaw.', 'At school.']]
    },
    {
      obrazek: '🛒', tytul: 'The market',
      tekst: 'Every Saturday morning there is a market in the town square where farmers sell fresh vegetables, fruit, cheese and bread. People who live nearby come early to get the best products.\nMy grandmother, who has been going there for forty years, knows all the sellers. She says that the food which is sold at the market tastes better than the food in supermarkets, and it is usually cheaper too.\nIf the weather is bad, the market is smaller, but it is never cancelled. I used to go with her when I was a child. Now I go to help her carry the bags.',
      slowa: { 'farmers': ['🧑‍🌾', 'farmer', 'a person who grows food or keeps animals'], 'cancelled': ['❌', 'cancel', 'decide that something will not happen'], 'sellers': ['🧑‍💼', 'seller', 'a person who sells things'] },
      pytania: [['When is the market open?', 'On Saturday mornings.', 'Every day.', 'On Sunday evenings.'], ['How long has the grandmother been going to the market?', 'Forty years.', 'Four years.', 'Fourteen years.'], ['What does the writer do now?', 'Helps carry the bags.', 'Sells vegetables.', 'Never goes there.']]
    }
  ],
  B2: [
    {
      obrazek: '🏠', tytul: 'Working from home',
      tekst: 'Since the pandemic, millions of people have been working from home, and opinions about it are divided. Supporters argue that remote work saves time and money, because there is no need to commute. Employees can also organise their day more flexibly, which many of them believe improves their productivity.\nHowever, critics point out that working at home can be lonely. Although video calls help, they cannot fully replace the casual conversations that happen in an office. In addition, some people find it difficult to separate work from private life.\nIt seems that the best solution may be a compromise: a few days at home and a few days in the office. Companies that had insisted on full-time office work are now reconsidering their policies.',
      slowa: { 'commute': ['🚆', 'commute', 'travel regularly between home and work'], 'productivity': ['📈', 'productivity', 'how much work you can do in a given time'], 'compromise': ['🤝', 'compromise', 'an agreement where both sides give something up'], 'reconsidering': ['🔄', 'reconsider', 'think again about a decision'] },
      pytania: [['Why do supporters like remote work?', 'It saves time and money.', 'It is more lonely.', 'It needs video calls.'], ['What is one disadvantage mentioned?', 'It can be lonely.', 'It is always cheaper.', 'The journey is longer.'], ['What does the writer suggest?', 'A mixture of home and office.', 'Only office work.', 'Only home work.']]
    },
    {
      obrazek: '🔬', tytul: 'Sleep and memory',
      tekst: 'Scientists have long known that sleep is important for health, but recent research shows that it also plays a key role in memory. While we sleep, the brain sorts through the information it has received during the day. It keeps what is important and removes what is not.\nStudents who sleep well after studying remember much more than those who stay up all night. Had the second group slept, they would probably have performed better in their exams.\nExperts recommend between seven and nine hours of sleep for adults. They also advise avoiding screens before bed, since the light can make it harder to fall asleep.',
      slowa: { 'sorts': ['🗂️', 'sort', 'put things in order or in groups'], 'performed': ['🎭', 'perform', 'do something well or badly'], 'research': ['🔬', 'research', 'a careful study to find new facts'] },
      pytania: [['What does the brain do during sleep?', 'It sorts information.', 'It stops working.', 'It forgets everything.'], ['How much sleep do experts recommend for adults?', 'Seven to nine hours.', 'Four to six hours.', 'Ten to twelve hours.'], ['Why should we avoid screens before bed?', 'The light makes falling asleep harder.', 'They are expensive.', 'They are too loud.']]
    }
  ],
  C1: [
    {
      obrazek: '🤫', tytul: 'In praise of silence',
      tekst: 'In an age of constant notifications, silence has become a rare commodity. Rarely do we spend even an hour without some form of noise, be it music, traffic or the endless chatter of social media. Yet research suggests that silence is not merely pleasant; it appears to be essential for creative thought.\nHaving spent several days in a silent retreat, many participants report that their minds feel clearer and that they are better able to concentrate. It would be misleading, however, to claim that silence is a universal cure. For some people, prolonged quiet can be unsettling, and what soothes one person may well distress another.\nPerhaps the sensible conclusion is not that we should abandon noise altogether, but that we should deliberately create small islands of quiet in our daily routine.',
      slowa: { 'commodity': ['💎', 'commodity', 'something useful that can be bought or is valuable'], 'retreat': ['🏔️', 'retreat', 'a quiet place or time away from daily life'], 'unsettling': ['😟', 'unsettling', 'making you feel worried or uncomfortable'], 'soothes': ['😌', 'soothe', 'make calm'], 'deliberately': ['🎯', 'deliberately', 'on purpose'] },
      pytania: [['What does research suggest about silence?', 'It seems important for creative thought.', 'It is always harmful.', 'It makes people less productive.'], ['What does the writer say about silence as a cure?', 'It is not a universal cure.', 'It cures everyone.', 'It never helps.'], ['What conclusion does the writer offer?', 'Create small islands of quiet.', 'Remove all noise.', 'Ignore silence completely.']]
    },
    {
      obrazek: '🏙️', tytul: 'The future of cities',
      tekst: 'By 2050, nearly seven out of ten people will be living in cities. This unprecedented growth raises questions that planners can no longer afford to ignore. How can we house so many people without destroying the environment? What would a truly sustainable city look like?\nSome architects advocate dense, walkable neighbourhoods where shops, schools and workplaces are within easy reach, reducing the need for cars. Others place their faith in technology: sensors that manage traffic, buildings that generate their own energy, and rooftop gardens that clean the air.\nWhat is often overlooked, however, is that a city is not merely a collection of buildings. It is the people who live there that give it character, and any plan that neglects them is unlikely to succeed.',
      slowa: { 'unprecedented': ['🌟', 'unprecedented', 'never having happened before'], 'sustainable': ['♻️', 'sustainable', 'able to continue without harming the environment'], 'advocate': ['📣', 'advocate', 'publicly support an idea'], 'neglects': ['🙈', 'neglect', 'fail to give attention to'] },
      pytania: [['What will happen by 2050?', 'About seven in ten people will live in cities.', 'Cities will become smaller.', 'Cars will disappear.'], ['What do some architects propose?', 'Dense, walkable neighbourhoods.', 'More motorways.', 'Larger car parks.'], ['What is often overlooked?', 'The people who live in the city.', 'The price of buildings.', 'The weather.']]
    }
  ],
  C2: [
    {
      obrazek: '🎭', tytul: 'The paradox of choice',
      tekst: 'It is a commonplace of modern life that more choice means more freedom, and more freedom, in turn, more happiness. Yet a body of psychological research has called this comfortable assumption into question. Confronted with thirty varieties of jam, shoppers were, strikingly, less likely to buy any at all than those who were offered six.\nThe explanation, it seems, lies in the burden of comparison. Each additional option brings with it the nagging suspicion that a better one has been overlooked, so that even a good decision leaves a residue of regret.\nThis is not to say that choice is an evil. Rather, it suggests that wisdom may consist less in maximising our options than in knowing when to stop looking, a skill that, ironically, an abundance of options makes ever harder to acquire.',
      slowa: { 'commonplace': ['💬', 'commonplace', 'something very ordinary or often said'], 'strikingly': ['⚡', 'strikingly', 'in a way that surprises you'], 'nagging': ['😣', 'nagging', 'continuing to worry you'], 'residue': ['💧', 'residue', 'a small amount that remains'], 'abundance': ['🌾', 'abundance', 'a very large amount'] },
      pytania: [['What did the jam study show?', 'People offered fewer jams bought more often.', 'People always prefer more jams.', 'Nobody buys jam.'], ['What causes lasting regret, according to the text?', 'The suspicion that a better option exists.', 'The high price of options.', 'A lack of time.'], ['What does the writer see as wisdom?', 'Knowing when to stop looking.', 'Having the most options.', 'Never choosing.']]
    },
    {
      obrazek: '📜', tytul: 'The persistence of proverbs',
      tekst: 'Proverbs are the fossils of popular wisdom. Compressed into a handful of words, they preserve the experience of generations, and it is precisely their brevity that has allowed them to survive when more elaborate teachings have been forgotten.\nNor is their authority beyond challenge. “Look before you leap,” we are told; yet we are equally advised that “he who hesitates is lost.” A proverb, it turns out, is less a law than a lens: it does not tell us what to do, but invites us to see a situation in a particular light.\nIt is perhaps this very ambiguity that explains their longevity. A saying that fitted every occasion would convey nothing, whereas one that fits only some leaves room for the judgement of the speaker.',
      slowa: { 'compressed': ['🗜️', 'compress', 'make smaller or shorter'], 'brevity': ['✂️', 'brevity', 'being short'], 'hesitates': ['🤔', 'hesitate', 'pause before acting because you are not sure'], 'ambiguity': ['❔', 'ambiguity', 'having more than one possible meaning'], 'longevity': ['⏳', 'longevity', 'a long life or existence'] },
      pytania: [['Why have proverbs survived?', 'Because they are short.', 'Because they are very long.', 'Because they are new.'], ['What does the writer compare a proverb to?', 'A lens.', 'A law.', 'A map.'], ['What explains their longevity, according to the writer?', 'Their ambiguity.', 'Their strict rules.', 'Their length.']]
    }
  ]
};

/* Small helping words for the reading pages: word → [picture, base form, meaning] */
KURS.slowaPomocnicze = (function () {
  var s = {};
  function d(lista, emoji, baza, znaczenie) { lista.split(' ').forEach(function (w) { s[w] = [emoji, baza || w, znaczenie]; }); }
  d('i', '🙋', 'I', 'the word for yourself when you speak');
  d('you', '👉', 'you', 'the person or people you speak to');
  d('he', '👨', 'he', 'a man or boy that we already know about');
  d('she', '👩', 'she', 'a woman or girl that we already know about');
  d('it', '👆', 'it', 'a thing, an animal or a situation');
  d('we', '👫', 'we', 'me and other people');
  d('they', '👥', 'they', 'other people or things');
  d('my', '🙋', 'my', 'belonging to me');
  d('your', '👉', 'your', 'belonging to you');
  d('his', '👨', 'his', 'belonging to him');
  d('her', '👩', 'her', 'belonging to her (or: the person she)');
  d('our', '👫', 'our', 'belonging to us');
  d('their', '👥', 'their', 'belonging to them');
  d('me', '🙋', 'me', 'I, when I am the object of the verb');
  d('him', '👨', 'him', 'he, when he is the object of the verb');
  d('them', '👥', 'them', 'they, when they are the object of the verb');
  d('us', '👫', 'us', 'we, when we are the object of the verb');
  d('am is are', '🧍', 'be', 'a form of the verb “be”: to exist or to have a quality');
  d('was were', '🧍', 'be', 'past form of the verb “be”');
  d('been', '🧍', 'be', 'the past participle of “be”');
  d('have has', '🎁', 'have', 'to own, or a helper verb for the perfect tenses');
  d('had', '🎁', 'have', 'past form of “have”');
  d('do does', '✅', 'do', 'to perform an action, or a helper verb for questions and negatives');
  d('did', '✅', 'do', 'past form of “do”');
  d('a an', '🅰️', 'a / an', 'one (before a singular noun)');
  d('the', '👉', 'the', 'the known or specific one');
  d('and', '➕', 'and', 'joins words or sentences');
  d('but', '↔️', 'but', 'shows contrast');
  d('or', '🔀', 'or', 'shows a choice');
  d('so', '➡️', 'so', 'therefore; or very');
  d('because', '❓', 'because', 'for the reason that');
  d('although', '🌧️', 'although', 'in spite of the fact that');
  d('however', '↔️', 'however', 'but; in contrast');
  d('if', '🌦️', 'if', 'introduces a condition');
  d('than', '⚖️', 'than', 'used to compare two things');
  d('as', '🔗', 'as', 'like; at the same time as; because');
  d('to', '➡️', 'to', 'towards; also used before a verb');
  d('of', '🔗', 'of', 'belonging to; made from; about');
  d('in', '📦', 'in', 'inside; in a month, a year or a place');
  d('on', '⬆️', 'on', 'on a surface or a day');
  d('at', '📍', 'at', 'at a point, a place or a time');
  d('for', '🎯', 'for', 'for a person or purpose; for a period of time');
  d('with', '🤝', 'with', 'together with');
  d('from', '📤', 'from', 'starting at a place or time');
  d('by', '🚌', 'by', 'near; not later than; using a means (by bus)');
  d('about', '💬', 'about', 'on the subject of; approximately');
  d('after', '⏭️', 'after', 'later than');
  d('before', '⏮️', 'before', 'earlier than');
  d('during', '⏳', 'during', 'while something is happening');
  d('near', '📌', 'near', 'not far from');
  d('not', '🚫', 'not', 'makes a sentence negative');
  d('no', '🙅', 'no', 'the opposite of yes; not any');
  d('yes', '✅', 'yes', 'the answer that agrees');
  d('this that', '👇', 'this / that', 'shows one thing, near or far');
  d('these those', '👇', 'these / those', 'show many things, near or far');
  d('what', '📦', 'what', 'asks about a thing');
  d('who', '👤', 'who', 'asks about a person');
  d('where', '📍', 'where', 'asks about a place');
  d('when', '🕐', 'when', 'asks about a time');
  d('why', '🤔', 'why', 'asks about a reason');
  d('how', '🔧', 'how', 'asks about the way');
  d('which', '👉', 'which', 'asks about a choice; or joins a clause about a thing');
  d('there', '📍', 'there', 'in that place; also used in “there is / there are”');
  d('here', '📍', 'here', 'in this place');
  d('very', '➕', 'very', 'to a high degree');
  d('also', '➕', 'also', 'in addition');
  d('too', '➕', 'too', 'also; more than needed');
  d('just', '👌', 'just', 'only; a moment ago');
  d('only', '1️⃣', 'only', 'and nobody or nothing else');
  d('now', '⏰', 'now', 'at this moment');
  d('then', '➡️', 'then', 'after that');
  d('still', '⏳', 'still', 'continuing until now');
  d('never', '🚫', 'never', 'not at any time');
  d('always', '♾️', 'always', 'every time');
  d('every each', '🔁', 'every / each', 'all, one by one');
  d('all', '🌐', 'all', 'the whole number or amount');
  d('some any', '🧺', 'some / any', 'an unspecified number or amount');
  d('much many', '📊', 'much / many', 'a large amount (much) or number (many)');
  d('more most', '➕', 'more / most', 'a larger amount; the largest amount');
  d('can could', '💪', 'can', 'to be able to; could is the past form');
  d('will would', '🔮', 'will', 'for the future; would is the past or polite form');
  d('should', '👍', 'should', 'used for advice');
  d('must', '❗', 'must', 'used for strong necessity');
  d('may might', '🤷', 'may / might', 'used for possibility');
  d('up', '⬆️', 'up', 'to a higher place');
  d('out', '↗️', 'out', 'away from the inside');
  d('into', '↘️', 'into', 'going to the inside of');
  d('over', '⤴️', 'over', 'above or across');
  d('again', '🔁', 'again', 'one more time');
  d('one', '1️⃣', 'one', 'the number 1, or a single thing');
  d('two', '2️⃣', 'two', 'the number 2');
  d('three', '3️⃣', 'three', 'the number 3');
d('name','🏷️','name','what a person or thing is called');
d('twenty','2️⃣','twenty','the number 20');
d('seven six eight ten five','🔢','number','a number (5, 6, 7, 8, 10)');
d('get','🤲','get','to receive, or to become; get up = leave your bed');
d('anna tom london','👤','name','a name');
d('saturday sunday','📅','day','a day of the week');
d('café','☕','café','a small restaurant for coffee and light food');
d('afternoon','☀️','afternoon','the time between noon and evening');
d('i’d','🙋','I would','short form of “I would”, used for polite requests');
d('sandwich','🥪','sandwich','two pieces of bread with food between them');
d('please','🙏','please','a polite word when you ask for something');
d('dollars','💵','dollar','money used in the USA');
d('says','💬','say','to speak words');
d('thank','🙏','thank','to tell someone you are grateful');
d('sits','🪑','sit','to be on a seat');
d('looks','👀','look','to turn your eyes to something');
d('last','⏪','last','the one before this; final');
d('weekend','🗓️','weekend','Saturday and Sunday');
d('went','🚶','go','past form of go');
d('left','👋','leave','past form of leave');
d('home','🏠','home','the place where you live');
d('o’clock','⏰','o’clock','used when the time is exactly on the hour');
d('took','🤲','take','past form of take');
d('sunny','☀️','sunny','with a lot of sun');
d('swam','🏊','swim','past form of swim');
d('ate','🍽️','eat','past form of eat');
d('drank','🥤','drink','past form of drink');
d('lot','📊','a lot','a large amount');
d('photos','📷','photo','a picture taken with a camera');
d('visited','🧳','visit','went to see a person or place');
d('next','⏭️','next','coming after this one');
d('summer','☀️','summer','the warmest season');
d('bought','🛒','buy','past form of buy');
d('yesterday','⏪','yesterday','the day before today');
d('camera','📷','camera','a device for taking photos');
d('better','👍','good','comparative of good');
d('beautiful','🌸','beautiful','very pretty');
d('send','📤','send','to make something go to another place');
d('family','👪','family','parents, children and other relatives');
d('probably','🤔','probably','very likely');
d('right','✅','right','correct');
d('english','📘','English','the language of England and many other countries');
d('made','🛠️','make','past form of make');
d('beginning','🏁','beginning','the start');
d('thought','💭','think','past form of think; also: an idea');
d('mistakes','😬','mistake','something done wrong');
d('normal','👌','normal','usual, not strange');
d('other','👉','other','different');
d('learners','🧑‍🎓','learner','a person who is learning');
d('simple','🧩','simple','easy to understand');
d('study','📚','study','to learn from books and lessons');
d('little','🤏','little','small in amount');
d('things','📦','thing','an object or an idea');
d('interest','💡','interest','the feeling of wanting to know more');
d('talk','🗣️','talk','to speak with someone');
d('people','👥','person','men, women and children');
d('don’t','🚫','do not','short form of do not');
d('until','⏳','until','up to the time when');
d('feel','💭','feel','to have a feeling or sensation');
d('perfect','💯','perfect','without any faults');
d('nobody','🙅','nobody','no person');
d('ever','♾️','ever','at any time');
d('london','🏙️','London','the capital of England');
d('used','🔁','use','past form of use');
d('first','1️⃣','first','before all others');
d('got','🤲','get','past form of get');
d('quickly','⚡','quickly','fast');
d('market','🛒','market','a place outside where people sell things');
d('town','🏘️','town','a place smaller than a city');
d('square','🟦','square','an open area in a town');
d('fresh','🥬','fresh','new and not old');
d('nearby','📍','nearby','not far away');
d('best','🏆','good','superlative of good');
d('products','📦','product','a thing that is made or grown to be sold');
d('going','🚶','go','moving');
d('forty','4️⃣','forty','the number 40');
d('food','🍽️','food','things we eat');
d('sold','💰','sell','past form of sell');
d('tastes','👅','taste','has a flavour');
d('supermarkets','🏬','supermarket','a big shop that sells food');
d('carry','🎒','carry','to hold and take somewhere');
d('bags','👜','bag','a container for carrying things');

  return s;
})();
