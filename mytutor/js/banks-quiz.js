/* banks-quiz.js — MT-EN-QUIZ-1204 Week 12–14 quiz practice (owner: Researcher, 2026-12-01)
 * 数据件 append-only：题源＝真卷 14 页转写（research/briefs/mt-en-quiz-1204/），
 * 生成器＝make_en_quiz.py，题集针＝见 quiz-groups.json 头注；六组各 5 题，题干/选项/讲解全英文。
 * 消费方＝app.js vEnQuiz（路由 #/enquiz）。
 */
(function () {
  window.MT = window.MT || {};
  window.MT.QUIZ_1204 = {
 "_meta": {
  "task": "MT-EN-QUIZ-1204",
  "owner": "Researcher",
  "date": "2026-12-01",
  "channel": "kimi -p photo transcription (vision-raw/, 14/14 jpg md5 in _run.jsonl)",
  "rules": "≤5题/组（家长11-05）; 题干选项讲解全英文; 每题 src 挂真卷页",
  "groups": {
   "G1_sentence_writing": 5,
   "G2_be_verbs": 5,
   "G3_text_features": 5,
   "G4_vowel_teams": 5,
   "G5_reading_wilma": 5,
   "G6_abbreviations": 5
  },
  "total": 30,
  "answer_letter_dist": {
   "A": 8,
   "B": 8,
   "C": 7,
   "D": 7
  }
 },
 "questions": [
  {
   "id": "EN1204-1-1",
   "subj": "english",
   "group": "G1",
   "skill": "word_meanings_in_context",
   "type": "mc4",
   "q": "Which sentence best shows what a crutch is? (Hint from your glossary: a crutch is “a stick used as a support for a person with an injury”.)",
   "a": "A man was holding crutches so he can walk with a broken leg.",
   "wrong": [
    "I found a rusty old crutch on the ground.",
    "My uncle put the crutch in the car.",
    "The crutch is very old and heavy."
   ],
   "explain": "Your teacher wrote “This doesn’t let me know what a crutch is” under the first sentence. A good sentence shows the word’s meaning: the right sentence tells us a person uses crutches to walk with a broken leg.",
   "src": "P12 Q5 (red notes ‘what a crutch is’ + blue correction); P13 glossary",
   "weak": true,
   "options": [
    "A man was holding crutches so he can walk with a broken leg.",
    "I found a rusty old crutch on the ground.",
    "My uncle put the crutch in the car.",
    "The crutch is very old and heavy."
   ]
  },
  {
   "id": "EN1204-1-2",
   "subj": "english",
   "group": "G1",
   "skill": "word_meanings_in_context",
   "type": "mc4",
   "q": "Which sentence best shows what rare means? (Glossary: rare = “not common, not often”.)",
   "a": "The panda is a very rare animal because there are not a lot of them.",
   "wrong": [
    "The panda is very rare.",
    "I saw a rare photo of a panda.",
    "Rare pandas live in a big zoo."
   ],
   "explain": "Your teacher asked “Why?” because the short sentence did not show the meaning. The best sentence explains it: not a lot of them = not common.",
   "src": "P11 Q1 (red ‘Why?’ + blue ‘because there are not a lot of them’); P13 glossary",
   "weak": true,
   "options": [
    "I saw a rare photo of a panda.",
    "The panda is a very rare animal because there are not a lot of them.",
    "The panda is very rare.",
    "Rare pandas live in a big zoo."
   ]
  },
  {
   "id": "EN1204-1-3",
   "subj": "english",
   "group": "G1",
   "skill": "word_meanings_in_context",
   "type": "mc4",
   "q": "Which sentence best shows the meaning of honor? (Glossary: honor = “to greatly praise someone for what they did”.)",
   "a": "Famous heroes get an honor from the government for what they did.",
   "wrong": [
    "I have an honor in my school bag.",
    "The honor is on the big table.",
    "This honor looks very good."
   ],
   "explain": "You got 5/5 on a sentence like this one: it shows that an honor is praise for what someone did. The other sentences just use the word without showing what it means.",
   "src": "P11 Q3 (5/5 sentence, spelling fixed); P13 glossary",
   "weak": true,
   "options": [
    "I have an honor in my school bag.",
    "The honor is on the big table.",
    "Famous heroes get an honor from the government for what they did.",
    "This honor looks very good."
   ]
  },
  {
   "id": "EN1204-1-4",
   "subj": "english",
   "group": "G1",
   "skill": "word_meanings_in_context",
   "type": "mc4",
   "q": "Your teacher says “Too short. Explain why.” Which sentence is the best for success? (Glossary: success = “to achieve your goal”.)",
   "a": "The mission is a complete success for me because I saved a chicken.",
   "wrong": [
    "The mission is a complete success.",
    "It was a big success thing.",
    "We had success at school today."
   ],
   "explain": "The short sentence did not explain anything, so the teacher wrote “Too short. Explain why.” The best sentence tells why it was a success: you reached your goal and saved the chicken.",
   "src": "P11 Q4 (red ‘Too short. Explain why.’ 3/5 + blue correction); P13 glossary",
   "weak": true,
   "options": [
    "We had success at school today.",
    "The mission is a complete success.",
    "It was a big success thing.",
    "The mission is a complete success for me because I saved a chicken."
   ]
  },
  {
   "id": "EN1204-1-5",
   "subj": "english",
   "group": "G1",
   "skill": "punctuation_capital_period",
   "type": "mc4",
   "q": "Which sentence is written correctly?",
   "a": "We ran a relay and we won.",
   "wrong": [
    "we ran a relay and we won.",
    "We ran a relay and we won",
    "we ran a relay and we won"
   ],
   "explain": "Start every sentence with a capital letter and end it with a period. Your teacher circled both marks on your relay sentence, so this one is the fully correct form.",
   "src": "P11 Q2 (red capital We + circled period); P10 You Must rules",
   "weak": true,
   "options": [
    "We ran a relay and we won.",
    "we ran a relay and we won.",
    "we ran a relay and we won",
    "We ran a relay and we won"
   ]
  },
  {
   "id": "EN1204-2-1",
   "subj": "english",
   "group": "G2",
   "skill": "be_present_plural",
   "type": "mc4",
   "q": "Our parents __________ traveling to Thailand.",
   "a": "are",
   "wrong": [
    "is",
    "was",
    "were"
   ],
   "explain": "“Our parents” is plural and the sentence is happening now (traveling), so we use are.",
   "src": "P8 Q1 (Verb: To Be, circle the correct to be verb; past and present)",
   "weak": false,
   "options": [
    "is",
    "are",
    "was",
    "were"
   ]
  },
  {
   "id": "EN1204-2-2",
   "subj": "english",
   "group": "G2",
   "skill": "be_past_singular",
   "type": "mc4",
   "q": "Mr. Zak __________ teaching his class.",
   "a": "was",
   "wrong": [
    "were",
    "is",
    "am"
   ],
   "explain": "One person (Mr. Zak) took part in the past, so we use was.",
   "src": "P8 Q2",
   "weak": false,
   "options": [
    "is",
    "were",
    "was",
    "am"
   ]
  },
  {
   "id": "EN1204-2-3",
   "subj": "english",
   "group": "G2",
   "skill": "be_past_negative",
   "type": "mc4",
   "q": "My food __________ delicious, it smelled bad.",
   "a": "was not",
   "wrong": [
    "were not",
    "is",
    "are"
   ],
   "explain": "“Smelled bad” tells us the past, and food is one thing (singular), so the answer is was not.",
   "src": "P8 Q5",
   "weak": false,
   "options": [
    "are",
    "were not",
    "is",
    "was not"
   ]
  },
  {
   "id": "EN1204-2-4",
   "subj": "english",
   "group": "G2",
   "skill": "be_present_singular",
   "type": "mc4",
   "q": "Our class __________ learning about great leaders.",
   "a": "is",
   "wrong": [
    "are",
    "were",
    "am"
   ],
   "explain": "Our class is one group (singular) and it is learning now, so we use is.",
   "src": "P8 Q6",
   "weak": false,
   "options": [
    "is",
    "were",
    "are",
    "am"
   ]
  },
  {
   "id": "EN1204-2-5",
   "subj": "english",
   "group": "G2",
   "skill": "be_past_plural",
   "type": "mc4",
   "q": "Yesterday, they __________ on a field trip.",
   "a": "were",
   "wrong": [
    "was",
    "is",
    "am"
   ],
   "explain": "“Yesterday” tells us the past, and they is plural, so the answer is were.",
   "src": "P8 Q7",
   "weak": false,
   "options": [
    "am",
    "were",
    "is",
    "was"
   ]
  },
  {
   "id": "EN1204-3-1",
   "subj": "english",
   "group": "G3",
   "skill": "text_feature_heading",
   "type": "mc4",
   "q": "“Magnets Help Us” is printed above a paragraph about magnets. What is the name of this text feature?",
   "a": "heading",
   "wrong": [
    "caption",
    "index",
    "glossary"
   ],
   "explain": "A heading tells you what a section is about, and it sits above the paragraph. On your worksheet this picture’s box should read heading.",
   "src": "P5 item 1 (word bank: table of contents/glossary/index/heading/caption/photograph)",
   "weak": true,
   "options": [
    "glossary",
    "index",
    "heading",
    "caption"
   ]
  },
  {
   "id": "EN1204-3-2",
   "subj": "english",
   "group": "G3",
   "skill": "text_feature_toc",
   "type": "mc4",
   "q": "A page lists “Chapter 1: Shark babies … 4, Chapter 2: Where sharks live … 8, Glossary … 24, Index … 27”. What is this feature called?",
   "a": "table of contents",
   "wrong": [
    "index",
    "heading",
    "glossary"
   ],
   "explain": "The list of chapters with page numbers at the front of a book is the table of contents. An index lists words alphabetically instead.",
   "src": "P5 item 2",
   "weak": true,
   "options": [
    "glossary",
    "heading",
    "index",
    "table of contents"
   ]
  },
  {
   "id": "EN1204-3-3",
   "subj": "english",
   "group": "G3",
   "skill": "text_feature_glossary",
   "type": "mc4",
   "q": "A page lists “antennae – thin feelers on the heads of some animals; molt – to shed hair, feathers, skin, or a shell”. What is this feature called?",
   "a": "glossary",
   "wrong": [
    "index",
    "caption",
    "table of contents"
   ],
   "explain": "A glossary gives the meanings of important words, like a mini dictionary in the back of the book. The words are with their meanings here, so it is a glossary.",
   "src": "P5 item 3",
   "weak": true,
   "options": [
    "glossary",
    "index",
    "caption",
    "table of contents"
   ]
  },
  {
   "id": "EN1204-3-4",
   "subj": "english",
   "group": "G3",
   "skill": "text_feature_caption",
   "type": "mc4",
   "q": "Under a photo of a red eye tree frog, the words say “The red eye tree frog lives in the rainforest.” What are these words under the photo called?",
   "a": "caption",
   "wrong": [
    "heading",
    "glossary",
    "index"
   ],
   "explain": "Words under a photo that tell what the photo shows are captions. The picture itself is a photograph; the words under it are the caption.",
   "src": "P5 item 4",
   "weak": true,
   "options": [
    "heading",
    "caption",
    "glossary",
    "index"
   ]
  },
  {
   "id": "EN1204-3-5",
   "subj": "english",
   "group": "G3",
   "skill": "text_feature_index",
   "type": "mc4",
   "q": "A page lists “ants 34, beetles 16, 75, caterpillars 23, eggs 43, grasshoppers 62, 81, larva 77”. What is this feature called?",
   "a": "index",
   "wrong": [
    "glossary",
    "table of contents",
    "caption"
   ],
   "explain": "You got this one right already! An index lists words in ABC order with the page numbers where you can find them.",
   "src": "P5 item 6 (child answered ‘Index’, correct)",
   "weak": true,
   "options": [
    "table of contents",
    "glossary",
    "index",
    "caption"
   ]
  },
  {
   "id": "EN1204-4-1",
   "subj": "english",
   "group": "G4",
   "skill": "vowel_team_ue",
   "type": "mc4",
   "q": "The sky is __________ on a clear day. Which word spells the /oo/ sound with ue?",
   "a": "blue",
   "wrong": [
    "bluu",
    "bleu",
    "blu"
   ],
   "explain": "In blue, the letters ue make the /oo/ sound. You mapped it on your worksheet as b | l | ue.",
   "src": "P4 Q1 (Graph it: b|l|ue, Write it: blue)",
   "weak": true,
   "options": [
    "bleu",
    "blu",
    "bluu",
    "blue"
   ]
  },
  {
   "id": "EN1204-4-2",
   "subj": "english",
   "group": "G4",
   "skill": "vowel_team_ue_day",
   "type": "mc4",
   "q": "The day after Monday is __________. Which is the correct spelling?",
   "a": "Tuesday",
   "wrong": [
    "Thesday",
    "Tuseday",
    "Tuesdey"
   ],
   "explain": "Tuesday uses the ue team for the /oo/ sound: T | ue | s | d | ay. Your notebook wrote Thesday, which is the misspelling to watch out for.",
   "src": "P4 Q4 (child wrote Thesday; Graph it: T|ue|s|d|ay)",
   "weak": true,
   "options": [
    "Tuesday",
    "Thesday",
    "Tuseday",
    "Tuesdey"
   ]
  },
  {
   "id": "EN1204-4-3",
   "subj": "english",
   "group": "G4",
   "skill": "vowel_team_ui",
   "type": "mc4",
   "q": "An apple is a healthy __________. Which is the correct spelling?",
   "a": "fruit",
   "wrong": [
    "froot",
    "fruite",
    "fruut"
   ],
   "explain": "In fruit, the letters ui make the /oo/ sound. You mapped it as f | r | ui | t.",
   "src": "P4 Q5 (Graph it: f|r|ui|t, Write it: fruit)",
   "weak": true,
   "options": [
    "fruite",
    "fruit",
    "fruut",
    "froot"
   ]
  },
  {
   "id": "EN1204-4-4",
   "subj": "english",
   "group": "G4",
   "skill": "vowel_team_ew",
   "type": "mc4",
   "q": "A newt is a small animal that lives in wet places. Which is the correct spelling?",
   "a": "newt",
   "wrong": [
    "nout",
    "knewt",
    "niet"
   ],
   "explain": "In newt, the letters ew make the /oo/ sound. You mapped it on your worksheet as n | ew | t. (knew also uses ew, but it means “to already know” — not the little animal.)",
   "src": "P4 Q3 (Graph it: n|ew|t, Write it: newt)",
   "weak": true,
   "options": [
    "knewt",
    "niet",
    "newt",
    "nout"
   ]
  },
  {
   "id": "EN1204-4-5",
   "subj": "english",
   "group": "G4",
   "skill": "vowel_team_ay",
   "type": "mc4",
   "q": "The little dog ran __________ from home. Which is the correct spelling?",
   "a": "stray",
   "wrong": [
    "strai",
    "straay",
    "stree"
   ],
   "explain": "In stray, the letters ay make the long /a/ sound. You mapped it as s | t | r | ay.",
   "src": "P2 Q1 (Graph it: s|t|r|ay, Write it: stray)",
   "weak": true,
   "options": [
    "straay",
    "strai",
    "stree",
    "stray"
   ]
  },
  {
   "id": "EN1204-5-1",
   "subj": "english",
   "group": "G5",
   "skill": "reading_detail",
   "type": "mc4",
   "q": "What happened to Wilma when she was four years old?",
   "a": "She got sick with polio.",
   "wrong": [
    "She won a bronze medal",
    "She went to college",
    "She joined the basketball team"
   ],
   "explain": "Early in the story, Wilma got very sick with polio when she was four, and she had to work hard to walk again.",
   "src": "P7 Q2 (Wilma Rudolph Comprehension Check, child circled C)",
   "weak": false,
   "options": [
    "She got sick with polio.",
    "She won a bronze medal",
    "She joined the basketball team",
    "She went to college"
   ]
  },
  {
   "id": "EN1204-5-2",
   "subj": "english",
   "group": "G5",
   "skill": "reading_why",
   "type": "mc4",
   "q": "Why did Wilma’s brothers and sisters help her exercise her left foot and leg?",
   "a": "They wanted to help her get better and walk again.",
   "wrong": [
    "They wanted her to play basketball with them.",
    "They wanted her to win a gold medal.",
    "The doctor told them to do it."
   ],
   "explain": "Her family helped her practice so she could get better and walk again — that is why they exercised with her.",
   "src": "P7 Q3 (child circled A)",
   "weak": false,
   "options": [
    "They wanted her to play basketball with them.",
    "They wanted to help her get better and walk again.",
    "The doctor told them to do it.",
    "They wanted her to win a gold medal."
   ]
  },
  {
   "id": "EN1204-5-3",
   "subj": "english",
   "group": "G5",
   "skill": "reading_why",
   "type": "mc4",
   "q": "Why did Wilma’s dad say both girls had to play on the basketball team?",
   "a": "He wanted both of his daughters to have a chance to play.",
   "wrong": [
    "He wanted Wilma to be the star player on the team.",
    "He wanted the coach to pick the best players.",
    "He wanted to become the coach."
   ],
   "explain": "Wilma’s dad wanted a fair chance for both daughters, so both girls had to play.",
   "src": "P7 Q4 (child circled B)",
   "weak": false,
   "options": [
    "He wanted the coach to pick the best players.",
    "He wanted Wilma to be the star player on the team.",
    "He wanted both of his daughters to have a chance to play.",
    "He wanted to become the coach."
   ]
  },
  {
   "id": "EN1204-5-4",
   "subj": "english",
   "group": "G5",
   "skill": "reading_detail_number",
   "type": "mc4",
   "q": "What did Wilma win at the 1960 Olympics?",
   "a": "Three gold medals",
   "wrong": [
    "One gold medal",
    "Two gold medals",
    "One bronze medal"
   ],
   "explain": "At the 1960 Olympics Wilma won three gold medals — an amazing result after her hard childhood.",
   "src": "P7 Q5 (child circled D)",
   "weak": false,
   "options": [
    "One gold medal",
    "Two gold medals",
    "One bronze medal",
    "Three gold medals"
   ]
  },
  {
   "id": "EN1204-5-5",
   "subj": "english",
   "group": "G5",
   "skill": "reading_main_idea",
   "type": "mc4",
   "q": "What does Wilma’s story teach us?",
   "a": "If you work hard and never give up, you can do amazing things.",
   "wrong": [
    "Winning is the only thing that matters",
    "You should never try new things",
    "Childhood sickness will stop you achieving great things"
   ],
   "explain": "The story is called “Against All Odds”: Wilma worked hard and never gave up, so her story teaches us that we can do amazing things too.",
   "src": "P7 Q6 (child circled B)",
   "weak": false,
   "options": [
    "If you work hard and never give up, you can do amazing things.",
    "Winning is the only thing that matters",
    "Childhood sickness will stop you achieving great things",
    "You should never try new things"
   ]
  },
  {
   "id": "EN1204-6-1",
   "subj": "english",
   "group": "G6",
   "skill": "abbrev_title",
   "type": "mc4",
   "q": "Which is the correct abbreviation for Doctor?",
   "a": "Dr.",
   "wrong": [
    "Dr",
    "Dctor",
    "Drctr"
   ],
   "explain": "An abbreviation is a short way to write a word, and abbreviations end with a period. From your chart: Doctor – Dr.",
   "src": "P6 TITLES OF PEOPLE table (Doctor – Dr.)",
   "weak": false,
   "options": [
    "Dr",
    "Dr.",
    "Drctr",
    "Dctor"
   ]
  },
  {
   "id": "EN1204-6-2",
   "subj": "english",
   "group": "G6",
   "skill": "abbrev_title",
   "type": "mc4",
   "q": "My teacher’s name is Lee, and everyone calls her __________ Lee. Which is the correct abbreviation for Mister?",
   "a": "Mr.",
   "wrong": [
    "Mrs",
    "Ms",
    "Mr"
   ],
   "explain": "Mister – Mr. Remember the period at the end. Mrs. is for a married woman and Ms. is used when you do not use that title form.",
   "src": "P6 TITLES OF PEOPLE table (Mister – Mr.)",
   "weak": false,
   "options": [
    "Mrs",
    "Ms",
    "Mr.",
    "Mr"
   ]
  },
  {
   "id": "EN1204-6-3",
   "subj": "english",
   "group": "G6",
   "skill": "abbrev_day",
   "type": "mc4",
   "q": "The day after Monday is __________. Which is the correct abbreviation from your chart?",
   "a": "Tues.",
   "wrong": [
    "Tues",
    "Tue",
    "Td"
   ],
   "explain": "From the days of the week chart: Tuesday – Tues. Abbreviations end with a period, so Tues. is right.",
   "src": "P6 DAYS OF THE WEEK table (Tuesday – Tues.)",
   "weak": false,
   "options": [
    "Tue",
    "Tues",
    "Td",
    "Tues."
   ]
  },
  {
   "id": "EN1204-6-4",
   "subj": "english",
   "group": "G6",
   "skill": "abbrev_address",
   "type": "mc4",
   "q": "We live on Oak __________. Which is the correct abbreviation for Road?",
   "a": "Rd.",
   "wrong": [
    "Rd",
    "Rode",
    "Rwd"
   ],
   "explain": "From the addresses chart: Road – Rd. It ends with a period, just like Street – St. and Avenue – Ave.",
   "src": "P6 ADDRESSES table (Road – Rd.)",
   "weak": false,
   "options": [
    "Rd.",
    "Rode",
    "Rwd",
    "Rd"
   ]
  },
  {
   "id": "EN1204-6-5",
   "subj": "english",
   "group": "G6",
   "skill": "abbrev_measure",
   "type": "mc4",
   "q": "The rope is two __________ long. Which is the correct abbreviation for foot?",
   "a": "ft.",
   "wrong": [
    "rt",
    "f.t",
    "flt"
   ],
   "explain": "From the measurement chart: foot – ft. The period at the end is part of the abbreviation.",
   "src": "P6 MEASUREMENT table (foot – ft.)",
   "weak": false,
   "options": [
    "f.t",
    "ft.",
    "flt",
    "rt"
   ]
  }
 ]
};

  /* Chief 12-01 裁①（家长可见披露做全）：purchased 三书卡面/书页 provenance 屏上补中文——
     运行时叠加显示，盘上 banks-reading-internal.js 一字节不动（审签针不变）；英文串保留。 */
  document.addEventListener('DOMContentLoaded', function () {
    var M = window.MT || {};
    var books = ((M.READING_BANK || {}).books || []).concat(((M.READING_BANK_INTERNAL || {}).books) || []);
    books.forEach(function (b) {
      if (b && b.provenance && b.provenance.indexOf('Parent-provided copy') >= 0
          && b.provenance.indexOf('家长提供副本') < 0) {
        b.provenance += ' · 家长提供副本';
      }
    });
  });
})();
