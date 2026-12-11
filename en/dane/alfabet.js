/* The 26 letters of the English alphabet: [small letter, example word, picture] */
KURS.alfabet = [
  ['a', 'apple', '🍎'], ['b', 'banana', '🍌'], ['c', 'cat', '🐈'], ['d', 'dog', '🐕'], ['e', 'elephant', '🐘'],
  ['f', 'fish', '🐟'], ['g', 'grapes', '🍇'], ['h', 'house', '🏠'], ['i', 'ice cream', '🍦'], ['j', 'juice', '🧃'],
  ['k', 'key', '🔑'], ['l', 'lemon', '🍋'], ['m', 'moon', '🌙'], ['n', 'nose', '👃'], ['o', 'orange', '🍊'],
  ['p', 'pizza', '🍕'], ['q', 'queen', '👑'], ['r', 'rainbow', '🌈'], ['s', 'sun', '☀️'], ['t', 'tree', '🌳'],
  ['u', 'umbrella', '☂️'], ['v', 'violin', '🎻'], ['w', 'watch', '⌚'], ['x', 'box', '📦'], ['y', 'yacht', '⛵'],
  ['z', 'zebra', '🦓']
];

/* Letter teams: two letters that work together as one unit of spelling. */
KURS.dwuznaki = [
  ['sh', 'ship', '🚢'], ['ch', 'chair', '🪑'], ['th', 'thumb', '👍'], ['ph', 'phone', '📱'],
  ['wh', 'whale', '🐋'], ['ck', 'clock', '🕰️'], ['ng', 'ring', '💍'], ['ee', 'bee', '🐝']
];

KURS.samogloski = ['a', 'e', 'i', 'o', 'u'];

KURS.ortografia = [
  {
    tytul: 'Plurals: one thing, many things',
    zasady: [
      'Most nouns: add -s. cat → cats, book → books.',
      'After s, x, z, ch, sh: add -es. bus → buses, box → boxes, watch → watches.',
      'Consonant + y: change y to -ies. baby → babies, city → cities. (Vowel + y: just add -s: day → days.)',
      'Some plurals are special: man → men, child → children, foot → feet.'
    ],
    slowa: ['cats', 'boxes', 'babies', 'children']
  },
  {
    tytul: 'i before e',
    zasady: [
      'Write i before e, except after c: believe, friend, field — but receive, ceiling.',
      'There are exceptions, so learn them as special words: weird, science, neighbour.'
    ],
    slowa: ['believe', 'friend', 'receive', 'ceiling']
  },
  {
    tytul: 'Adding -ing',
    zasady: [
      'Most verbs: just add -ing. play → playing, eat → eating.',
      'Verb ends in a silent -e: drop the e. make → making, write → writing.',
      'One short vowel + one consonant: double the consonant. run → running, sit → sitting.',
      'Verb ends in -ie: change it to -ying. lie → lying, die → dying.'
    ],
    slowa: ['playing', 'making', 'running', 'lying']
  },
  {
    tytul: 'Adding -ed (past tense)',
    zasady: [
      'Most verbs: add -ed. walk → walked, start → started.',
      'Verb ends in -e: add only -d. love → loved, like → liked.',
      'Consonant + y: change y to -ied. study → studied, cry → cried.',
      'One short vowel + one consonant: double it. stop → stopped, plan → planned.'
    ],
    slowa: ['walked', 'loved', 'studied', 'stopped']
  },
  {
    tytul: 'Capital letters',
    zasady: [
      'Always write I with a capital letter.',
      'Names of people, places, days, months, languages and nationalities start with a capital: Anna, London, Monday, March, English, Polish.',
      'Do not use capitals for seasons or ordinary nouns: summer, winter, table, city.',
      'Start every sentence with a capital letter.'
    ],
    slowa: ['Monday', 'March', 'English', 'summer']
  },
  {
    tytul: 'Words that look alike',
    zasady: [
      'their (belongs to them) / there (a place) / they’re (they are).',
      'its (belongs to it) / it’s (it is or it has).',
      'your (belongs to you) / you’re (you are).',
      'to (direction) / too (also, very) / two (the number 2).'
    ],
    slowa: ['their', 'there', 'they’re', 'too']
  }
];
