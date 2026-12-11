/* Extras for level A2: picture vocabulary and a game for each lesson (same order as a2.js). */
window.KURS.nauka = window.KURS.nauka || {};
KURS.nauka.A2 = [
  { /* 1. Past simple: regular */
    slowa: [['⏪', 'yesterday', 'the day before today'], ['📆', 'last week', 'the week before this one'], ['🕰️', 'ago', 'counting back from now'], ['🧳', 'visit', 'go to see a person or place'], ['🍳', 'cook', 'make food'], ['🎬', 'watch', 'look at a film'], ['🧹', 'clean', 'make something tidy'], ['🎵', 'listen', 'hear with attention']],
    zabawa: { typ: 'sortuj', tytul: 'How does the past end? Sort the verbs.', kosze: ['+ ed', '+ d', 'y → ied'], rzeczy: [['🧳', 'visit → visited', 0], ['🎬', 'watch → watched', 0], ['🎵', 'listen → listened', 0], ['❤️', 'love → loved', 1], ['🎨', 'like → liked', 1], ['🏠', 'live → lived', 1], ['📚', 'study → studied', 2], ['😢', 'cry → cried', 2]] }
  },
  { /* 2. Past simple: irregular */
    slowa: [['🚶', 'went', 'past of go'], ['👀', 'saw', 'past of see'], ['🛒', 'bought', 'past of buy'], ['✍️', 'wrote', 'past of write'], ['🍽️', 'ate', 'past of eat'], ['🥤', 'drank', 'past of drink'], ['🤝', 'met', 'past of meet'], ['💭', 'thought', 'past of think']],
    zabawa: { typ: 'wybor', tytul: 'Past or present? Choose the verb and see the sentence.', grupy: [
      { nazwa: 'Verb', opcje: [['🚶', 'go'], ['🛒', 'buy'], ['🍽️', 'eat']] },
      { nazwa: 'Time', opcje: [['⏪', 'yesterday'], ['⏩', 'every day']] }],
      wyniki: [
        [['🚶⏪', 'I went to the park yesterday.', 'go → went'], ['🚶⏩', 'I go to the park every day.']],
        [['🛒⏪', 'I bought bread yesterday.', 'buy → bought'], ['🛒⏩', 'I buy bread every day.']],
        [['🍽️⏪', 'I ate an apple yesterday.', 'eat → ate'], ['🍽️⏩', 'I eat an apple every day.']]] }
  },
  { /* 3. Future */
    slowa: [['📅', 'tomorrow', 'the day after today'], ['📆', 'next week', 'the week after this one'], ['🔜', 'soon', 'in a short time'], ['🗓️', 'next year', 'the year after this one'], ['🎯', 'plan', 'something you want to do'], ['🤞', 'maybe', 'perhaps'], ['🌧️', 'rain', 'water from clouds'], ['🤝', 'promise', 'say you will do something']],
    zabawa: { typ: 'sortuj', tytul: '“Going to” (a plan) or “will” (a quick decision)?', kosze: ['going to = plan', 'will = quick decision'], rzeczy: [['📅', 'I’m going to visit my aunt on Sunday.', 0], ['✈️', 'We’re going to fly to Rome in May.', 0], ['🌧️', 'Look at those clouds! It’s going to rain.', 0], ['📞', 'The phone is ringing. I’ll answer it.', 1], ['🤝', 'I’ll help you with your bags.', 1], ['🥶', 'It’s cold. I’ll close the window.', 1]] }
  },
  { /* 4. Comparing */
    slowa: [['📏', 'tall', 'high (for a person)'], ['🐢', 'slow', 'not fast'], ['🐇', 'fast', 'quick'], ['💰', 'expensive', 'costs a lot'], ['🏷️', 'cheap', 'costs little'], ['⛰️', 'high', 'far above the ground'], ['😊', 'happy', 'feeling good'], ['⭐', 'best', 'number one']],
    zabawa: { typ: 'sortuj', tytul: '-er / -est or more / most? Sort the adjectives.', kosze: ['tall → taller', 'beautiful → more beautiful'], rzeczy: [['📏', 'tall', 0], ['🐢', 'slow', 0], ['🧊', 'cold', 0], ['👴', 'old', 0], ['🌺', 'beautiful', 1], ['💰', 'expensive', 1], ['📚', 'interesting', 1], ['🧩', 'difficult', 1]] }
  },
  { /* 5. Modals */
    slowa: [['💪', 'can', 'I am able to'], ['🚫', 'mustn’t', 'it is forbidden'], ['📋', 'have to', 'it is necessary'], ['😌', 'don’t have to', 'it is not necessary'], ['🚗', 'drive', 'control a car'], ['🏊', 'swim', 'move in water'], ['🅿️', 'park', 'leave a car'], ['🚬', 'smoke', 'burn a cigarette']],
    zabawa: { typ: 'sortuj', tytul: 'Which modal? Sort the situations.', kosze: ['must / have to', 'mustn’t', 'don’t have to'], rzeczy: [['🚦', 'stop at a red light', 0], ['💺', 'wear a seat belt', 0], ['🚭', 'smoke in a hospital', 1], ['📱', 'use a phone in an exam', 1], ['🛋️', 'work on Sunday (free day)', 2], ['🧥', 'wear a tie at home', 2]] }
  },
  { /* 6. Quantities */
    slowa: [['🍎', 'apples', 'countable'], ['🥛', 'milk', 'uncountable'], ['💰', 'money', 'uncountable'], ['🪑', 'chairs', 'countable'], ['📖', 'books', 'countable'], ['💧', 'water', 'uncountable'], ['⏰', 'time', 'uncountable'], ['💡', 'ideas', 'countable']],
    zabawa: { typ: 'sortuj', tytul: 'Countable or uncountable?', kosze: ['many … (countable)', 'much … (uncountable)'], rzeczy: [['🍎', 'apples', 0], ['🪑', 'chairs', 0], ['👫', 'friends', 0], ['💡', 'ideas', 0], ['🥛', 'milk', 1], ['💰', 'money', 1], ['⏰', 'time', 1], ['🍚', 'rice', 1]] }
  },
  { /* 7. Present continuous */
    slowa: [['📖', 'reading', 'looking at a book'], ['🍳', 'cooking', 'making food'], ['📺', 'watching', 'looking at a screen'], ['🏃', 'running', 'moving fast on foot'], ['🚿', 'washing', 'cleaning with water'], ['🌧️', 'raining', 'water falls from clouds'], ['📞', 'calling', 'talking on the phone'], ['😴', 'sleeping', 'in bed with closed eyes']],
    zabawa: { typ: 'wybor', tytul: 'What are they doing? Choose the person and the action.', grupy: [
      { nazwa: 'Who?', opcje: [['🙋', 'I'], ['👩', 'she'], ['👫', 'we']] },
      { nazwa: 'Doing what?', opcje: [['📖', 'read'], ['🍳', 'cook']] }],
      wyniki: [
        [['🙋📖', 'I am reading a book.', 'I + am + verb-ing'], ['🙋🍳', 'I am cooking dinner.']],
        [['👩📖', 'She is reading a book.', 'she + is + verb-ing'], ['👩🍳', 'She is cooking dinner.']],
        [['👫📖', 'We are reading a book.', 'we + are + verb-ing'], ['👫🍳', 'We are cooking dinner.']]] }
  },
  { /* 8. Health */
    slowa: [['🧠', 'head', 'the top of the body'], ['👁️', 'eye', 'we see with it'], ['👂', 'ear', 'we hear with it'], ['👃', 'nose', 'we smell with it'], ['🦷', 'tooth', 'plural: teeth'], ['🦵', 'leg', 'we walk with it'], ['✋', 'hand', 'at the end of the arm'], ['🤕', 'headache', 'a pain in the head']],
    zabawa: { typ: 'sortuj', tytul: 'Good advice or bad advice?', kosze: ['👍 you should', '👎 you shouldn’t'], rzeczy: [['🛌', 'rest when you are ill', 0], ['💧', 'drink water', 0], ['🥦', 'eat vegetables', 0], ['🚶', 'walk every day', 0], ['🍬', 'eat sweets all day', 1], ['🌙', 'sleep four hours', 1], ['🚬', 'smoke', 1], ['📱', 'look at a phone in bed', 1]] }
  },
  { /* 9. Travel */
    slowa: [['🚌', 'bus', 'a big road vehicle'], ['🚆', 'train', 'it runs on rails'], ['✈️', 'plane', 'it flies in the sky'], ['🚕', 'taxi', 'a car with a driver'], ['🚲', 'bike', 'it has two wheels'], ['🚇', 'metro', 'a train under the city'], ['🎫', 'ticket', 'it lets you travel'], ['🧳', 'luggage', 'bags for a journey']],
    zabawa: { typ: 'sortuj', tytul: '“By” or “on foot”? Sort the ways to travel.', kosze: ['by …', 'on foot'], rzeczy: [['🚌', 'bus', 0], ['🚆', 'train', 0], ['✈️', 'plane', 0], ['🚕', 'taxi', 0], ['🚲', 'bike', 0], ['🚶', 'walking', 1], ['🥾', 'hiking', 1]] }
  },
  { /* 10. Shopping and clothes */
    slowa: [['👕', 'T-shirt', 'a light shirt'], ['👖', 'jeans', 'blue trousers'], ['👗', 'dress', 'clothing for a woman'], ['👟', 'shoes', 'they go on your feet'], ['🧥', 'jacket', 'a short coat'], ['🧢', 'cap', 'a hat with a peak'], ['🧦', 'socks', 'they go inside shoes'], ['🧣', 'scarf', 'it goes round your neck']],
    zabawa: { typ: 'koszyk', tytul: 'Buy clothes: choose items and pay.', towary: [['👕', 'a T-shirt', 15], ['👖', 'a pair of jeans', 40], ['👟', 'a pair of shoes', 60], ['🧥', 'a jacket', 80], ['🧢', 'a cap', 12], ['🧦', 'some socks', 6]] }
  },
  { /* 11. Hobbies */
    slowa: [['⚽', 'playing football', 'a team game with a ball'], ['📚', 'reading', 'looking at a book'], ['🍳', 'cooking', 'making food'], ['🎨', 'painting', 'making pictures'], ['🏊', 'swimming', 'moving in water'], ['🎵', 'listening to music', 'hearing songs'], ['🚴', 'cycling', 'riding a bike'], ['🌱', 'gardening', 'growing plants']],
    zabawa: { typ: 'wybor', tytul: 'Say how you feel about a hobby.', grupy: [
      { nazwa: 'Feeling', opcje: [['😍', 'love'], ['😐', 'don’t mind'], ['😠', 'hate']] },
      { nazwa: 'Hobby', opcje: [['🏊', 'swimming'], ['🍳', 'cooking']] }],
      wyniki: [
        [['😍🏊', 'I love swimming.', 'love + -ing'], ['😍🍳', 'I love cooking.']],
        [['😐🏊', 'I don’t mind swimming.', 'it is OK for me'], ['😐🍳', 'I don’t mind cooking.']],
        [['😠🏊', 'I hate swimming.', 'hate + -ing'], ['😠🍳', 'I hate cooking.']]] }
  },
  { /* 12. Invitations and phone */
    slowa: [['💌', 'invite', 'ask someone to come'], ['🎉', 'party', 'a happy meeting with many people'], ['📞', 'call', 'phone someone'], ['✉️', 'message', 'a short text'], ['🤝', 'accept', 'say yes'], ['🙅', 'refuse', 'say no'], ['⏳', 'hold on', 'wait a moment'], ['📱', 'speak to', 'talk with a person']],
    zabawa: { typ: 'sortuj', tytul: 'Accept or refuse? Sort the replies.', kosze: ['✅ accepting', '❌ refusing'], rzeczy: [['😍', 'I’d love to!', 0], ['👍', 'Sounds great!', 0], ['🙂', 'Yes, why not?', 0], ['😔', 'Sorry, I can’t.', 1], ['📚', 'I’d love to, but I have to study.', 1], ['🙅', 'Thanks, but I’m busy.', 1]] }
  }
];
