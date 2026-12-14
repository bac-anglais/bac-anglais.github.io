/* Content written for BAC Anglais. Original lessons, exercises and practice papers. */

const LESSONS = [
  { id:'g1', unit:'Grammar', title:'Present perfect or past simple?', minutes:4,
    body:[
      'Use the <b>past simple</b> for a finished action at a known time: <i>I finished the essay yesterday.</i>',
      'Use the <b>present perfect</b> when the time is not stated, or when the result still matters now: <i>I have finished the essay, so I can help you.</i>',
      'Time words decide the tense. <b>yesterday, last week, in 2020, two days ago</b> take the past simple. <b>ever, never, just, already, yet, since, for</b> usually take the present perfect.'
    ],
    examples:[
      { en:'She has lived in Rabat since 2019.', note:'started in the past, still true' },
      { en:'She lived in Rabat for two years.', note:'a finished period' },
      { en:'I have just sent the email.', note:'the result is fresh' }
    ],
    tip:'If you can add a past date to the sentence, use the past simple.' },

  { id:'g2', unit:'Grammar', title:'The passive voice', minutes:4,
    body:[
      'Use the passive when the action matters more than the person who did it, or when the doer is unknown: <i>The results were published in June.</i>',
      'Form: <b>be</b> in the right tense + <b>past participle</b>: is written, was written, has been written, will be written.',
      'Add <b>by + agent</b> only when it is useful: <i>The novel was written by a teacher from Agadir.</i>'
    ],
    examples:[
      { en:'English is taught in every secondary school.', note:'present simple passive' },
      { en:'The road was repaired last summer.', note:'past simple passive' },
      { en:'The forms must be signed before Friday.', note:'modal passive: modal + be + participle' }
    ],
    tip:'Ask: does the reader care more about the action or the doer? If the action, go passive.' },

  { id:'g3', unit:'Grammar', title:'Conditionals: first, second, third', minutes:5,
    body:[
      '<b>First</b> - real future possibility: <i>If you revise every day, you will pass.</i> (if + present simple, will + verb)',
      '<b>Second</b> - imaginary present: <i>If I had more time, I would read more.</i> (if + past simple, would + verb)',
      '<b>Third</b> - impossible past: <i>If I had started earlier, I would have finished.</i> (if + had + participle, would have + participle)',
      'Never put <b>will</b> or <b>would</b> inside the if-clause.'
    ],
    examples:[
      { en:'If it rains, we will study inside.', note:'first: real' },
      { en:'If I were you, I would ask the teacher.', note:'second: advice' },
      { en:'If she had known, she would have told us.', note:'third: too late now' }
    ],
    tip:'Count the pasts: none = first, one = second, two = third.' },

  { id:'g4', unit:'Grammar', title:'Reported speech', minutes:5,
    body:[
      'When you report what someone said, the tense usually moves one step back: <i>"I am tired," she said.</i> becomes <i>She said she was tired.</i>',
      'Present simple to past simple, past simple to past perfect, will to would, can to could, must to had to.',
      'Time words move too: now to then, today to that day, tomorrow to the next day, here to there.',
      'Questions keep statement word order: <i>He asked me where I lived.</i>'
    ],
    examples:[
      { en:'She told us she had already seen the film.', note:'past simple to past perfect' },
      { en:'He asked me whether I could help.', note:'yes/no question with whether' },
      { en:'They said they would arrive the next day.', note:'will to would' }
    ],
    tip:'Report the meaning, not the words.' },

  { id:'v1', unit:'Vocabulary', title:'How to make a word stay', minutes:3,
    body:[
      'A word is yours when you can use it, not when you have read it.',
      'Learn words in chunks: <b>make progress</b>, <b>take notes</b>, <b>heavy rain</b>, <b>do research</b>.',
      'Every new word you meet here can go into the <b>Words</b> tab. The scheduler brings it back just before you would forget it, and you rate how hard it felt.'
    ],
    examples:[
      { en:'make progress (not do progress)', note:'collocation' },
      { en:'take an exam / sit an exam', note:'both correct, different register' },
      { en:'do homework, do research, do a favour', note:'do + work' }
    ],
    tip:'One word a day used in a sentence beats twenty words read once.' },

  { id:'v2', unit:'Vocabulary', title:'Word families and suffixes', minutes:3,
    body:[
      'One root gives you four words: <i>succeed, success, successful, successfully</i>.',
      'Noun endings: <b>-tion, -ment, -ness, -ity, -ance</b>. Adjective endings: <b>-ful, -less, -ive, -able, -ous</b>. Person endings: <b>-er, -ist, -ian</b>.',
      'Learn the family, not the single word: it doubles your range in writing.'
    ],
    examples:[
      { en:'care, careful, carefully, carelessness', note:'four forms, one root' },
      { en:'decide, decision, decisive', note:'spelling changes with the family' },
      { en:'improve, improvement, improved', note:'verb, noun, adjective' }
    ],
    tip:'Before you write a word, check its class: is it a noun here or an adjective?' },

  { id:'f1', unit:'Functions', title:'Asking for and giving advice', minutes:3,
    body:[
      'Ask: <i>What should I do about...? Do you think I ought to...? If you were me, what would you do?</i>',
      'Give: <i>You should... / You had better... / Have you thought about...? / Why don\'t you...? / It might be a good idea to...</i>',
      'Refuse advice politely: <i>That is a good idea, but I have already tried it.</i>'
    ],
    examples:[
      { en:'If I were you, I would start with the writing tasks.', note:'second conditional as advice' },
      { en:'You had better revise the irregular verbs.', note:'strong advice, almost a warning' },
      { en:'Why don\'t you ask your teacher for the correction?', note:'soft suggestion' }
    ],
    tip:'In the exam, the function question usually asks you to match the sentence to its purpose, not to translate it.' },

  { id:'f2', unit:'Functions', title:'Opinions, agreeing and disagreeing', minutes:3,
    body:[
      'Give an opinion: <i>In my view... / I am convinced that... / It seems to me that... / As far as I am concerned...</i>',
      'Agree: <i>I could not agree more. / That is exactly how I see it. / You have a point there.</i>',
      'Disagree politely: <i>I see your point, but... / I am not sure I agree. / That may be true, although...</i>',
      'A writing task scores higher when the opinion is followed by a reason and an example.'
    ],
    examples:[
      { en:'In my view, school uniforms save families money.', note:'opinion + claim' },
      { en:'I see your point, but the cost is still high.', note:'polite disagreement' },
      { en:'That may be true, although the evidence is thin.', note:'concession' }
    ],
    tip:'Opinion, reason, example. Three sentences, full marks for content.' }
];

const LISTEN = [
  { id:'l1', text:'The exam starts at nine, so be at the school by half past eight.' },
  { id:'l2', text:'I have already revised the grammar, but I still need to practise the writing.' },
  { id:'l3', text:'If you read for twenty minutes every day, your vocabulary will grow quickly.' },
  { id:'l4', text:'The teacher asked us to hand in the essay before Friday.' },
  { id:'l5', text:'Could you explain the difference between since and for?' },
  { id:'l6', text:'She said she would send the notes the next day.' },
  { id:'l7', text:'The results were published on the school website last week.' },
  { id:'l8', text:'You had better take a bottle of water to the exam room.' },
  { id:'l9', text:'I am not sure I agree, although I see your point.' },
  { id:'l10', text:'Most students find the listening paper harder than the reading paper.' }
];

const SPEAK = [
  { id:'s1', text:'I have studied English for three years.' },
  { id:'s2', text:'If I had more time, I would read more books in English.' },
  { id:'s3', text:'The homework was given to us on Monday.' },
  { id:'s4', text:'Could you repeat the question, please?' },
  { id:'s5', text:'In my opinion, learning a language takes patience.' },
  { id:'s6', text:'She told me she had already finished the project.' },
  { id:'s7', text:'I am looking forward to the summer holidays.' },
  { id:'s8', text:'You should revise a little every day instead of everything at once.' },
  { id:'s9', text:'The film was so boring that I fell asleep.' },
  { id:'s10', text:'Thank you for explaining that again.' }
];

const QUIZ = [
  { u:'Grammar', q:'I ___ my homework two hours ago.', o:['have finished','finished','was finishing','finish'], a:1, w:'"Two hours ago" fixes a finished past time, so past simple.' },
  { u:'Grammar', q:'She ___ in Marrakech since 2020.', o:['lives','lived','has lived','is living'], a:2, w:'"Since" points to a period that continues to now: present perfect.' },
  { u:'Grammar', q:'The bridge ___ in 1998.', o:['built','was built','has built','is building'], a:1, w:'The action matters, not the doer, and the time is past: past simple passive.' },
  { u:'Grammar', q:'If I ___ you, I would accept the offer.', o:['am','was','were','will be'], a:2, w:'Second conditional uses were with all persons, especially in advice.' },
  { u:'Grammar', q:'If she had studied, she ___ the exam.', o:['would pass','will pass','would have passed','passed'], a:2, w:'Third conditional: if + past perfect, would have + past participle.' },
  { u:'Grammar', q:'He asked me where I ___.', o:['live','lived','do I live','did I live'], a:1, w:'Reported question: tense back to past simple, statement word order.' },
  { u:'Grammar', q:'You ___ bring a pen; the school gives you one.', o:['mustn\'t','don\'t have to','shouldn\'t','can\'t'], a:1, w:'It is not necessary, so "don\'t have to". "Mustn\'t" would mean it is forbidden.' },
  { u:'Grammar', q:'The forms ___ before Friday.', o:['must sign','must be signed','must to be signed','must be sign'], a:1, w:'Modal passive: modal + be + past participle.' },
  { u:'Grammar', q:'She said she ___ arrive the next day.', o:['will','would','is going','has'], a:1, w:'Will becomes would in reported speech.' },
  { u:'Grammar', q:'I have lived here ___ three years.', o:['since','for','during','from'], a:1, w:'"For" goes with a length of time; "since" goes with a starting point.' },
  { u:'Vocabulary', q:'Students who ___ progress every week feel more confident.', o:['do','make','take','get'], a:1, w:'The collocation is "make progress".' },
  { u:'Vocabulary', q:'The noun from "decide" is ___.', o:['deciding','decisive','decision','decidedly'], a:2, w:'decide (verb) gives decision (noun) and decisive (adjective).' },
  { u:'Vocabulary', q:'Choose the correct collocation: ___ an exam.', o:['do','make','take','play'], a:2, w:'You "take" or "sit" an exam.' },
  { u:'Vocabulary', q:'"Careless" is the opposite of ___.', o:['careful','caring','careless','carefree'], a:0, w:'-less removes the quality; -ful adds it.' },
  { u:'Vocabulary', q:'He was ___ to hear the news, so he called his mother.', o:['thrilled','bored','tired','annoyed'], a:0, w:'The second clause shows strong positive feeling: thrilled.' },
  { u:'Functions', q:'Your friend wants a polite way to disagree. Which fits?', o:['You are wrong.','I see your point, but I am not sure I agree.','No, that is false.','I do not care.'], a:1, w:'Concede first, then disagree: that is the polite pattern.' },
  { u:'Functions', q:'Which sentence gives strong advice?', o:['You might try the library.','You had better revise tonight.','You could go.','Maybe later.'], a:1, w:'"Had better" carries strong advice, close to a warning.' },
  { u:'Functions', q:'"If you were me, what would you do?" is asking for ___.', o:['permission','advice','an apology','an opinion about a film'], a:1, w:'The second conditional question is a standard way to ask for advice.' },
  { u:'Functions', q:'Which opener states an opinion most formally?', o:['I think so, yeah.','In my view, ...','Guess what, ...','Whatever, ...'], a:1, w:'"In my view" is the formal register expected in writing tasks.' },
  { u:'Functions', q:'A classmate says: "That may be true, although the evidence is thin." They are ___.', o:['agreeing fully','disagreeing politely','apologising','complimenting'], a:1, w:'Concession plus doubt is polite disagreement.' }
];

const VOCAB = [
  { w:'revise', pos:'verb', d:'to study something again before an exam', e:'I revise the grammar every evening.' },
  { w:'revision', pos:'noun', d:'the act of studying again before an exam', e:'Revision is easier in short daily sessions.' },
  { w:'essay', pos:'noun', d:'a short piece of writing on one subject', e:'The essay must be about 180 words.' },
  { w:'paragraph', pos:'noun', d:'a group of sentences on one idea', e:'Start each paragraph with a topic sentence.' },
  { w:'summarise', pos:'verb', d:'to give the main points in a short form', e:'Summarise the text in three sentences.' },
  { w:'highlight', pos:'verb', d:'to mark the important part', e:'Highlight the key words in the question.' },
  { w:'confidence', pos:'noun', d:'the feeling that you can do something well', e:'Speaking in class builds confidence.' },
  { w:'fluent', pos:'adjective', d:'able to speak easily and without long pauses', e:'She is fluent in three languages.' },
  { w:'accurate', pos:'adjective', d:'correct in every detail', e:'Make sure the spelling is accurate.' },
  { w:'improve', pos:'verb', d:'to become or make better', e:'Reading improves your vocabulary.' },
  { w:'improvement', pos:'noun', d:'the change that makes something better', e:'There is a clear improvement in his writing.' },
  { w:'effort', pos:'noun', d:'the energy you put into something', e:'Your effort shows in the final draft.' },
  { w:'deadline', pos:'noun', d:'the time by which work must be finished', e:'The deadline is Friday at noon.' },
  { w:'hand in', pos:'phrasal verb', d:'to give finished work to a teacher', e:'Hand in your paper at the end of the lesson.' },
  { w:'task', pos:'noun', d:'a piece of work you have to do', e:'The writing task has two parts.' },
  { w:'instruction', pos:'noun', d:'a statement telling you what to do', e:'Read the instructions twice.' },
  { w:'answer key', pos:'noun', d:'the correct answers to an exercise', e:'Check your work against the answer key.' },
  { w:'mistake', pos:'noun', d:'something done wrongly', e:'Learn from each mistake you make.' },
  { w:'correct', pos:'verb', d:'to show what is wrong and put it right', e:'Correct your partner\'s paragraph.' },
  { w:'pronounce', pos:'verb', d:'to say a word in the right way', e:'How do you pronounce this word?' },
  { w:'pronunciation', pos:'noun', d:'the way a word is said', e:'Her pronunciation is clear and easy to follow.' },
  { w:'vocabulary', pos:'noun', d:'the words you know and use', e:'A wide vocabulary helps in every paper.' },
  { w:'collocation', pos:'noun', d:'words that naturally go together', e:'"Heavy rain" is a collocation.' },
  { w:'synonym', pos:'noun', d:'a word with a similar meaning', e:'"Big" and "large" are synonyms.' },
  { w:'opposite', pos:'noun', d:'a word with a contrary meaning', e:'"Cheap" is the opposite of "expensive".' },
  { w:'context', pos:'noun', d:'the words around a word that help its meaning', e:'Guess the meaning from the context.' },
  { w:'passage', pos:'noun', d:'a short section of a text', e:'Read the passage once quickly, then again slowly.' },
  { w:'comprehension', pos:'noun', d:'understanding of what you read or hear', e:'The comprehension questions come first.' },
  { w:'gap', pos:'noun', d:'an empty space where a word is missing', e:'Fill each gap with one word.' },
  { w:'option', pos:'noun', d:'one of the choices you can pick', e:'Choose the best option, a, b or c.' },
  { w:'evidence', pos:'noun', d:'facts that support an idea', e:'Use evidence from the text.' },
  { w:'argument', pos:'noun', d:'a set of reasons for or against something', e:'Build a clear argument in the writing task.' },
  { w:'conclusion', pos:'noun', d:'the final part that sums up your ideas', e:'End with a short conclusion.' },
  { w:'introduction', pos:'noun', d:'the opening part of a piece of writing', e:'State your position in the introduction.' },
  { w:'coherent', pos:'adjective', d:'clear and well connected', e:'A coherent text uses linking words.' },
  { w:'despite', pos:'preposition', d:'in spite of', e:'Despite the noise, she kept working.' }
];

const EXAM = {
  title:'Practice paper 1 - Reading and writing',
  minutes:35,
  passage:[
    'For many students, the last month before the baccalaureate is the hardest part of the year. The work is not new any more; the difficulty is keeping it all in mind. Teachers in several schools have started to change the way they prepare their classes, and the results are encouraging.',
    'The first change is short and regular practice. Instead of one long revision session on Saturday, students do twenty minutes a day, five days a week. Twenty minutes is easy to protect: it fits between two other tasks and it is short enough that nobody postpones it. A daily session also makes it easier to notice what is still unclear, because the gap appears the same day, not three weeks later.',
    'The second change is active recall. Reading a lesson again feels productive, but it mostly builds familiarity, not memory. Students who close the book and try to write down what they remember find out quickly where the holes are. A page of notes written from memory is worth more than five pages read with the book open.',
    'The third change is speaking. A language learned only with the eyes stays weak. When students say the sentences aloud, even alone in a room, they hear their own mistakes and correct them. Some teachers now ask for two minutes of spoken practice at the start of every lesson, and they say the improvement in writing is visible as well.',
    'None of this requires money or equipment. It requires a schedule and a little honesty about what has been learned and what has not.'
  ],
  questions:[
    { q:'What is the main difficulty described in the first paragraph?', o:['Learning new lessons','Keeping existing knowledge in mind','Finding textbooks','Travelling to school'], a:1, w:'The text says the work is not new; the difficulty is keeping it in mind.' },
    { q:'Why does the text prefer twenty minutes a day to one long session?', o:['It is easier to fit in and harder to postpone','Teachers ask for it','It uses less paper','It replaces homework'], a:0, w:'It fits between tasks and is short enough that nobody postpones it.' },
    { q:'According to the text, reading a lesson again mainly builds ___.', o:['memory','familiarity','confidence','speed'], a:1, w:'The third paragraph says it builds familiarity, not memory.' },
    { q:'What does the writer recommend instead of rereading?', o:['Writing from memory with the book closed','Reading faster','Copying the lesson twice','Listening to music while studying'], a:0, w:'Active recall: close the book and write what you remember.' },
    { q:'The text says spoken practice ___.', o:['is only useful for the listening paper','makes writing improve too','needs special equipment','should replace writing practice'], a:1, w:'Teachers say the improvement in writing is visible as well.' },
    { q:'Which sentence best states the writer\'s conclusion?', o:['The method costs a lot of money','Only good students benefit','A schedule and honesty are enough','Schools need new technology'], a:2, w:'The last paragraph: no money or equipment, just a schedule and honesty.' }
  ],
  writing:{
    prompt:'Your school magazine is preparing an article on how students should revise for the baccalaureate. Write an article (about 180 words) giving your opinion on the best way to revise, with at least two reasons and one example from your own experience.',
    tips:[
      'Open with a question or a short statement to catch the reader.',
      'Give two reasons, each followed by an example.',
      'Use linking words: first, moreover, however, as a result.',
      'Finish with a recommendation, not a new idea.'
    ]
  }
};
