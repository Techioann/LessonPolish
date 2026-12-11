/* Colours of sentence parts: [colour key, label, heading, description, example] */
KURS.role = [
  ['M', 'Subject', 'Who or what does the action?', 'Comes before the verb in a normal sentence.', 'The cat sleeps.'],
  ['D', 'Verb', 'What happens?', 'The action or state. Every sentence needs one.', 'The cat sleeps.'],
  ['B', 'Object', 'Who or what receives the action?', 'Comes after the verb.', 'She reads a book.'],
  ['C', 'Time', 'When?', 'Often at the end or at the start.', 'We met yesterday.'],
  ['Ms', 'Place', 'Where?', 'Usually after the verb or the object.', 'They live in London.'],
  ['N', 'Manner', 'How?', 'Describes the way of doing something.', 'He drives carefully.'],
  ['W', 'Extra', 'Link words and other parts', 'Joins parts or adds information.', 'Because it was cold, we stayed in.']
];

KURS.gramatyka = [
  {
    obrazek: '🧱', tytul: 'Parts of speech',
    bloki: [
      ['tab', 'The eight parts of speech', ['Part of speech', 'What it does', 'Example'], [['noun', 'names a person, place or thing', 'dog, London, happiness'], ['pronoun', 'replaces a noun', 'he, they, this'], ['verb', 'shows an action or state', 'run, be, think'], ['adjective', 'describes a noun', 'big, red, interesting'], ['adverb', 'describes a verb or adjective', 'quickly, very, here'], ['preposition', 'shows place, time, direction', 'in, on, at, to'], ['conjunction', 'joins words and clauses', 'and, but, because'], ['interjection', 'a short exclamation', 'Oh! Wow! Ouch!']]]
    ]
  },
  {
    obrazek: '🧩', tytul: 'Parts of a sentence and word order',
    bloki: [
      ['t', 'The basic English word order is fixed: Subject – Verb – Object. Unlike in some other languages, you cannot change the order freely.'],
      ['z', [['My sister', 'subject', 'M'], ['often reads', 'verb', 'D'], ['comics', 'object', 'B'], ['in the garden', 'place', 'Ms'], ['on Sundays.', 'time', 'C']]],
      ['tab', 'The usual order', ['Place in the sentence', 'Part', 'Example'], [['1', 'subject', 'She'], ['2', 'verb', 'plays'], ['3', 'object', 'tennis'], ['4', 'manner', 'well'], ['5', 'place', 'at the club'], ['6', 'time', 'every Friday']]],
      ['u', 'The verb must be in the sentence: not “She happy” but “She is happy”. And the subject must be present: not “Is raining” but “It is raining”.']
    ]
  },
  {
    obrazek: '⏱️', tytul: 'Tenses at a glance',
    bloki: [
      ['tab', 'The main tenses', ['Tense', 'Form', 'Example', 'Use'], [['present simple', 'verb (+ s)', 'She works.', 'habits, facts'], ['present continuous', 'am / is / are + -ing', 'She is working.', 'now, temporary'], ['past simple', 'verb + ed / irregular', 'She worked.', 'finished past'], ['past continuous', 'was / were + -ing', 'She was working.', 'in progress in the past'], ['present perfect', 'have / has + participle', 'She has worked.', 'experience, result now'], ['present perfect continuous', 'have been + -ing', 'She has been working.', 'duration until now'], ['past perfect', 'had + participle', 'She had worked.', 'before another past event'], ['future (will)', 'will + base verb', 'She will work.', 'decisions, predictions'], ['future (going to)', 'am / is / are going to', 'She is going to work.', 'plans, evidence'], ['future perfect', 'will have + participle', 'She will have worked.', 'finished by a future time']]],
      ['w', 'For the forms of the most common verbs, open “Verb tables” in the menu.']
    ]
  },
  {
    obrazek: '📰', tytul: 'Articles',
    bloki: [
      ['tab', 'a, an, the or nothing', ['Article', 'When', 'Example'], [['a / an', 'one of many, first mention', 'I saw a dog.'], ['the', 'known, only one, second mention', 'The dog was black.'], ['no article', 'general plural / uncountable', 'Dogs are loyal. Milk is healthy.']]],
      ['w', 'Use “an” before a vowel letter: an apple, an egg. Two exceptions to learn: an hour (not “a hour”) and a university (not “an university”).']
    ]
  },
  {
    obrazek: '🔗', tytul: 'Prepositions of time and place',
    bloki: [
      ['tab', 'at, on, in', ['Word', 'Time', 'Place'], [['at', 'at 5 o’clock, at night, at the weekend', 'at the door, at school, at the bus stop'], ['on', 'on Monday, on 5 May, on my birthday', 'on the table, on the wall, on the second floor'], ['in', 'in July, in 2020, in the morning, in summer', 'in the room, in London, in a car']]],
      ['tab', 'Other useful prepositions', ['Word', 'Meaning', 'Example'], [['from … to', 'start and end', 'from Monday to Friday'], ['for', 'a period', 'for two weeks'], ['since', 'a starting point', 'since 2020'], ['during', 'inside a period', 'during the film'], ['by', 'not later than / means', 'by Friday, by bus'], ['between', 'in the middle of two', 'between the bank and the shop']]]
    ]
  },
  {
    obrazek: '➕', tytul: 'Adjectives and adverbs',
    bloki: [
      ['t', 'An adjective describes a noun and goes BEFORE it: a big house. An adverb describes a verb, an adjective or another adverb. Many adverbs end in -ly.'],
      ['tab', 'From adjective to adverb', ['Adjective', 'Adverb', 'Rule'], [['quick', 'quickly', 'add -ly'], ['happy', 'happily', 'y → ily'], ['good', 'well', 'irregular'], ['fast', 'fast', 'the same'], ['hard', 'hard', 'the same (hardly means “almost not”)']]],
      ['tab', 'Order of adjectives (opinion → fact)', ['Order', 'Type', 'Example'], [['1', 'opinion', 'lovely'], ['2', 'size', 'small'], ['3', 'age', 'old'], ['4', 'colour', 'red'], ['5', 'origin', 'Italian'], ['6', 'material', 'leather'], ['', 'together', 'a lovely small old red Italian leather bag']]]
    ]
  },
  {
    obrazek: '❓', tytul: 'Questions and negatives',
    bloki: [
      ['tab', 'Make questions and negatives', ['Tense', 'Positive', 'Negative', 'Question'], [['present simple', 'He works.', 'He doesn’t work.', 'Does he work?'], ['past simple', 'He worked.', 'He didn’t work.', 'Did he work?'], ['present continuous', 'He is working.', 'He isn’t working.', 'Is he working?'], ['present perfect', 'He has worked.', 'He hasn’t worked.', 'Has he worked?'], ['future', 'He will work.', 'He won’t work.', 'Will he work?'], ['can', 'He can work.', 'He can’t work.', 'Can he work?']]],
      ['w', 'Question tags: He is tired, isn’t he? / You don’t like tea, do you? A positive sentence gets a negative tag, and a negative sentence gets a positive tag.']
    ]
  },
  {
    obrazek: '🌀', tytul: 'Conditionals',
    bloki: [
      ['tab', 'Four types', ['Type', 'If clause', 'Result', 'Example'], [['zero', 'present simple', 'present simple', 'If you heat ice, it melts.'], ['first', 'present simple', 'will + base', 'If it rains, I will stay in.'], ['second', 'past simple', 'would + base', 'If I were rich, I would travel.'], ['third', 'past perfect', 'would have + participle', 'If I had known, I would have come.']]],
      ['u', 'Never use “will” or “would” directly after “if” in the if-clause (with the usual meaning).']
    ]
  },
  {
    obrazek: '🔁', tytul: 'Active, passive and reported speech',
    bloki: [
      ['tab', 'Active and passive', ['Active', 'Passive'], [['They make cars here.', 'Cars are made here.'], ['Someone stole it.', 'It was stolen.'], ['They will finish it.', 'It will be finished.'], ['They have repaired it.', 'It has been repaired.']]],
      ['tab', 'Reported speech: tense moves back', ['Direct', 'Reported'], [['“I am tired.”', 'He said he was tired.'], ['“I will go.”', 'He said he would go.'], ['“I have finished.”', 'He said he had finished.'], ['“Where is it?”', 'He asked where it was.']]]
    ]
  },
  {
    obrazek: '🔡', tytul: 'Irregular verbs: the most important ones',
    bloki: [
      ['tab', 'Base – past simple – past participle', ['Base', 'Past simple', 'Past participle'], [['be', 'was / were', 'been'], ['begin', 'began', 'begun'], ['break', 'broke', 'broken'], ['bring', 'brought', 'brought'], ['buy', 'bought', 'bought'], ['choose', 'chose', 'chosen'], ['come', 'came', 'come'], ['do', 'did', 'done'], ['drink', 'drank', 'drunk'], ['drive', 'drove', 'driven'], ['eat', 'ate', 'eaten'], ['fall', 'fell', 'fallen'], ['find', 'found', 'found'], ['forget', 'forgot', 'forgotten'], ['get', 'got', 'got'], ['give', 'gave', 'given'], ['go', 'went', 'gone'], ['have', 'had', 'had'], ['know', 'knew', 'known'], ['leave', 'left', 'left'], ['make', 'made', 'made'], ['meet', 'met', 'met'], ['read', 'read', 'read'], ['run', 'ran', 'run'], ['say', 'said', 'said'], ['see', 'saw', 'seen'], ['sell', 'sold', 'sold'], ['sit', 'sat', 'sat'], ['sleep', 'slept', 'slept'], ['speak', 'spoke', 'spoken'], ['take', 'took', 'taken'], ['tell', 'told', 'told'], ['think', 'thought', 'thought'], ['write', 'wrote', 'written']]]
    ]
  }
];
