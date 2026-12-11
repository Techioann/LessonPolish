/* Extras for level A1: picture vocabulary [picture, word, explanation] and a game for each lesson (same order as a1.js). */
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.A1 = [
  { /* 1. Hello and goodbye */
    slowa: [['🌅', 'Good morning!', 'a polite greeting before noon'], ['☀️', 'Good afternoon!', 'a polite greeting after noon'], ['🌆', 'Good evening!', 'a polite greeting in the evening'], ['🙋', 'Hi!', 'a relaxed greeting for friends'], ['👋', 'Goodbye!', 'a polite way to leave'], ['🌙', 'Good night!', 'we say it before sleep'], ['🙏', 'Thank you.', 'when someone helps you'], ['😔', 'Sorry.', 'when you make a mistake']],
    zabawa: { typ: 'wybor', tytul: 'What do you say? Choose the person and the time.', grupy: [
      { nazwa: 'Who do you meet?', opcje: [['🧑', 'a friend'], ['👩‍🏫', 'a teacher'], ['👴', 'an older man']] },
      { nazwa: 'When?', opcje: [['🌅', 'in the morning'], ['🌆', 'in the evening']] }],
      wyniki: [
        [['🧑🌅', 'Hi! How are you?', 'With friends we are relaxed.'], ['🧑🌆', 'Hi! How are you?', '“Hi” is fine at any time.']],
        [['👩‍🏫🌅', 'Good morning, Ms Taylor.', 'With a teacher we are polite.'], ['👩‍🏫🌆', 'Good evening, Ms Taylor.', 'In the evening we change the greeting.']],
        [['👴🌅', 'Good morning, sir.', 'Polite words for a stranger.'], ['👴🌆', 'Good evening, sir.', 'Polite and respectful.']]] }
  },
  { /* 2. be */
    slowa: [['🎓', 'student', 'someone who studies'], ['🧑‍🏫', 'teacher', 'works in a school'], ['🧑‍⚕️', 'doctor', 'helps sick people'], ['🧑‍🍳', 'cook', 'makes food'], ['🚌', 'driver', 'drives a vehicle'], ['🧑‍🔧', 'engineer', 'builds or repairs machines'], ['🏷️', 'name', 'for example Anna or Tom'], ['🤝', 'Nice to meet you.', 'we say it when we meet someone']],
    zabawa: { typ: 'wybor', tytul: 'The “be” machine: choose the person and a quality.', grupy: [
      { nazwa: 'Who?', opcje: [['🙋', 'I'], ['👉', 'you'], ['👩', 'she'], ['👫', 'we'], ['👥', 'you (all)'], ['👨‍👩‍👦', 'they']] },
      { nazwa: 'What?', opcje: [['😊', 'happy'], ['💪', 'strong']] }],
      wyniki: [
        [['🙋😊', 'I am happy.', 'I + am'], ['🙋💪', 'I am strong.']],
        [['👉😊', 'You are happy.', 'you + are'], ['👉💪', 'You are strong.']],
        [['👩😊', 'She is happy.', 'he / she / it + is'], ['👩💪', 'She is strong.']],
        [['👫😊', 'We are happy.', 'we + are'], ['👫💪', 'We are strong.']],
        [['👥😊', 'You are happy.', 'you (all) + are'], ['👥💪', 'You are strong.']],
        [['👨‍👩‍👦😊', 'They are happy.', 'they + are'], ['👨‍👩‍👦💪', 'They are strong.']]] }
  },
  { /* 3. Numbers */
    slowa: [['1️⃣', 'one', 'the number 1'], ['2️⃣', 'two', 'the number 2'], ['3️⃣', 'three', 'the number 3'], ['4️⃣', 'four', 'the number 4'], ['5️⃣', 'five', 'the number 5'], ['6️⃣', 'six', 'the number 6'], ['7️⃣', 'seven', 'the number 7'], ['8️⃣', 'eight', 'the number 8'], ['9️⃣', 'nine', 'the number 9'], ['🔟', 'ten', 'the number 10']],
    zabawa: { typ: 'liczby', tytul: 'Move the slider: the number in words and your age.' }
  },
  { /* 4. a, an, plurals, this / that */
    slowa: [['📖', 'book', 'we read it'], ['🍎', 'apple', 'a round fruit'], ['📦', 'box', 'we put things in it'], ['🔑', 'key', 'it opens a door'], ['🌍', 'world', 'the Earth'], ['🧒', 'child', 'plural: children'], ['👣', 'foot', 'plural: feet'], ['🪑', 'chair', 'we sit on it']],
    zabawa: { typ: 'sortuj', tytul: '“A” or “an”? Sort the words.', kosze: ['a …', 'an …'], rzeczy: [['📖', 'book', 0], ['🚗', 'car', 0], ['🐕', 'dog', 0], ['🏠', 'house', 0], ['🍎', 'apple', 1], ['🥚', 'egg', 1], ['🐘', 'elephant', 1], ['☂️', 'umbrella', 1], ['🍊', 'orange', 1]] }
  },
  { /* 5. Family */
    slowa: [['👩', 'mother', 'your mum'], ['👨', 'father', 'your dad'], ['👧', 'sister', 'a girl in your family'], ['👦', 'brother', 'a boy in your family'], ['👵', 'grandmother', 'the mother of a parent'], ['👴', 'grandfather', 'the father of a parent'], ['👶', 'baby', 'a very young child'], ['👪', 'family', 'parents and children']],
    zabawa: { typ: 'wybor', tytul: 'My, your, his, her: choose the owner and the person.', grupy: [
      { nazwa: 'Who owns it?', opcje: [['🙋', 'I'], ['👉', 'you'], ['👨', 'he'], ['👩', 'she'], ['👫', 'we'], ['👥', 'they']] },
      { nazwa: 'Whose?', opcje: [['👩', 'mother'], ['👦', 'brother']] }],
      wyniki: [
        [['🙋👩', 'my mother', 'I → my'], ['🙋👦', 'my brother']],
        [['👉👩', 'your mother', 'you → your'], ['👉👦', 'your brother']],
        [['👨👩', 'his mother', 'he → his'], ['👨👦', 'his brother']],
        [['👩👩', 'her mother', 'she → her'], ['👩👦', 'her brother']],
        [['👫👩', 'our mother', 'we → our'], ['👫👦', 'our brother']],
        [['👥👩', 'their mother', 'they → their'], ['👥👦', 'their brother']]] }
  },
  { /* 6. Food and drink */
    slowa: [['🍞', 'bread', 'we make sandwiches with it'], ['🥛', 'milk', 'a white drink'], ['🧀', 'cheese', 'made from milk'], ['🍎', 'apple', 'a round fruit'], ['🥚', 'egg', 'it comes from a hen'], ['🍚', 'rice', 'small white grains'], ['💧', 'water', 'we drink it every day'], ['☕', 'coffee', 'a hot dark drink'], ['🍵', 'tea', 'a hot drink from leaves'], ['🍲', 'soup', 'hot food in a bowl']],
    zabawa: { typ: 'koszyk', tytul: 'At the shop: put items in the basket and pay.', towary: [['🍞', 'a loaf of bread', 2], ['🥛', 'some milk', 1], ['🍎', 'some apples', 3], ['🧀', 'some cheese', 4], ['🥚', 'a box of eggs', 3], ['☕', 'a coffee', 2]] }
  },
  { /* 7. have */
    slowa: [['🚗', 'car', 'we drive it'], ['🐕', 'dog', 'a pet that barks'], ['🐈', 'cat', 'a pet that says miaow'], ['📱', 'phone', 'we call people with it'], ['🚲', 'bike', 'it has two wheels'], ['🔑', 'key', 'it opens a door'], ['💻', 'laptop', 'a portable computer'], ['🎒', 'bag', 'we carry things in it']],
    zabawa: { typ: 'sortuj', tytul: '“Have” or “has”? Sort the people.', kosze: ['have', 'has'], rzeczy: [['🙋', 'I', 0], ['👉', 'you', 0], ['👫', 'we', 0], ['👨‍👩‍👦', 'they', 0], ['👨', 'he', 1], ['👩', 'she', 1], ['🐕', 'it (the dog)', 1], ['👧', 'my sister', 1], ['👦👧', 'my parents', 0]] }
  },
  { /* 8. Days, months and time */
    slowa: [['📅', 'Monday', 'the first day of the working week'], ['🎉', 'Saturday', 'weekend day'], ['😴', 'Sunday', 'the last day of the week'], ['❄️', 'January', 'the first month'], ['🌸', 'April', 'a spring month'], ['☀️', 'July', 'a summer month'], ['🍂', 'October', 'an autumn month'], ['🎄', 'December', 'the last month']],
    zabawa: { typ: 'zegar', tytul: 'Move the clock hands and read the time in English.' }
  },
  { /* 9. Home */
    slowa: [['🍳', 'kitchen', 'where we cook'], ['🛏️', 'bedroom', 'where we sleep'], ['🛁', 'bathroom', 'with a bath or shower'], ['🛋️', 'living room', 'where we relax'], ['🪑', 'chair', 'we sit on it'], ['🚪', 'door', 'we open it to go in'], ['🪟', 'window', 'we look through it'], ['🌳', 'garden', 'a green place outside']],
    zabawa: { typ: 'pokoj', tytul: 'Where is the cat? Choose a preposition.' }
  },
  { /* 10. Town */
    slowa: [['🏫', 'school', 'children learn here'], ['🏥', 'hospital', 'doctors work here'], ['💊', 'pharmacy', 'we buy medicine here'], ['🏦', 'bank', 'we keep money here'], ['🏪', 'shop', 'we buy things here'], ['🚉', 'station', 'trains stop here'], ['📮', 'post office', 'we send letters here'], ['🌳', 'park', 'a green place in the city']],
    zabawa: { typ: 'mapa', tytul: 'Walk to the building: turn left, turn right, go straight.' }
  },
  { /* 11. My day */
    slowa: [['⏰', 'get up', 'leave your bed'], ['🥣', 'have breakfast', 'eat in the morning'], ['🚌', 'go to work', 'travel to your job'], ['💻', 'work', 'do your job'], ['🍝', 'have dinner', 'eat in the evening'], ['📺', 'watch TV', 'look at programmes'], ['🛏️', 'go to bed', 'go to sleep'], ['🚿', 'have a shower', 'wash your body']],
    zabawa: { typ: 'sortuj', tytul: 'Morning or evening? Sort the activities.', kosze: ['🌅 morning', '🌆 evening'], rzeczy: [['⏰', 'get up', 0], ['🥣', 'have breakfast', 0], ['🚌', 'go to work', 0], ['🪥', 'brush teeth in the morning', 0], ['🍝', 'have dinner', 1], ['📺', 'watch TV', 1], ['🛏️', 'go to bed', 1], ['📖', 'read before sleep', 1]] }
  },
  { /* 12. Questions */
    slowa: [['👤', 'Who', 'asks about a person'], ['📦', 'What', 'asks about a thing'], ['📍', 'Where', 'asks about a place'], ['🕐', 'When', 'asks about a time'], ['🤔', 'Why', 'asks about a reason'], ['🔧', 'How', 'asks about the way'], ['🔢', 'How many', 'asks about a number'], ['👉', 'Which', 'asks about a choice']],
    zabawa: { typ: 'wybor', tytul: 'Make a question: choose a question word and a topic.', grupy: [
      { nazwa: 'Question word', opcje: [['👤', 'Who'], ['📍', 'Where'], ['🕐', 'When']] },
      { nazwa: 'Topic', opcje: [['🎬', 'the film'], ['🛒', 'the shop']] }],
      wyniki: [
        [['👤🎬', 'Who is in the film?', 'Who → a person'], ['👤🛒', 'Who works in the shop?']],
        [['📍🎬', 'Where is the film?', 'Where → a place'], ['📍🛒', 'Where is the shop?']],
        [['🕐🎬', 'When does the film start?', 'When → a time'], ['🕐🛒', 'When does the shop open?']]] }
  }
];
