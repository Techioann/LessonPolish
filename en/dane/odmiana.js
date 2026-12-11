/* Data for the verb tables. */

/* Persons: [short label, how it appears in a sentence, colour key] */
KURS.osoby = [
  ['I', 'I', 'M'],
  ['you', 'you', 'D'],
  ['he / she / it', 'he / she / it', 'B'],
  ['we', 'we', 'C'],
  ['you (all)', 'you (all)', 'N'],
  ['they', 'they', 'Ms']
];
/* The word used at the start of an example sentence for each person. */
KURS.osobyZdanie = ['I', 'You', 'She', 'We', 'You', 'They'];

KURS.czasyOpis = {
  'Present simple': 'Habits and facts. Add -s or -es for he, she, it.',
  'Past simple': 'Finished actions in the past. One form for every person (only “be” has was and were).',
  'Future (will)': 'Predictions and decisions. will + base verb, the same for every person.',
  'Present continuous': 'Actions happening now. am / is / are + verb-ing.',
  'Present perfect': 'Past actions that matter now. have / has + past participle.'
};

/* Each verb: forms in the order I, you, he/she/it, we, you (all), they, and a short ending for example sentences. */
KURS.czasowniki = [
  {
    nazwa: 'be', obrazek: '🧍',
    formy: {
      'Present simple': ['am', 'are', 'is', 'are', 'are', 'are'],
      'Past simple': ['was', 'were', 'was', 'were', 'were', 'were'],
      'Future (will)': ['will be', 'will be', 'will be', 'will be', 'will be', 'will be'],
      'Present perfect': ['have been', 'have been', 'has been', 'have been', 'have been', 'have been']
    },
    przyklad: { 'Present simple': 'at home now', 'Past simple': 'at school yesterday', 'Future (will)': 'here tomorrow', 'Present perfect': 'to Paris twice' }
  },
  {
    nazwa: 'have', obrazek: '🎁',
    formy: {
      'Present simple': ['have', 'have', 'has', 'have', 'have', 'have'],
      'Past simple': ['had', 'had', 'had', 'had', 'had', 'had'],
      'Future (will)': ['will have', 'will have', 'will have', 'will have', 'will have', 'will have'],
      'Present continuous': ['am having', 'are having', 'is having', 'are having', 'are having', 'are having'],
      'Present perfect': ['have had', 'have had', 'has had', 'have had', 'have had', 'have had']
    },
    przyklad: { 'Present simple': 'a big family', 'Past simple': 'a good time', 'Future (will)': 'lunch at one', 'Present continuous': 'dinner now', 'Present perfect': 'a busy week' }
  },
  {
    nazwa: 'do', obrazek: '✅',
    formy: {
      'Present simple': ['do', 'do', 'does', 'do', 'do', 'do'],
      'Past simple': ['did', 'did', 'did', 'did', 'did', 'did'],
      'Future (will)': ['will do', 'will do', 'will do', 'will do', 'will do', 'will do'],
      'Present continuous': ['am doing', 'are doing', 'is doing', 'are doing', 'are doing', 'are doing'],
      'Present perfect': ['have done', 'have done', 'has done', 'have done', 'have done', 'have done']
    },
    przyklad: { 'Present simple': 'homework every day', 'Past simple': 'the shopping yesterday', 'Future (will)': 'it tomorrow', 'Present continuous': 'homework now', 'Present perfect': 'the work' }
  },
  {
    nazwa: 'go', obrazek: '🚶',
    formy: {
      'Present simple': ['go', 'go', 'goes', 'go', 'go', 'go'],
      'Past simple': ['went', 'went', 'went', 'went', 'went', 'went'],
      'Future (will)': ['will go', 'will go', 'will go', 'will go', 'will go', 'will go'],
      'Present continuous': ['am going', 'are going', 'is going', 'are going', 'are going', 'are going'],
      'Present perfect': ['have gone', 'have gone', 'has gone', 'have gone', 'have gone', 'have gone']
    },
    przyklad: { 'Present simple': 'to school every day', 'Past simple': 'to the park yesterday', 'Future (will)': 'to the cinema tomorrow', 'Present continuous': 'to the shop now', 'Present perfect': 'home already' }
  },
  {
    nazwa: 'work', obrazek: '💼',
    formy: {
      'Present simple': ['work', 'work', 'works', 'work', 'work', 'work'],
      'Past simple': ['worked', 'worked', 'worked', 'worked', 'worked', 'worked'],
      'Future (will)': ['will work', 'will work', 'will work', 'will work', 'will work', 'will work'],
      'Present continuous': ['am working', 'are working', 'is working', 'are working', 'are working', 'are working'],
      'Present perfect': ['have worked', 'have worked', 'has worked', 'have worked', 'have worked', 'have worked']
    },
    przyklad: { 'Present simple': 'in an office', 'Past simple': 'all day yesterday', 'Future (will)': 'on Saturday', 'Present continuous': 'at the moment', 'Present perfect': 'here for five years' }
  },
  {
    nazwa: 'study', obrazek: '📚',
    formy: {
      'Present simple': ['study', 'study', 'studies', 'study', 'study', 'study'],
      'Past simple': ['studied', 'studied', 'studied', 'studied', 'studied', 'studied'],
      'Future (will)': ['will study', 'will study', 'will study', 'will study', 'will study', 'will study'],
      'Present continuous': ['am studying', 'are studying', 'is studying', 'are studying', 'are studying', 'are studying'],
      'Present perfect': ['have studied', 'have studied', 'has studied', 'have studied', 'have studied', 'have studied']
    },
    przyklad: { 'Present simple': 'English every evening', 'Past simple': 'for the test', 'Future (will)': 'tonight', 'Present continuous': 'in the library', 'Present perfect': 'a lot this week' }
  },
  {
    nazwa: 'eat', obrazek: '🍽️',
    formy: {
      'Present simple': ['eat', 'eat', 'eats', 'eat', 'eat', 'eat'],
      'Past simple': ['ate', 'ate', 'ate', 'ate', 'ate', 'ate'],
      'Future (will)': ['will eat', 'will eat', 'will eat', 'will eat', 'will eat', 'will eat'],
      'Present continuous': ['am eating', 'are eating', 'is eating', 'are eating', 'are eating', 'are eating'],
      'Present perfect': ['have eaten', 'have eaten', 'has eaten', 'have eaten', 'have eaten', 'have eaten']
    },
    przyklad: { 'Present simple': 'breakfast at eight', 'Past simple': 'pizza last night', 'Future (will)': 'at a restaurant', 'Present continuous': 'an apple now', 'Present perfect': 'lunch already' }
  },
  {
    nazwa: 'can', modalny: true, obrazek: '💪',
    formy: {
      'Present simple': ['can', 'can', 'can', 'can', 'can', 'can'],
      'Past simple': ['could', 'could', 'could', 'could', 'could', 'could'],
      'Future (will)': ['will be able to', 'will be able to', 'will be able to', 'will be able to', 'will be able to', 'will be able to']
    },
    przyklad: { 'Present simple': 'swim very well', 'Past simple': 'swim when young', 'Future (will)': 'swim next summer' }
  }
];
