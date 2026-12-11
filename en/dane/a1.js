/* Level A1 — Beginner. */
KURS.dodajPoziom({
  kod: 'A1', nazwa: 'Beginner', kolor: '#16a34a', obrazek: '🌱',
  opis: 'First steps: you will greet people, introduce yourself, count, order food and ask the way.',
  umiem: ['say hello and goodbye politely', 'say who I am and where I am from', 'count to a hundred', 'talk about my family and my home', 'ask simple questions'],
  lekcje: [
    {
      obrazek: '👋', tytul: 'Hello and goodbye', cel: 'You will greet anyone politely.',
      bloki: [
        ['t', 'In English we use different greetings at different times of the day. With friends we are relaxed. With people we do not know, we are more polite.'],
        ['k', [['🌅', 'Good morning!', 'Until about twelve o’clock. Polite, for everybody.'], ['☀️', 'Good afternoon!', 'From noon until the evening. Polite, for everybody.'], ['🌆', 'Good evening!', 'In the evening, when you meet someone.'], ['🙋', 'Hello! / Hi!', 'At any time. “Hi” is for friends.'], ['🚪', 'Goodbye! / Bye!', 'When you leave. “Bye” is for friends.'], ['🌙', 'Good night!', 'Before sleep.'], ['🙏', 'Thank you. / Thanks.', 'When someone helps you.'], ['🤝', 'Please.', 'When you ask for something politely.'], ['😔', 'Sorry.', 'When you make a mistake.']]],
        ['d', [['👩', 'Emma', 'Hi, Tom! How are you?'], ['🧑', 'Tom', 'Hi, Emma! I’m fine, thanks. And you?'], ['👩', 'Emma', 'I’m great. See you later!'], ['🧑', 'Tom', 'Bye!']]],
        ['d', [['👨‍💼', 'Mr Brown', 'Good morning, Ms Taylor.'], ['👩‍🏫', 'Ms Taylor', 'Good morning, Mr Brown. How are you?'], ['👨‍💼', 'Mr Brown', 'Very well, thank you. And you?']]],
        ['w', 'The question “How are you?” is a greeting. Answer with “I’m fine, thank you. And you?”']
      ],
      cwiczenia: [
        ['w', 'It is eight o’clock in the evening. You enter a shop. What do you say?', 'Good evening!', 'Good morning!', 'Good afternoon!'],
        ['w', 'Someone says “Thank you.” You answer:', 'You’re welcome.', 'Sorry.', 'Good night.'],
        ['u', 'You go to bed. You say: Good ___.', 'night'],
        ['w', 'Which greeting is the most polite?', 'Good afternoon.', 'Hi!', 'Hey!'],
        ['pary', [['Hi', 'to a friend'], ['Good morning', 'to a teacher at 9 a.m.'], ['Good night', 'before sleep'], ['Sorry', 'after a mistake']]]
      ]
    },
    {
      obrazek: '🙂', tytul: 'I am, you are: the verb “be”', cel: 'You will say who you are and what you are like.',
      bloki: [
        ['t', 'The verb “be” is the most important verb in English. Learn it by heart. In English you must always say the person: I, you, he… You cannot say “Am a student”.'],
        ['tab', 'The verb “be” in the present', ['Person', 'Verb', 'Short form'], [['I', 'am', 'I’m'], ['you', 'are', 'you’re'], ['he / she / it', 'is', 'he’s / she’s / it’s'], ['we', 'are', 'we’re'], ['you (all)', 'are', 'you’re'], ['they', 'are', 'they’re']]],
        ['z', [['She', 'who?', 'M'], ['is', 'verb', 'D'], ['a teacher', 'what?', 'B']]],
        ['tab', 'Negatives and questions', ['Type', 'Example', 'Short answer'], [['negative', 'He is not tired. (He isn’t tired.)', ''], ['question', 'Are you a student?', 'Yes, I am. / No, I’m not.'], ['question', 'Is she a doctor?', 'Yes, she is. / No, she isn’t.'], ['question', 'Are they at home?', 'Yes, they are. / No, they aren’t.']]],
        ['k', [['🎓', 'a student', 'someone who studies'], ['🧑‍🏫', 'a teacher', 'someone who teaches'], ['🧑‍⚕️', 'a doctor', 'someone who helps sick people'], ['🧑‍🔧', 'an engineer', 'someone who builds or repairs machines']]],
        ['w', 'Use “a” before a consonant letter and “an” before a vowel letter: a student, an engineer.']
      ],
      cwiczenia: [
        ['w', 'I ___ a student.', 'am', 'is', 'are'],
        ['w', 'She ___ at home.', 'is', 'am', 'are'],
        ['w', 'They ___ from Poland.', 'are', 'is', 'am'],
        ['u', 'We ___ tired. (be)', 'are'],
        ['z', 'Are you a teacher?'],
        ['w', 'Make it negative: He ___ a doctor.', 'isn’t', 'aren’t', 'am not']
      ]
    },
    {
      obrazek: '🔢', tytul: 'Numbers from 0 to 100', cel: 'You will count and say your age.',
      bloki: [
        ['t', 'Numbers 13 to 19 end in -teen. The tens (20, 30, 40…) end in -ty. Be careful with spelling: thirteen and thirty, fifteen and fifty.'],
        ['tab', 'Numbers 0–10', ['Number', 'Word', 'Number', 'Word'], [['0', 'zero', '6', 'six'], ['1', 'one', '7', 'seven'], ['2', 'two', '8', 'eight'], ['3', 'three', '9', 'nine'], ['4', 'four', '10', 'ten'], ['5', 'five', '', '']]],
        ['tab', 'Numbers 11–20', ['Number', 'Word', 'Number', 'Word'], [['11', 'eleven', '16', 'sixteen'], ['12', 'twelve', '17', 'seventeen'], ['13', 'thirteen', '18', 'eighteen'], ['14', 'fourteen', '19', 'nineteen'], ['15', 'fifteen', '20', 'twenty']]],
        ['tab', 'The tens', ['Number', 'Word'], [['20', 'twenty'], ['30', 'thirty'], ['40', 'forty'], ['50', 'fifty'], ['60', 'sixty'], ['70', 'seventy'], ['80', 'eighty'], ['90', 'ninety'], ['100', 'one hundred']]],
        ['t', 'For numbers such as 21 or 45, join the words with a hyphen: twenty-one, forty-five.'],
        ['d', [['🧑', 'Tom', 'How old are you?'], ['👩', 'Emma', 'I’m twenty-six. And you?'], ['🧑', 'Tom', 'I’m thirty-one.']]]
      ],
      cwiczenia: [
        ['u', 'Write the number 14 in words:', 'fourteen'],
        ['u', 'Write the number 40 in words:', 'forty'],
        ['w', 'Which word is the number 15?', 'fifteen', 'fifty', 'fourteen'],
        ['u', 'Write the number 33 in words:', 'thirty-three|thirty three'],
        ['w', 'How old are you? — I ___ twenty.', 'am', 'is', 'have'],
        ['pary', [['12', 'twelve'], ['18', 'eighteen'], ['80', 'eighty'], ['100', 'one hundred']]]
      ]
    },
    {
      obrazek: '📦', tytul: 'A, an, plurals and “this / that”', cel: 'You will talk about one thing and many things.',
      bloki: [
        ['t', 'Before a singular noun we use “a” or “an”: a book, an apple. Use “an” before the vowel letters a, e, i, o, u. Use “a” before all other letters.'],
        ['tab', 'Singular and plural', ['One', 'Many'], [['a book', 'books'], ['a box', 'boxes'], ['a baby', 'babies'], ['a child', 'children'], ['a man', 'men'], ['a woman', 'women'], ['a foot', 'feet']]],
        ['k', [['👇', 'this', 'one thing near you'], ['👉', 'that', 'one thing far from you'], ['👇👇', 'these', 'many things near you'], ['👉👉', 'those', 'many things far from you']]],
        ['p', ['This is a pen.', 'That is an airport.', 'These are my keys.', 'Those are big mountains.']],
        ['w', 'The plural of “this” is “these”. The plural of “that” is “those”.']
      ],
      cwiczenia: [
        ['w', '___ apple', 'an', 'a', 'two'],
        ['w', '___ book', 'a', 'an', 'these'],
        ['u', 'Write the plural of “box”:', 'boxes'],
        ['u', 'Write the plural of “child”:', 'children'],
        ['w', '___ are my keys. (they are near you)', 'These', 'This', 'Those'],
        ['pary', [['this', 'one thing near'], ['those', 'many things far'], ['these', 'many things near'], ['that', 'one thing far']]]
      ]
    },
    {
      obrazek: '👪', tytul: 'My family: my, your, his, her', cel: 'You will talk about your family.',
      bloki: [
        ['t', 'Possessive adjectives tell us who owns something. They stand before a noun and never change: my brother, her sisters.'],
        ['tab', 'Possessive adjectives', ['Person', 'Possessive adjective', 'Example'], [['I', 'my', 'my mother'], ['you', 'your', 'your father'], ['he', 'his', 'his sister'], ['she', 'her', 'her brother'], ['it', 'its', 'its name'], ['we', 'our', 'our family'], ['they', 'their', 'their parents']]],
        ['k', [['👩', 'mother', 'your mum'], ['👨', 'father', 'your dad'], ['👧', 'sister', 'a girl in your family'], ['👦', 'brother', 'a boy in your family'], ['👵', 'grandmother', 'the mother of your parent'], ['👴', 'grandfather', 'the father of your parent'], ['👶', 'baby', 'a very young child']]],
        ['t', 'To show that something belongs to a person, add ’s to the name: Anna’s brother, my father’s car.'],
        ['d', [['🧑', 'Tom', 'This is my family. This is my mother, Anna. And this is my brother, Max.'], ['👩', 'Emma', 'Is Max your older brother?'], ['🧑', 'Tom', 'No, he’s my younger brother.']]],
        ['u', '“Its” (belongs to it) and “it’s” (it is) are different. The dog likes its bed. It’s a nice bed.']
      ],
      cwiczenia: [
        ['w', 'Anna is my sister. ___ husband is a doctor.', 'Her', 'His', 'Their'],
        ['w', 'This is Tom. ___ mother is a teacher.', 'His', 'Her', 'Its'],
        ['u', 'We have two children. ___ names are Max and Eva. (our or their)', 'Our'],
        ['u', 'My mother’s mother is my ___.', 'grandmother'],
        ['w', 'Which is correct?', 'Anna’s brother', 'Annas brother', 'Anna brother'],
        ['pary', [['my', 'I'], ['his', 'he'], ['our', 'we'], ['their', 'they']]]
      ]
    },
    {
      obrazek: '🍎', tytul: 'Food and drink', cel: 'You will order something in a café.',
      bloki: [
        ['t', 'Some nouns can be counted: an apple, two apples. Others cannot: milk, bread, water. Before nouns that cannot be counted we use “some”, not “a”.'],
        ['k', [['🍞', 'bread', 'we make sandwiches with it'], ['🥛', 'milk', 'a white drink'], ['🧀', 'cheese', 'made from milk'], ['🍎', 'an apple', 'a round fruit'], ['🥚', 'an egg', 'it comes from a hen'], ['🍚', 'rice', 'small white grains'], ['💧', 'water', 'we drink it every day'], ['☕', 'coffee', 'a hot dark drink'], ['🍵', 'tea', 'a hot drink from leaves'], ['🍲', 'soup', 'hot food in a bowl']]],
        ['tab', 'Countable or uncountable?', ['Countable', 'Uncountable'], [['an egg, two eggs', 'milk'], ['an apple, three apples', 'bread'], ['a sandwich, two sandwiches', 'water'], ['a banana, five bananas', 'rice']]],
        ['d', [['🧑‍🍳', 'Waiter', 'Good afternoon. What would you like?'], ['👩', 'Customer', 'I’d like a coffee, please.'], ['🧑‍🍳', 'Waiter', 'Anything else?'], ['👩', 'Customer', 'Yes, a sandwich. How much is it?'], ['🧑‍🍳', 'Waiter', 'That’s eight dollars.'], ['👩', 'Customer', 'Here you are.']]],
        ['w', '“I’d like…, please.” is more polite than “I want…”. “I’d” means “I would”.']
      ],
      cwiczenia: [
        ['w', 'I’d like ___ water, please.', 'some', 'a', 'an'],
        ['w', 'Can I have ___ egg, please?', 'an', 'a', 'some'],
        ['u', 'I would like a cup of ___. (a hot drink made from leaves)', 'tea'],
        ['w', 'Which noun is uncountable?', 'water', 'apple', 'egg'],
        ['z', 'I’d like a coffee, please.'],
        ['pary', [['milk', 'a white drink'], ['bread', 'we make sandwiches with it'], ['rice', 'small white grains'], ['soup', 'hot food in a bowl']]]
      ]
    },
    {
      obrazek: '🎒', tytul: 'The verb “have”', cel: 'You will say what you have and do not have.',
      bloki: [
        ['t', 'Use “have” to talk about things you own, family and illnesses. Use “has” for he, she and it.'],
        ['tab', 'The verb “have”', ['Person', 'Verb', 'Example'], [['I', 'have', 'I have a dog.'], ['you', 'have', 'You have a phone.'], ['he / she / it', 'has', 'She has a bike.'], ['we', 'have', 'We have a car.'], ['they', 'have', 'They have two children.']]],
        ['tab', 'Negatives and questions', ['Type', 'With I, you, we, they', 'With he, she, it'], [['negative', 'I don’t have a car.', 'He doesn’t have a car.'], ['question', 'Do you have a pen?', 'Does she have a pen?'], ['short answer', 'Yes, I do. / No, I don’t.', 'Yes, she does. / No, she doesn’t.']]],
        ['k', [['🚗', 'a car', 'we drive it'], ['🐕', 'a dog', 'a pet'], ['📱', 'a phone', 'we call people with it'], ['🚲', 'a bike', 'it has two wheels'], ['🔑', 'a key', 'it opens a door'], ['💻', 'a laptop', 'a portable computer']]],
        ['w', 'After “doesn’t” and “does” the verb goes back to “have”: She doesn’t have a car. (not “doesn’t has”)']
      ],
      cwiczenia: [
        ['w', 'She ___ a new phone.', 'has', 'have', 'haves'],
        ['w', 'We ___ two cats.', 'have', 'has', 'having'],
        ['u', 'He ___ a bike. (have)', 'has'],
        ['w', 'Make it negative: I ___ a car.', 'don’t have', 'doesn’t have', 'not have'],
        ['u', '___ you have a pen? (Do or Does)', 'Do'],
        ['z', 'Does she have a brother?']
      ]
    },
    {
      obrazek: '📅', tytul: 'Days, months and time', cel: 'You will say the day, the month and the time.',
      bloki: [
        ['t', 'Days and months always start with a capital letter in English: Monday, March.'],
        ['tab', 'Days of the week', ['Day', 'Day'], [['Monday', 'Friday'], ['Tuesday', 'Saturday'], ['Wednesday', 'Sunday'], ['Thursday', '']]],
        ['tab', 'Months', ['Month', 'Month', 'Month'], [['January', 'May', 'September'], ['February', 'June', 'October'], ['March', 'July', 'November'], ['April', 'August', 'December']]],
        ['tab', 'Which little word: at, on or in?', ['Word', 'Use with', 'Example'], [['at', 'clock times', 'at six o’clock, at noon'], ['on', 'days and dates', 'on Monday, on 5 May'], ['in', 'months, years, seasons', 'in March, in 2025, in summer']]],
        ['tab', 'Telling the time', ['Clock', 'We say'], [['7:00', 'It’s seven o’clock.'], ['7:15', 'It’s a quarter past seven.'], ['7:30', 'It’s half past seven.'], ['7:45', 'It’s a quarter to eight.'], ['7:10', 'It’s ten past seven.'], ['7:50', 'It’s ten to eight.']]],
        ['d', [['🧑', 'Tom', 'What time is it?'], ['👩', 'Emma', 'It’s half past seven.'], ['🧑', 'Tom', 'What time is the lesson?'], ['👩', 'Emma', 'It’s at nine o’clock.']]]
      ],
      cwiczenia: [
        ['w', 'See you ___ Monday.', 'on', 'in', 'at'],
        ['w', 'My birthday is ___ June.', 'in', 'on', 'at'],
        ['w', 'The lesson starts ___ nine o’clock.', 'at', 'on', 'in'],
        ['u', 'The day after Tuesday is ___.', 'Wednesday'],
        ['u', 'It’s 7:30. It’s ___ past seven.', 'half'],
        ['pary', [['7:00', 'seven o’clock'], ['7:15', 'a quarter past seven'], ['7:30', 'half past seven'], ['7:45', 'a quarter to eight']]]
      ]
    },
    {
      obrazek: '🏠', tytul: 'My home: there is, there are', cel: 'You will say what is in a room and where it is.',
      bloki: [
        ['t', 'Use “there is” for one thing and “there are” for more than one. We use them to say what exists in a place.'],
        ['k', [['🍳', 'kitchen', 'the room where we cook'], ['🛏️', 'bedroom', 'the room where we sleep'], ['🛁', 'bathroom', 'the room with a bath or shower'], ['🛋️', 'living room', 'the room where we relax'], ['🪑', 'chair', 'we sit on it'], ['🚪', 'door', 'we open it to go in'], ['🪟', 'window', 'we look through it'], ['🌳', 'garden', 'a green place outside the house']]],
        ['tab', 'There is / there are', ['Type', 'Example'], [['one thing', 'There is a sofa in the living room.'], ['many things', 'There are two chairs in the kitchen.'], ['negative', 'There isn’t a garden. There aren’t any books.'], ['question', 'Is there a bath? — Yes, there is. / No, there isn’t.'], ['question', 'Are there any chairs? — Yes, there are. / No, there aren’t.']]],
        ['k', [['📦', 'in', 'inside something'], ['⬆️', 'on', 'touching the top of something'], ['⬇️', 'under', 'below something'], ['🔙', 'behind', 'at the back of something'], ['🔜', 'in front of', 'at the front of something'], ['↔️', 'next to', 'beside something'], ['🥪', 'between', 'in the middle of two things']]],
        ['d', [['👩', 'Emma', 'Is there a garden?'], ['🧑', 'Tom', 'Yes, there is. It’s behind the house.'], ['👩', 'Emma', 'And how many bedrooms are there?'], ['🧑', 'Tom', 'There are three.']]]
      ],
      cwiczenia: [
        ['w', 'There ___ a table in the kitchen.', 'is', 'are', 'am'],
        ['w', 'There ___ three chairs.', 'are', 'is', 'be'],
        ['w', 'The cat is ___ the table. (below it)', 'under', 'on', 'behind'],
        ['u', 'There ___ a cat on the sofa.', 'is'],
        ['z', 'Is there a garden?'],
        ['pary', [['in', 'inside something'], ['on', 'touching the top'], ['under', 'below'], ['next to', 'beside']]]
      ]
    },
    {
      obrazek: '🗺️', tytul: 'In town: places and directions', cel: 'You will ask the way and understand the answer.',
      bloki: [
        ['t', 'To ask the way, start politely with “Excuse me”. Then ask “Where is…?” or “How do I get to…?”'],
        ['k', [['🏫', 'school', 'children learn here'], ['🏥', 'hospital', 'doctors work here'], ['💊', 'pharmacy', 'we buy medicine here'], ['🏦', 'bank', 'we keep money here'], ['🏪', 'shop', 'we buy things here'], ['🚉', 'station', 'trains stop here'], ['📮', 'post office', 'we send letters here'], ['🌳', 'park', 'a green place in the city']]],
        ['tab', 'Directions', ['Say', 'Meaning'], [['Go straight on.', '⬆️ Keep going forward.'], ['Turn left.', '⬅️ Go to the left.'], ['Turn right.', '➡️ Go to the right.'], ['at the corner', 'where two streets meet'], ['It’s next to the bank.', 'beside the bank'], ['It’s on your left / right.', 'on that side of you']]],
        ['d', [['🧑', 'Tom', 'Excuse me, where is the pharmacy?'], ['👩', 'Emma', 'Go straight on and turn left. It’s next to the bank.'], ['🧑', 'Tom', 'Thank you very much!'], ['👩', 'Emma', 'You’re welcome.']]]
      ],
      cwiczenia: [
        ['w', 'Which direction is ⬅️ ?', 'left', 'right', 'straight'],
        ['u', 'Excuse me, ___ is the station? (question word)', 'where'],
        ['w', 'The bank is ___ the pharmacy and the shop. (in the middle)', 'between', 'behind', 'under'],
        ['w', 'You want to go forward. You say:', 'Go straight on.', 'Turn around.', 'Stay here.'],
        ['z', 'Turn left at the bank.'],
        ['pary', [['Turn right', '➡️'], ['Turn left', '⬅️'], ['Go straight on', '⬆️'], ['Excuse me', 'a polite start']]]
      ]
    },
    {
      obrazek: '⏰', tytul: 'My day: the present simple', cel: 'You will describe what you do every day.',
      bloki: [
        ['t', 'Use the present simple for habits and facts. Use the base verb with I, you, we and they. Add -s or -es with he, she and it.'],
        ['tab', 'Spelling of he / she / it', ['Rule', 'Example'], [['most verbs: add -s', 'work → works'], ['verbs ending in -ch, -sh, -s, -x, -o: add -es', 'watch → watches, go → goes'], ['consonant + y: change y to -ies', 'study → studies'], ['special', 'have → has']]],
        ['k', [['⏰', 'get up', 'leave your bed'], ['🥣', 'have breakfast', 'eat in the morning'], ['🚌', 'go to work', 'travel to your job'], ['💻', 'work', 'do your job'], ['🍝', 'have dinner', 'eat in the evening'], ['📺', 'watch TV', 'look at programmes'], ['🛏️', 'go to bed', 'go to sleep']]],
        ['tab', 'How often?', ['Word', 'Meaning'], [['always', '100% of the time'], ['usually', 'most of the time'], ['often', 'a lot of times'], ['sometimes', 'not every time'], ['never', '0% of the time']]],
        ['t', 'Adverbs of frequency go before the main verb (I always have breakfast) but after “be” (She is never late).'],
        ['tab', 'Negatives and questions', ['Type', 'I, you, we, they', 'he, she, it'], [['negative', 'I don’t like coffee.', 'He doesn’t like coffee.'], ['question', 'Do you work here?', 'Does she work here?']]]
      ],
      cwiczenia: [
        ['w', 'She ___ up at seven.', 'gets', 'get', 'getting'],
        ['w', 'He ___ TV in the evening.', 'watches', 'watchs', 'watch'],
        ['u', 'My sister ___ English. (study)', 'studies'],
        ['u', 'I ___ like coffee. (negative)', 'don’t'],
        ['w', 'Choose the correct word order:', 'I always have breakfast.', 'I have always breakfast.', 'Always I have breakfast.'],
        ['z', 'He usually goes to bed late.']
      ]
    },
    {
      obrazek: '❓', tytul: 'Asking questions', cel: 'You will ask who, what, where, when and why.',
      bloki: [
        ['t', 'Question words begin a question. After them, put the verb before the subject: Where is he? With verbs other than “be” we also need do or does: Where do you live?'],
        ['tab', 'Question words', ['Word', 'Asks about', 'Example'], [['Who', 'a person', 'Who is that man?'], ['What', 'a thing', 'What is your name?'], ['Where', 'a place', 'Where do you live?'], ['When', 'a time', 'When does the film start?'], ['Why', 'a reason', 'Why are you late?'], ['How', 'the way or the state', 'How are you?'], ['How much / How many', 'an amount', 'How many brothers do you have?'], ['Which', 'a choice', 'Which bus goes to the centre?'], ['Whose', 'an owner', 'Whose bag is this?']]],
        ['z', [['Where', 'question word', 'Ms'], ['do', 'helper verb', 'D'], ['you', 'who?', 'M'], ['live', 'main verb', 'D']]],
        ['d', [['👩', 'Emma', 'What’s your name?'], ['🧑', 'Tom', 'I’m Tom. Where are you from?'], ['👩', 'Emma', 'I’m from Canada. Where do you live?'], ['🧑', 'Tom', 'I live in Warsaw. Why are you here?'], ['👩', 'Emma', 'I’m on holiday.']]],
        ['w', 'In questions with do / does, the main verb stays in its base form: Where does she live? (not “lives”).']
      ],
      cwiczenia: [
        ['w', '___ is your name?', 'What', 'Where', 'Who'],
        ['w', '___ do you live? — In Warsaw.', 'Where', 'Who', 'Why'],
        ['w', '___ is that man? — He is my uncle.', 'Who', 'Where', 'When'],
        ['u', '___ does she work? — In a hospital. (question word)', 'Where'],
        ['w', 'Which question is correct?', 'Does he play football?', 'Do he play football?', 'Does he plays football?'],
        ['pary', [['Who', 'a person'], ['Where', 'a place'], ['When', 'a time'], ['Why', 'a reason']]]
      ]
    }
  ]
});
