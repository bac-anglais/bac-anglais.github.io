/* BAC Anglais - one unit per theme of the 2eme annee bac English syllabus.
   Themes follow the ministry guidelines of 2007 (10 units, 5 per semester) and the
   order used in class: youth, humour, education, sustainable development, women and
   power, cultural values, citizenship, international organisations, science and
   technology, brain drain. All passages and questions are original. */

const UNITS = [
{
  id:'u1', n:1, semester:1, title:'The gifts of youth',
  lead:'Energy, time, plasticity and friends. What the age between school and adult life actually gives you, and what it costs.',
  reading:{
    title:'The age that builds', minutes:7,
    passage:[
      "Ask adults what they remember about being twenty and you will hear two answers. Some describe energy, curiosity and the freedom to try things. Others remember pressure: exams, family expectations, and the feeling of being measured by results. Both answers are true, and they describe the same age from two sides.",
      "The gifts of youth are not a slogan. They are specific advantages that fade if they are not used. The first is time. A student of twenty can learn a language, change direction, fail at something small and start again without losing years. The second is plasticity: the brain at that age still adapts quickly to new skills, which is why a first job often teaches more than a course does.",
      "The third gift is the company of peers. Young people learn from each other at a speed no classroom can match. A group of friends who read, argue and build things together creates its own school. The danger is the same company turning into pressure: the fear of being the one who stays home, the need to live the same life as everyone else.",
      "In Morocco the pressure has a particular shape. Many students carry the hope of a whole family, and a failure at the baccalaureate feels like a failure for everyone. That weight can push a young person towards a path that looks safe and feels empty. It can also build a discipline that lasts for years.",
      "What turns these gifts into a life is not talent but direction. A young person who chooses one skill, protects two hours a day for it, and finds one older person to ask honest questions will move further in a year than a cleverer person who waits for the perfect plan."
    ],
    questions:[
      { q:"What does the first paragraph say about adults' memories of being twenty?", o:["They remember it as easy","They remember both energy and pressure","They remember almost nothing","They remember only the exams"], a:1, w:"The paragraph gives two answers and says both are true: energy and pressure." },
      { q:"According to the text, why does a first job often teach more than a course?", o:["It pays better","The brain at that age adapts quickly to new skills","Courses are badly taught","Jobs last longer"], a:1, w:"The second paragraph links the first job to the plasticity of the brain at that age." },
      { q:"What danger does the writer see in the company of peers?", o:["Friends give bad advice","It can become pressure to live the same life as everyone else","Young people stop studying","It costs too much money"], a:1, w:"The text says the same company can turn into pressure and the fear of being different." },
      { q:"How does the text describe the pressure on Moroccan students?", o:["It is smaller than elsewhere","It is carried for a whole family, so failure feels shared","It comes only from teachers","It ends after the baccalaureate"], a:1, w:"Many students carry the hope of a whole family, so a failure feels like a failure for everyone." },
      { q:"What turns the gifts of youth into a life, according to the writer?", o:["Talent","Waiting for the perfect plan","Direction: one skill, protected hours, one honest older person","A large group of friends"], a:2, w:"The last paragraph names direction, one skill, two protected hours a day and one older person to ask." },
      { q:"Which sentence best states the writer's view?", o:["Youth is wasted on the young","Advantages matter only when they are used with direction","Exams should be abolished","Peers are a bad influence"], a:1, w:"The gifts are described as advantages that fade if they are not used with direction." }
    ]
  },
  vocab:[
    { w:"ambition", pos:"noun", d:"a strong wish to achieve something", e:"Her ambition is to study medicine in Rabat." },
    { w:"commitment", pos:"noun", d:"the decision to give time and effort to something", e:"The club needs a real commitment, not one visit." },
    { w:"curiosity", pos:"noun", d:"the wish to know or learn about something", e:"Curiosity made him open the old dictionary." },
    { w:"resilience", pos:"noun", d:"the ability to continue after a difficulty", e:"Resilience matters more than luck in the first year." },
    { w:"peer pressure", pos:"noun", d:"the influence of friends of the same age on your choices", e:"Peer pressure pushed him to skip the revision session." },
    { w:"to volunteer", pos:"verb", d:"to offer to do something without being paid", e:"She volunteers at the local library on Saturdays." },
    { w:"to take the initiative", pos:"phrase", d:"to act first, without waiting to be told", e:"He took the initiative and organised the study group." },
    { w:"open-minded", pos:"adjective", d:"ready to listen to new ideas", e:"An open-minded teacher accepts a different answer." },
    { w:"self-confidence", pos:"noun", d:"belief in your own ability", e:"Speaking in class built her self-confidence." },
    { w:"to burn out", pos:"phrasal verb", d:"to become too tired to continue", e:"Students who never rest burn out before the exams." },
    { w:"role model", pos:"noun", d:"a person whose behaviour you want to copy", e:"His older sister is his role model." },
    { w:"determination", pos:"noun", d:"the firm decision to keep trying", e:"With determination she improved her mark by six points." }
  ],
  grammar:{
    title:'Past perfect simple and continuous', minutes:5,
    body:[
      "The past perfect simple puts one action before another past action: <i>By the time the exam started, she had finished the revision.</i>",
      "Form: <b>had + past participle</b>. It is the past of the present perfect: <i>I have lost my notes</i> becomes <i>I had lost my notes</i>.",
      "Use the past perfect continuous for an activity that was still going on when something else happened: <i>He had been studying for three hours when the power went off.</i> Form: <b>had been + -ing</b>.",
      "The simple form focuses on the result, the continuous on the activity: <i>She had painted the wall</i> means it was finished; <i>She had been painting the wall</i> means the work was in progress.",
      "With <b>before, after, by the time, when</b> the past perfect is common, though not always necessary, because those words already show the order."
    ],
    examples:[
      { en:"By 2019 he had already left school.", note:"earlier than another past moment" },
      { en:"They had been waiting for an hour when the bus came.", note:"activity before an event" },
      { en:"She had not finished the essay, so she asked for two more days.", note:"result, negative" }
    ],
    tip:"Two past actions? Put the earlier one in the past perfect and the later one in the past simple."
  },
  functions:{
    title:'Making and responding to requests', minutes:4,
    body:[
      "Make a request: <i>Could you...? Would you mind...? Do you think you could...? I wonder if you could...</i>",
      "The longer the request, the more polite it sounds. <i>Could you open the window?</i> is fine between friends; <i>Would you mind opening the window?</i> is softer.",
      "Accept: <i>Of course. / Certainly. / No problem. / I would be glad to.</i>",
      "Refuse politely and give a reason: <i>I am afraid I cannot, I have a class at that time. / I would rather not, if you do not mind.</i>",
      "Watch the grammar after <b>Would you mind</b>: the -ing form, never the infinitive."
    ],
    examples:[
      { en:"Could you lend me your notes for the weekend?", note:"neutral request" },
      { en:"Would you mind speaking a little more slowly?", note:"polite, with -ing" },
      { en:"I am afraid I cannot help today, I am revising for the test.", note:"refusal plus reason" }
    ],
    tip:"A refusal without a reason sounds rude in English; one short reason makes it polite."
  },
  writing:{
    prompt:"Your school magazine is preparing a page on what young people in Morocco can offer their communities. Write an article (about 180 words) describing two gifts of youth and explaining how they can be used. Give one example from your own experience.",
    tips:[
      "Open with a short scene or a question, not with a definition.",
      "Name two specific gifts: time, plasticity, energy, the company of friends.",
      "Give one example for each gift, and keep it concrete.",
      "Use the past perfect once to show what happened before something else.",
      "Finish with a recommendation, not a new idea."
    ],
    useful:["One advantage young people have is...","What I noticed in my own case was...","By the time I finished..., I had already...","For that reason, I would suggest..."]
  },
  practice:[
    { u:"Unit 1 - Grammar", q:"By the time the bell rang, the students ___ the whole exercise.", o:["finish","had finished","have finished","were finishing"], a:1, w:"The exercise was completed before another past action, so past perfect." },
    { u:"Unit 1 - Grammar", q:"She ___ for two hours when the lights went out.", o:["had been revising","revised","has revised","was revised"], a:0, w:"An activity in progress up to a past moment: past perfect continuous." },
    { u:"Unit 1 - Grammar", q:"He told me he ___ never ___ a mountain before that day.", o:["has / climbed","had / climbed","was / climbing","did / climb"], a:1, w:"Before a past moment, with never: had never climbed." },
    { u:"Unit 1 - Vocabulary", q:"The ability to keep going after a difficulty is ___.", o:["ambition","resilience","curiosity","determination"], a:1, w:"Resilience is the ability to recover and continue." },
    { u:"Unit 1 - Functions", q:"Which is the most polite request?", o:["Open the window.","Open the window, please.","Would you mind opening the window?","You must open the window."], a:2, w:"Would you mind + -ing is the softest of these forms." },
    { u:"Unit 1 - Reading", q:"In the passage, the company of peers is described as ___.", o:["useless for learning","a fast way to learn and a possible source of pressure","the only real school","a reason to leave school"], a:1, w:"The text gives both sides: fast learning and pressure." }
  ]
},
{
  id:'u2', n:2, semester:1, title:'Humour',
  lead:'Why jokes work, what laughter does to a group, and how to talk about something funny without losing it.',
  reading:{
    title:'The mechanics of a joke', minutes:7,
    passage:[
      "A joke is a small machine with two parts: a setup and a turn. The setup builds an expectation, and the turn breaks it in a way that still makes sense. If the turn makes no sense, the joke fails. If the turn is exactly what we expected, there is no joke at all.",
      "This is why a joke rarely survives translation. The turn usually depends on a double meaning, a sound or a cultural reference that belongs to one language. An English pun on two meanings of the same word cannot be moved into Arabic without losing the mechanism. What can travel is the situation: the stingy neighbour, the impossible exam, the mother who knows everything.",
      "Laughter is also social. People laugh more in a group than alone, and they laugh more when they hear someone else laugh first. A comedian does not only tell jokes; he gives the audience permission to laugh, and the audience gives the same permission back. Recorded laughter in old television shows worked on this principle, and it still does.",
      "Humour has a cost when the turn depends on a person. A joke about a group is funny to the people inside the group and a small injury to the people outside it, and the difference is not a matter of sensitivity. It is a question of who is holding the power in the room.",
      "In an exam answer, humour is easier to analyse than to perform. Say what the expectation was, how it was broken, and why the break is acceptable. That three-part answer works for a cartoon as well as for a sentence."
    ],
    questions:[
      { q:"What are the two parts of a joke according to the text?", o:["A speaker and a listener","A setup and a turn","A word and a picture","A story and a moral"], a:1, w:"The first paragraph names the setup and the turn." },
      { q:"Why does a joke rarely survive translation?", o:["Other languages have no humour","The turn depends on meaning, sound or a cultural reference","Translators are not funny","Jokes are too short"], a:1, w:"The turn usually depends on a double meaning, a sound or a cultural reference." },
      { q:"What can travel between languages, according to the passage?", o:["Puns","The situation behind the joke","Word play","The exact wording"], a:1, w:"The text says what can travel is the situation." },
      { q:"What does the text say about laughter in a group?", o:["It is rarer than laughing alone","People laugh more, and laughter gives permission to laugh","It is always polite","It has no effect"], a:1, w:"People laugh more in a group and laughter gives the audience permission." },
      { q:"When does humour have a cost?", o:["When it is too long","When the turn depends on a person or a group","When it is written down","When nobody laughs"], a:1, w:"A joke about a group injures the people outside it; the text links this to power." },
      { q:"How does the writer suggest analysing humour in an exam?", o:["By explaining the joke in detail","By naming the expectation, the break, and why the break is acceptable","By translating it","By saying whether it is funny"], a:1, w:"The last paragraph gives that three-part answer." }
    ]
  },
  vocab:[
    { w:"joke", pos:"noun", d:"something said to make people laugh", e:"He told a joke about the school bus." },
    { w:"punchline", pos:"noun", d:"the last part of a joke that makes it funny", e:"The punchline depended on a double meaning." },
    { w:"pun", pos:"noun", d:"a play on two meanings of a word", e:"The pun works in English but not in Arabic." },
    { w:"irony", pos:"noun", d:"saying the opposite of what you mean", e:"The irony was lost on the younger students." },
    { w:"sarcasm", pos:"noun", d:"irony used to hurt or criticise", e:"His sarcasm made the room uncomfortable." },
    { w:"to make fun of", pos:"phrase", d:"to laugh at someone in an unkind way", e:"It is not humour when you make fun of a classmate." },
    { w:"cartoonist", pos:"noun", d:"a person who draws cartoons", e:"The cartoonist drew the minister as a snail." },
    { w:"to exaggerate", pos:"verb", d:"to describe something as bigger than it is", e:"Comedy often exaggerates a small habit." },
    { w:"sense of humour", pos:"phrase", d:"the ability to see and enjoy what is funny", e:"She has a dry sense of humour." },
    { w:"to take a joke", pos:"phrase", d:"to accept being laughed at", e:"He can take a joke about himself." },
    { w:"audience", pos:"noun", d:"the people watching or listening", e:"The audience laughed before the punchline." },
    { w:"self-deprecating", pos:"adjective", d:"making jokes about yourself", e:"His self-deprecating humour put everyone at ease." }
  ],
  grammar:{
    title:'Reported speech: statements', minutes:5,
    body:[
      "When you report a statement, the tense usually moves one step back: <i>\"I am tired,\" she said</i> becomes <i>She said she was tired.</i>",
      "Present simple goes to past simple, present perfect and past simple go to past perfect, will goes to would, can goes to could, must goes to had to.",
      "Time and place words move too: now becomes then, today becomes that day, tomorrow becomes the next day, here becomes there.",
      "<b>Say</b> does not take a person: <i>He said that it was late.</i> <b>Tell</b> needs one: <i>He told me that it was late.</i>",
      "If the reporting verb is in the present, nothing moves: <i>She says she is tired.</i>"
    ],
    examples:[
      { en:"He said he had never heard that joke before.", note:"past simple to past perfect" },
      { en:"She told us she would send the cartoon the next day.", note:"will to would, tomorrow to the next day" },
      { en:"The teacher says the exam is on Monday.", note:"reporting verb in the present: no change" }
    ],
    tip:"One step back for the tense, one step away for the time words."
  },
  functions:{
    title:'Responding to good and bad news', minutes:4,
    body:[
      "Good news: <i>That is wonderful news. / I am so pleased for you. / Congratulations! / You must be delighted.</i>",
      "Bad news: <i>I am sorry to hear that. / That is terrible. / How awful. / Is there anything I can do?</i>",
      "Soften bad news before you give it: <i>I am afraid I have some bad news.</i> Then give the fact, then offer help.",
      "Show you are listening before you answer: <i>Really? / You are joking. / That is a surprise.</i>",
      "In the exam, a function question often asks what the second speaker is doing, not what the words mean."
    ],
    examples:[
      { en:"You passed with a distinction? That is wonderful news.", note:"responding to good news" },
      { en:"I am sorry to hear about your grandfather.", note:"responding to bad news" },
      { en:"I am afraid I have some bad news about the trip.", note:"softening before the fact" }
    ],
    tip:"Never answer bad news with advice first. Acknowledge it, then ask if help is wanted."
  },
  writing:{
    prompt:"Your school is preparing a comedy evening. Write an email (about 160 words) to a classmate describing the event, explaining why you think humour matters at school, and asking them to take part.",
    tips:[
      "An email has a greeting, a clear purpose in the first line, and a closing.",
      "Describe the evening concretely: sketches, a stand-up slot, a cartoon wall.",
      "Give two reasons why humour helps at school.",
      "Ask your classmate something specific, not just to come.",
      "Use reported speech once: what the teacher said about the idea."
    ],
    useful:["I am writing to tell you about...","The teacher said that...","Would you be interested in...?","Let me know by Friday if you can."]
  },
  practice:[
    { u:"Unit 2 - Grammar", q:"She said she ___ the film the week before.", o:["sees","has seen","had seen","will see"], a:2, w:"Last week becomes the week before, and the tense moves back to past perfect." },
    { u:"Unit 2 - Grammar", q:"He ___ me that the show had been cancelled.", o:["said","told","spoke","talked"], a:1, w:"Tell takes a person: he told me that..." },
    { u:"Unit 2 - Grammar", q:"\"I will help you,\" she said. She said she ___ help me.", o:["will","would","can","had"], a:1, w:"Will becomes would in reported speech." },
    { u:"Unit 2 - Vocabulary", q:"A play on two meanings of a word is a ___.", o:["pun","plot","quotation","slogan"], a:0, w:"A pun plays on two meanings or two similar sounds." },
    { u:"Unit 2 - Functions", q:"Your friend says she failed the driving test. The best response is:", o:["You should have studied more.","I am sorry to hear that.","That is wonderful news.","It does not matter."], a:1, w:"Acknowledge the bad news before anything else." },
    { u:"Unit 2 - Reading", q:"According to the passage, recorded laughter in old shows worked because ___.", o:["it was cheap","laughter gives the audience permission to laugh","it replaced the jokes","it was louder than the actors"], a:1, w:"The text explains laughter as social permission." }
  ]
},
{
  id:'u3', n:3, semester:1, title:'Formal, informal and non-formal education',
  lead:'Three ways of learning, what each one gives you, and how to talk about your own path without apologising for it.',
  reading:{
    title:'Three doors into the same room', minutes:7,
    passage:[
      "Education is usually drawn as a ladder. In fact it is closer to a building with three doors. Formal education is the door with a timetable: a school, a programme, a certificate at the end. It is efficient because it is organised, and limited because it measures only what it can examine.",
      "Informal education is everything you learn without a plan: from a grandmother's cooking, from fixing a bicycle, from a year of listening to songs in another language. Nobody certifies it, which is why it disappears from a curriculum vitae even when it explains most of what a person can do.",
      "Non-formal education sits between the two. It is organised but not certified: a theatre workshop, a coding club, a literacy class in a mosque courtyard, a first-aid course run by a charity. It has a teacher and a programme, but no diploma, and it is often where a student discovers the subject that formal school failed to make interesting.",
      "Morocco has a long tradition of the third door. Literacy campaigns, village associations and youth centres have taught skills that the school system could not reach. The weakness is continuity: a workshop that runs for three months and then closes teaches enthusiasm and leaves a gap.",
      "The practical lesson for a student is not to choose one door. A certificate opens the first interview; a club gives the first real project; the informal hours give the confidence to speak in that interview. The three work best when they feed each other."
    ],
    questions:[
      { q:"How does the writer describe formal education?", o:["Organised but limited to what can be examined","Useless without a club","The only real education","A tradition of the third door"], a:0, w:"It is efficient because it is organised, and limited because it measures only what it can examine." },
      { q:"Why does informal learning disappear from a CV?", o:["It is not real learning","Nobody certifies it","It happens too young","Employers do not care"], a:1, w:"Nobody certifies it, so it does not appear even when it explains most of what a person can do." },
      { q:"What makes non-formal education different from formal education?", o:["It has no teacher","It is organised but not certified","It is always free","It takes longer"], a:1, w:"It has a teacher and a programme, but no diploma." },
      { q:"What weakness does the text find in Morocco's non-formal tradition?", o:["Too many diplomas","A lack of continuity when short projects end","Too much money","Too few students"], a:1, w:"A workshop that runs for three months and then closes leaves a gap." },
      { q:"What does the writer advise a student to do?", o:["Choose one door only","Use all three, because they feed each other","Avoid formal education","Collect only certificates"], a:1, w:"The last paragraph says not to choose one door; the three work best together." },
      { q:"The building with three doors is used in the text as ___.", o:["a real school in Rabat","an image for three kinds of education","a criticism of architects","a historical fact"], a:1, w:"It is a comparison, a metaphor for the three kinds of education." }
    ]
  },
  vocab:[
    { w:"curriculum", pos:"noun", d:"the subjects taught in a school or programme", e:"Coding is now part of the curriculum." },
    { w:"literacy", pos:"noun", d:"the ability to read and write", e:"Adult literacy classes run in the evening." },
    { w:"certificate", pos:"noun", d:"an official paper showing you finished something", e:"The certificate arrived three months later." },
    { w:"vocational training", pos:"phrase", d:"training for a practical job", e:"He chose vocational training in electricity." },
    { w:"dropout", pos:"noun", d:"a student who leaves school before finishing", e:"The association works with school dropouts." },
    { w:"to enrol", pos:"verb", d:"to register for a course", e:"She enrolled in a evening class." },
    { w:"compulsory", pos:"adjective", d:"required by law or rules", e:"School is compulsory until a certain age." },
    { w:"syllabus", pos:"noun", d:"the list of topics in a course", e:"The syllabus includes ten units." },
    { w:"to attend", pos:"verb", d:"to be present at a class or event", e:"He attends the club every Wednesday." },
    { w:"assessment", pos:"noun", d:"the way work or progress is measured", e:"Continuous assessment counts for part of the mark." },
    { w:"self-taught", pos:"adjective", d:"having learned without a teacher", e:"She is a self-taught programmer." },
    { w:"to catch up", pos:"phrasal verb", d:"to reach the level you missed", e:"He missed a month and had to catch up." }
  ],
  grammar:{
    title:'Modals of obligation, prohibition and advice', minutes:5,
    body:[
      "<b>Must</b> and <b>have to</b> both express obligation. <i>Must</i> is often the speaker's own feeling; <i>have to</i> is often an outside rule: <i>You must rest</i> (my opinion) / <i>You have to wear a badge</i> (school rule).",
      "<b>Must not</b> is prohibition. <b>Do not have to</b> means it is not necessary. The difference is total: <i>You must not smoke here</i> (forbidden) / <i>You do not have to come</i> (your choice).",
      "<b>Should</b> and <b>ought to</b> give advice. <b>Had better</b> is stronger advice, close to a warning: <i>You had better revise tonight.</i>",
      "<b>Can</b> and <b>be allowed to</b> express permission: <i>You can use a dictionary. / Students are not allowed to leave early.</i>",
      "For the past, use <b>had to</b> and <b>was allowed to</b>. <i>Must</i> has no past form of its own."
    ],
    examples:[
      { en:"Students must not use their phones during the test.", note:"prohibition" },
      { en:"You do not have to buy the book; it is online.", note:"no obligation" },
      { en:"You should see a doctor about that cough.", note:"advice" }
    ],
    tip:"Must not = forbidden. Do not have to = not necessary. Getting these two confused changes the meaning completely."
  },
  functions:{
    title:'Asking for and giving advice', minutes:4,
    body:[
      "Ask: <i>What should I do about...? Do you think I ought to...? If you were me, what would you do?</i>",
      "Give: <i>You should... / You had better... / Have you thought about...? / Why don't you...? / It might be a good idea to...</i>",
      "Refuse advice politely: <i>That is a good idea, but I have already tried it.</i>",
      "Advice is softer when it is a question: <i>Have you thought about the vocational course?</i> is easier to hear than <i>You must take the vocational course.</i>",
      "In the exam, the function question usually asks you to match a sentence to its purpose, not to translate it."
    ],
    examples:[
      { en:"If I were you, I would ask about the evening classes.", note:"second conditional as advice" },
      { en:"You had better check the deadline today.", note:"strong advice, almost a warning" },
      { en:"Why don't you talk to the careers teacher?", note:"soft suggestion" }
    ],
    tip:"Advice with a reason is accepted twice as often as advice alone."
  },
  writing:{
    prompt:"Your school magazine is preparing a guide for students who are thinking of leaving school early. Write the guide (about 180 words): explain the three kinds of education, give the arguments for finishing school, and suggest one non-formal route for a student who wants to learn a practical skill.",
    tips:[
      "Use a heading and two short paragraphs plus a list.",
      "Name the three kinds of education with one example each.",
      "Use must, have to and should accurately.",
      "Give one route with a concrete detail: where, how long, what you get.",
      "Close with one sentence of advice, not a slogan."
    ],
    useful:["It is worth remembering that...","One option is to...","You do not have to choose immediately.","In my view, the safest route is..."]
  },
  practice:[
    { u:"Unit 3 - Grammar", q:"You ___ bring a pen; the school gives you one.", o:["mustn't","don't have to","shouldn't","can't"], a:1, w:"It is not necessary, so do not have to. Must not would mean it is forbidden." },
    { u:"Unit 3 - Grammar", q:"Visitors ___ smoke inside the building.", o:["don't have to","must not","should not to","needn't"], a:1, w:"Smoking inside is forbidden: must not." },
    { u:"Unit 3 - Grammar", q:"I ___ walk to school yesterday because the bus was on strike.", o:["must","had to","have to","should"], a:1, w:"Must has no past form; use had to." },
    { u:"Unit 3 - Vocabulary", q:"A student who leaves school before finishing is a ___.", o:["tutor","dropout","graduate","trainer"], a:1, w:"A dropout leaves before completing the course." },
    { u:"Unit 3 - Functions", q:"\"Have you thought about the evening classes?\" This is ___.", o:["a complaint","a soft suggestion","a prohibition","an apology"], a:1, w:"A question form makes the suggestion softer." },
    { u:"Unit 3 - Reading", q:"Non-formal education is described as ___.", o:["unorganised and uncertified","organised but not certified","certified but not organised","the same as informal education"], a:1, w:"It has a teacher and a programme but no diploma." }
  ]
},
{
  id:'u4', n:4, semester:1, title:'Sustainable development',
  lead:'Meeting the needs of today without taking the ground from tomorrow. The vocabulary of cause, effect and responsibility.',
  reading:{
    title:'The cost that is not on the price tag', minutes:8,
    passage:[
      "A bottle of water in a shop costs a few dirhams. The price does not include the oil used to make the plastic, the fuel used to carry the bottle, or the cost of collecting it after it is thrown away. Economists call these hidden costs externalities: they are real, they are paid, but not by the person who bought the bottle.",
      "Sustainable development begins with a simple question: who pays? A development that uses up water, soil or fuel faster than nature replaces it sends the bill to people who are not in the shop, often in another country, and always later in time.",
      "Morocco is a useful place to see the problem clearly. Water is scarce and rainfall is irregular, so every decision about irrigation matters. Solar and wind projects have grown quickly, which reduces the import bill for fuel and creates technical jobs that did not exist twenty years ago. At the same time, cities produce more waste than their collection systems can absorb, and a river that carries it becomes a public health question.",
      "The three pillars usually named are economic, social and environmental. The difficulty is that they can disagree. Closing a polluting factory is good for the environment and bad for the two hundred families who work there. A serious plan does not pretend the disagreement away; it names the trade-off and finds a transition, with training, with new activity, with time.",
      "For a student the useful habits are modest. Repair before you replace. Carry a bottle instead of buying one. Notice when a number in an advertisement hides who pays. None of this is a solution on its own, and all of it changes what a generation considers normal."
    ],
    questions:[
      { q:"What is an externality, as described in the text?", o:["A tax on imports","A real cost that the buyer does not pay","A price rise in winter","A government subsidy"], a:1, w:"Hidden costs that are real, paid, but not by the buyer." },
      { q:"What question does sustainable development begin with?", o:["How fast can we grow?","Who pays?","Who is the minister?","How much water is there?"], a:1, w:"The second paragraph: sustainable development begins with the question who pays." },
      { q:"Why is water a central issue in Morocco, according to the text?", o:["Water is exported","It is scarce and rainfall is irregular","Nobody uses it for farming","It is cheaper than fuel"], a:1, w:"Water is scarce and rainfall is irregular, so irrigation decisions matter." },
      { q:"What does the text say about the three pillars?", o:["They always agree","They can disagree, and a serious plan names the trade-off","They are only economic","They are a foreign idea"], a:1, w:"The fourth paragraph says the pillars can disagree and the trade-off must be named." },
      { q:"Which example of a trade-off does the writer give?", o:["Building more schools","Closing a polluting factory that employs two hundred families","Buying a new bus","Raising the price of water"], a:1, w:"That example appears in the fourth paragraph." },
      { q:"What is the writer's attitude to small personal habits?", o:["They are pointless","They are a complete solution","They are modest but they change what a generation considers normal","They are more important than laws"], a:2, w:"The last paragraph calls them modest and says they change what a generation considers normal." }
    ]
  },
  vocab:[
    { w:"sustainable", pos:"adjective", d:"able to continue without using up resources", e:"Sustainable farming keeps the soil alive." },
    { w:"renewable energy", pos:"phrase", d:"energy from sources that do not run out", e:"Wind and sun are renewable energy." },
    { w:"to pollute", pos:"verb", d:"to make water, air or land dirty", e:"The factory polluted the river for years." },
    { w:"waste", pos:"noun", d:"material that is thrown away", e:"The city produces more waste each year." },
    { w:"scarce", pos:"adjective", d:"not available in large amounts", e:"Water is scarce in the south." },
    { w:"to recycle", pos:"verb", d:"to treat waste so it can be used again", e:"They recycle paper at the school." },
    { w:"footprint", pos:"noun", d:"the effect an activity has on the environment", e:"A short flight has a large carbon footprint." },
    { w:"trade-off", pos:"noun", d:"a balance between two things you cannot both have fully", e:"There is a trade-off between cost and quality." },
    { w:"irrigation", pos:"noun", d:"bringing water to land for farming", e:"Drip irrigation saves a lot of water." },
    { w:"biodiversity", pos:"noun", d:"the variety of plants and animals in a place", e:"The wetland is important for biodiversity." },
    { w:"to preserve", pos:"verb", d:"to keep something safe from damage", e:"We must preserve the old medina." },
    { w:"awareness", pos:"noun", d:"knowledge that something exists or matters", e:"The campaign raised awareness about plastic." }
  ],
  grammar:{
    title:'The passive voice and passive with modals', minutes:5,
    body:[
      "Use the passive when the action matters more than the doer, or when the doer is unknown: <i>The results were published in June.</i>",
      "Form: <b>be</b> in the right tense plus the past participle: is written, was written, has been written, will be written.",
      "With modals, the pattern is <b>modal + be + past participle</b>: <i>Waste must be collected daily. / The plan could be improved. / Water should not be wasted.</i>",
      "Add <b>by + agent</b> only when it is useful: <i>The report was written by a team from Agadir.</i>",
      "The passive is common in reports, rules and scientific writing because it keeps the attention on the fact."
    ],
    examples:[
      { en:"Plastic bags are banned in many shops.", note:"present simple passive" },
      { en:"The wetland has been protected since 1996.", note:"present perfect passive" },
      { en:"Waste must be sorted before collection.", note:"modal passive: must + be + participle" }
    ],
    tip:"If the sentence already has an object, it can usually go passive. Ask what the reader needs to see first."
  },
  functions:{
    title:'Expressing regret, wish and if only', minutes:4,
    body:[
      "Regret about the past: <i>I wish I had taken the other course. / If only we had started earlier.</i> Both take <b>had + past participle</b>.",
      "Wish about the present: <i>I wish I had more time. / If only the river were clean.</i> Both take the past simple, and <b>were</b> with all persons.",
      "Wish about a habit that annoys you: <i>I wish people would stop throwing rubbish in the street.</i>",
      "Say sorry for a regret in a formal way: <i>I regret not applying earlier. / I should have checked the deadline.</i>",
      "<b>Should have + participle</b> is the most common way to express regret about your own action."
    ],
    examples:[
      { en:"If only the town had kept the old trees.", note:"regret about the past" },
      { en:"I wish I had known about the water problem sooner.", note:"past perfect after wish" },
      { en:"I should have brought a reusable bottle.", note:"regret about my own action" }
    ],
    tip:"Wish plus past perfect looks back. Wish plus past simple looks at now. Never use will after wish."
  },
  writing:{
    prompt:"Your town council has asked students for ideas. Write a short report (about 180 words) on one environmental problem in your area: describe it, explain its causes and effects, and propose two practical measures.",
    tips:[
      "A report has a title, an introduction, a body with two short sections, and a recommendation.",
      "Use the passive for facts: waste is collected, water is wasted.",
      "Separate causes from effects with clear linking words: because of, as a result, which leads to.",
      "Make the two measures concrete: who does what, by when.",
      "Do not invent statistics. Describe what you have seen."
    ],
    useful:["The purpose of this report is to...","One cause of the problem is...","As a result,...","I would recommend that..."]
  },
  practice:[
    { u:"Unit 4 - Grammar", q:"The bottles ___ before they are transported.", o:["must wash","must be washed","must to be washed","must been washed"], a:1, w:"Modal passive: modal + be + past participle." },
    { u:"Unit 4 - Grammar", q:"The old medina ___ by thousands of tourists every year.", o:["visits","is visited","has visiting","was visiting"], a:1, w:"The action matters, not the doer: present simple passive." },
    { u:"Unit 4 - Functions", q:"I wish I ___ the tap when I left the house.", o:["turned off","had turned off","turn off","would turn off"], a:1, w:"Regret about the past takes the past perfect." },
    { u:"Unit 4 - Functions", q:"If only water ___ cheaper to treat.", o:["is","was","will be","had been"], a:1, w:"A wish about the present takes the past simple." },
    { u:"Unit 4 - Vocabulary", q:"A balance between two things you cannot fully have at once is a ___.", o:["trade-off","target","treaty","trademark"], a:0, w:"A trade-off accepts a cost on one side to gain on the other." },
    { u:"Unit 4 - Vocabulary", q:"Water that is not plentiful is ___.", o:["scarce","sustainable","renewable","compulsory"], a:0, w:"Scarce means not available in large amounts." }
  ]
},
{
  id:'u5', n:5, semester:1, title:'Women and power',
  lead:'Access to decision, not only to work. The language of gender, representation and change.',
  reading:{
    title:'Beyond the statistics', minutes:8,
    passage:[
      "Power is not only the right to sign a document. It is also the ability to be in the room where the document is discussed. A country can have many women in work and still have very few in the rooms where budgets, laws and priorities are decided. The two numbers measure different things.",
      "Morocco shows both movements at once. Universities produce more women graduates than men in several fields, and women are visible in medicine, teaching, engineering and the civil service. At the same time, the share of women in the national parliament and in local councils remains low compared with the size of the population they represent. Progress in education has not translated into the same progress in decision.",
      "Two obstacles are usually named. The first is time. A woman who carries most of the household work has fewer hours for meetings, travel and the informal networking that turns a career into a position of influence. The second is expectation. Families, employers and voters can accept a woman as a professional while still finding it strange that she leads.",
      "Legal reform has moved faster than habit. Family law, the constitution and several sector rules now state equality more clearly than they did a generation ago, and quotas have opened council seats that were closed in practice. A quota is not equality, but it can change what people consider normal, and that is often the step before equality.",
      "The most useful question for a student is not whether the situation is fair, which is easy to answer, but where the next opening is. Student unions, local associations and school committees are the rooms where the habit of speaking in public is built, and they are open now."
    ],
    questions:[
      { q:"What distinction does the first paragraph make?", o:["Between work and education","Between being in work and being where decisions are made","Between law and habit","Between men and women graduates"], a:1, w:"Power includes being in the room where decisions happen." },
      { q:"What does the text say about women graduates in Morocco?", o:["There are fewer than men everywhere","They are more numerous than men in several fields","They do not work","They all leave the country"], a:1, w:"Universities produce more women graduates than men in several fields." },
      { q:"Which two obstacles does the text name?", o:["Money and transport","Time and expectation","Language and age","Health and housing"], a:1, w:"Household work reduces available hours, and expectation still finds a woman leader strange." },
      { q:"What does the text say about quotas?", o:["They are equality itself","They are not equality but they change what people consider normal","They should be removed","They are illegal"], a:1, w:"A quota is not equality, but it can change what people consider normal." },
      { q:"What does the writer say has moved faster than habit?", o:["Education","Legal reform","Transport","Salaries"], a:1, w:"Legal reform has moved faster than habit." },
      { q:"What does the writer recommend to a student?", o:["Waiting for the law to change","Looking for the next opening, such as unions and associations","Leaving the country","Avoiding politics"], a:1, w:"The last paragraph points to student unions, associations and committees as open rooms." }
    ]
  },
  vocab:[
    { w:"equality", pos:"noun", d:"the state of having the same rights", e:"The law states equality between citizens." },
    { w:"gender", pos:"noun", d:"the social roles attached to being male or female", e:"The report studies gender and pay." },
    { w:"representation", pos:"noun", d:"having people who speak for a group", e:"Women's representation in councils is still low." },
    { w:"empowerment", pos:"noun", d:"the process of gaining power and confidence", e:"Training is a form of empowerment." },
    { w:"quota", pos:"noun", d:"a fixed share that must be given to a group", e:"The quota opened seats on the council." },
    { w:"stereotype", pos:"noun", d:"a fixed idea about a whole group", e:"The advertisement repeated an old stereotype." },
    { w:"discrimination", pos:"noun", d:"unfair treatment because of who someone is", e:"She complained about discrimination in promotion." },
    { w:"household chores", pos:"phrase", d:"the everyday work of keeping a home", e:"Household chores are still shared unequally." },
    { w:"to lead", pos:"verb", d:"to be in charge of a group", e:"She leads a team of twelve engineers." },
    { w:"decision-making", pos:"noun", d:"the process of choosing what will be done", e:"Women are under-represented in decision-making." },
    { w:"to promote", pos:"verb", d:"to move someone to a higher position", e:"He was promoted after two years." },
    { w:"awareness campaign", pos:"phrase", d:"a public effort to inform people", e:"The awareness campaign reached every school." }
  ],
  grammar:{
    title:'Conditional type 3, wish and if only', minutes:5,
    body:[
      "The third conditional describes an impossible past: <i>If I had started earlier, I would have finished.</i> Form: <b>if + had + participle, would have + participle</b>.",
      "The negative form is common: <i>If she had not missed the train, she would not have met him.</i>",
      "Do not put <b>would</b> in the if-clause. <i>If I would have known</i> is a common error; write <i>If I had known</i>.",
      "<b>Wish</b> and <b>if only</b> use the same forms: past perfect for regret about the past, past simple for an unreal present.",
      "Count the pasts to choose: none means first conditional, one means second, two means third."
    ],
    examples:[
      { en:"If the council had acted sooner, the river would have recovered.", note:"third conditional: nothing can change now" },
      { en:"If I had known the deadline, I would have applied.", note:"regret about the past" },
      { en:"If only more women had been in the room.", note:"if only plus past perfect" }
    ],
    tip:"Third conditional: the past is closed. Second conditional: the present is imagined. Choose by asking what still can change."
  },
  functions:{
    title:'Complaining and apologising', minutes:4,
    body:[
      "Complain politely: <i>I am afraid I have a problem with... / I am not happy about... / I would like to complain about...</i>",
      "State the fact, then the effect, then what you want: <i>The room was not cleaned, so I could not sleep, and I would like another one.</i>",
      "Apologise: <i>I am very sorry about that. / I do apologise for the delay. / Please accept my apologies.</i>",
      "Accept an apology: <i>That is all right. / No harm done. / Thank you for telling me.</i>",
      "Add a repair when you apologise: <i>I am sorry, I will send it today.</i> An apology without a repair sounds empty."
    ],
    examples:[
      { en:"I am afraid the order arrived two weeks late.", note:"polite complaint, fact first" },
      { en:"I do apologise for the mistake, I will correct it now.", note:"apology plus repair" },
      { en:"I would like to complain about the noise from the workshop.", note:"formal complaint opener" }
    ],
    tip:"A complaint with three parts, fact, effect, request, is almost always answered seriously."
  },
  writing:{
    prompt:"Your school magazine is preparing a file on women and power in Morocco. Write an article (about 180 words) arguing that decision-making matters as much as access to education. Give two reasons and one example.",
    tips:[
      "State your position in the first two sentences.",
      "Give two reasons, each followed by a short example.",
      "Use the third conditional once to show a missed possibility.",
      "Use linking words: however, as a result, in the same way.",
      "Close with one concrete recommendation for students."
    ],
    useful:["It is often said that...","However, the picture changes when...","Had the law not changed,...","What would make a real difference is..."]
  },
  practice:[
    { u:"Unit 5 - Grammar", q:"If she ___ the meeting, she would have heard the decision.", o:["attended","had attended","would attend","attends"], a:1, w:"Third conditional: if + had + past participle." },
    { u:"Unit 5 - Grammar", q:"I wish I ___ more confident at the interview.", o:["was","were","had been","would be"], a:1, w:"A wish about the present takes the past simple, and were with all persons." },
    { u:"Unit 5 - Grammar", q:"If they had trained her, she ___ the team.", o:["would lead","would have led","led","will lead"], a:1, w:"The result of a third conditional takes would have + participle." },
    { u:"Unit 5 - Vocabulary", q:"A fixed idea about a whole group of people is a ___.", o:["quota","stereotype","statistic","syllabus"], a:1, w:"A stereotype is a fixed, generalised idea." },
    { u:"Unit 5 - Functions", q:"Which sentence is a polite complaint?", o:["This service is a disaster.","I am afraid the room was not cleaned.","You never do anything right.","I want my money now."], a:1, w:"I am afraid plus the fact is the polite pattern." },
    { u:"Unit 5 - Reading", q:"The passage argues that quotas ___.", o:["create equality by themselves","can change what people consider normal","are the main cause of inequality","have no effect at all"], a:1, w:"A quota is not equality, but it changes what is considered normal." }
  ]
},
{
  id:'u6', n:6, semester:2, title:'Cultural values',
  lead:'What a culture hands down, how identity is built, and why a stereotype is a lazy sentence.',
  reading:{
    title:'The suitcase and the mirror', minutes:8,
    passage:[
      "Culture is often described as a suitcase you carry: language, food, music, manners, the way you greet an older person. The image is useful and incomplete. A suitcase is closed and finished; a culture is a conversation that continues, and everyone in it changes what is inside.",
      "Values are the part of culture that decides what counts as good behaviour. In one family, looking an adult in the eye shows honesty; in another, it shows disrespect. Neither family is wrong. The rule belongs to a system, and a visitor who ignores the system will be misunderstood even when the words are correct.",
      "Identity is built at the meeting point of several systems. A student from Casablanca may speak Arabic at home, French at university, English online and Amazigh with grandparents, and switch between them without noticing. Each language carries a way of being polite, a way of joking, a way of disagreeing. That is not confusion; it is range.",
      "Stereotypes appear when a system is described from outside with one sentence. The tourist brochure needs a short sentence, and the short sentence is always false in detail. The remedy is not to defend the group with another slogan, but to replace the sentence with a specific case: a name, a place, a habit that does not fit the picture.",
      "Cultural exchange works when both sides can be specific. A partnership between two schools fails if each one performs its own folklore for the other. It succeeds when students work on the same problem, say water in a dry town, and discover that their assumptions, not only their solutions, were different."
    ],
    questions:[
      { q:"Why does the writer call the suitcase image incomplete?", o:["Because suitcases are heavy","Because a culture keeps changing and everyone in it changes it","Because people travel less now","Because culture has no content"], a:1, w:"A suitcase is closed and finished; a culture is a conversation that continues." },
      { q:"What example shows that the same behaviour can mean different things?", o:["Greeting with a handshake","Looking an adult in the eye","Speaking English online","Eating with the family"], a:1, w:"Honesty in one family, disrespect in another." },
      { q:"What does the writer say about a student who uses four languages?", o:["It creates confusion","It gives range, because each language carries its own way of being polite or joking","It is a waste of time","It is impossible in Morocco"], a:1, w:"The text says it is not confusion; it is range." },
      { q:"How does the text suggest fighting a stereotype?", o:["With a better slogan","By replacing the sentence with a specific case","By ignoring it","By repeating the truth"], a:1, w:"Replace the sentence with a specific case: a name, a place, a habit." },
      { q:"When does a school partnership succeed, according to the passage?", o:["When each school performs its folklore","When students work on the same problem and compare assumptions","When they only exchange photographs","When one side adopts the other culture"], a:1, w:"The last paragraph: working on the same problem reveals different assumptions." },
      { q:"Which sentence best sums up the writer's view of cultural values?", o:["They are fixed and must be defended","They are rules inside a system, and meaning depends on the system","They are the same everywhere","They belong only to older people"], a:1, w:"The second paragraph: the rule belongs to a system." }
    ]
  },
  vocab:[
    { w:"heritage", pos:"noun", d:"traditions and buildings passed down", e:"The medina is part of the national heritage." },
    { w:"custom", pos:"noun", d:"a usual way of behaving in a group", e:"Offering tea to a guest is a custom here." },
    { w:"values", pos:"noun", d:"beliefs about what is good and important", e:"Honesty is one of the family's values." },
    { w:"identity", pos:"noun", d:"who a person or group is", e:"Language is a strong part of identity." },
    { w:"stereotype", pos:"noun", d:"a fixed and simplified idea about a group", e:"The film repeated a stereotype about villages." },
    { w:"prejudice", pos:"noun", d:"an opinion formed without knowledge", e:"Prejudice closes doors before anyone speaks." },
    { w:"tolerance", pos:"noun", d:"acceptance of differences", e:"Tolerance is taught by living together." },
    { w:"to belong", pos:"verb", d:"to feel part of a group", e:"She belongs to a theatre group in Fes." },
    { w:"to preserve", pos:"verb", d:"to keep something from being lost", e:"They preserve the songs of the region." },
    { w:"cultural exchange", pos:"phrase", d:"sharing culture between groups", e:"The trip was a real cultural exchange." },
    { w:"tradition", pos:"noun", d:"a practice passed down over years", e:"The tradition goes back several centuries." },
    { w:"misunderstanding", pos:"noun", d:"a failure to understand each other", e:"The silence caused a misunderstanding." }
  ],
  grammar:{
    title:'Relative clauses: restrictive and non-restrictive', minutes:5,
    body:[
      "A restrictive relative clause identifies which person or thing you mean, and it is not separated by commas: <i>The teacher who taught us last year has left.</i>",
      "A non-restrictive clause adds information about something already identified, and it takes commas: <i>My teacher, who taught us last year, has left.</i>",
      "Use <b>who</b> for people, <b>which</b> for things, <b>where</b> for places, <b>whose</b> for possession: <i>the writer whose book we read</i>.",
      "In a restrictive clause, <b>that</b> can replace who or which: <i>the custom that interests me</i>. In a non-restrictive clause, <b>that</b> is not possible.",
      "In an object clause the relative pronoun can be left out: <i>the book (which) I bought</i>. It cannot be left out in a subject clause: <i>the book which won the prize</i>."
    ],
    examples:[
      { en:"The festival that takes place in May attracts many visitors.", note:"restrictive: which festival" },
      { en:"The festival, which takes place in May, attracts many visitors.", note:"non-restrictive: extra information" },
      { en:"She is the student whose project won the prize.", note:"whose for possession" }
    ],
    tip:"Commas change the meaning. Without them the clause identifies; with them it only adds."
  },
  functions:{
    title:'Expressing opinion, agreeing and disagreeing', minutes:4,
    body:[
      "Give an opinion: <i>In my view... / I am convinced that... / It seems to me that... / As far as I am concerned...</i>",
      "Agree: <i>I could not agree more. / That is exactly how I see it. / You have a point there.</i>",
      "Disagree politely: <i>I see your point, but... / I am not sure I agree. / That may be true, although...</i>",
      "A writing task scores higher when the opinion is followed by a reason and an example.",
      "Avoid <i>I think</i> in every sentence. Vary the openers so the reader sees a structure."
    ],
    examples:[
      { en:"In my view, a language is part of a person's identity.", note:"opinion plus claim" },
      { en:"I see your point, but the cost is still high.", note:"polite disagreement" },
      { en:"That may be true, although the evidence is thin.", note:"concession" }
    ],
    tip:"Opinion, reason, example. Three sentences, full marks for content."
  },
  writing:{
    prompt:"A student from another country is coming to your school for a month. Write a letter (about 180 words) to welcome them, describe two customs they should know about, and ask one question about their own culture.",
    tips:[
      "A letter has a greeting, a warm opening, a body and a closing.",
      "Describe two customs concretely, and explain the reason behind each.",
      "Use one restrictive and one non-restrictive relative clause.",
      "Ask a real question that invites an answer.",
      "Keep the register friendly but correct."
    ],
    useful:["I am writing to welcome you to...","Something that may surprise you is...","The reason we... is that...","I would love to know whether..."]
  },
  practice:[
    { u:"Unit 6 - Grammar", q:"The writer ___ book we studied lives in Tangier.", o:["who","which","whose","where"], a:2, w:"Possession takes whose." },
    { u:"Unit 6 - Grammar", q:"My uncle, ___ works in Agadir, is visiting us.", o:["that","who","which","whose"], a:1, w:"A non-restrictive clause about a person takes who; that is not possible with commas." },
    { u:"Unit 6 - Grammar", q:"This is the village ___ my grandmother was born.", o:["which","that","where","who"], a:2, w:"A place takes where." },
    { u:"Unit 6 - Vocabulary", q:"An opinion formed without knowledge is ___.", o:["prejudice","heritage","tolerance","tradition"], a:0, w:"Prejudice judges before knowing." },
    { u:"Unit 6 - Functions", q:"Which phrase disagrees politely?", o:["You are wrong.","That may be true, although...","No way.","Nonsense."], a:1, w:"Concession plus doubt is polite disagreement." },
    { u:"Unit 6 - Reading", q:"The passage says a stereotype appears when ___.", o:["a culture is described from outside in one sentence","two cultures meet","a language is lost","older people tell stories"], a:0, w:"The brochure needs a short sentence, and the short sentence is false in detail." }
  ]
},
{
  id:'u7', n:7, semester:2, title:'Citizenship',
  lead:'Rights come with duties, and both are practised locally before they mean anything nationally.',
  reading:{
    title:'The smallest room', minutes:7,
    passage:[
      "Citizenship is usually taught as a list: rights on one side, duties on the other. The list is accurate and it hides the interesting part, which is that rights are only real when someone exercises them, and duties are only real when someone chooses them without being watched.",
      "A right to clean water means little if nobody reports the pipe that has been leaking for a month. A duty to keep the street clean means little if it depends on a fine. Between the law and the habit there is a space where citizens act or do not act, and most of daily life happens in that space.",
      "Volunteering is the clearest example. A student who spends two hours a week helping younger children with reading produces a small, measurable good, and learns something no civics lesson can teach: that a public problem is made of ordinary tasks. The same student will later vote, complain, join an association or run for a council seat with a completely different idea of what those words mean.",
      "There is a risk in the word itself. Citizenship can be used to ask people for unpaid work that a public service should provide. A volunteer is not a substitute for a nurse, a teacher or a cleaner, and an association that replaces a service permanently is a sign that something has been cut, not that the community is generous.",
      "The useful test is small and practical: can a student name one right she uses every day, and one duty she performs without being asked? If both answers come easily, the lesson has landed."
    ],
    questions:[
      { q:"What does the writer say the list of rights and duties hides?", o:["That laws are useless","That rights are real only when exercised and duties only when chosen","That duties are more important","That citizenship is easy"], a:1, w:"The first paragraph says the list hides the space where citizens act or do not act." },
      { q:"Which example shows a right that needs action?", o:["A right to travel","A right to clean water that needs a leaking pipe reported","A right to a name","A right to school"], a:1, w:"The text gives the leaking pipe as the example." },
      { q:"What does the student learn from volunteering, according to the passage?", o:["That public problems are made of ordinary tasks","That school is unnecessary","That the government does nothing","That money solves everything"], a:0, w:"The third paragraph names that lesson explicitly." },
      { q:"What risk does the writer see in the word citizenship?", o:["It is too political","It can be used to replace paid public services with unpaid work","It is a foreign idea","It is only for adults"], a:1, w:"A volunteer is not a substitute for a nurse or a teacher." },
      { q:"What is the writer's practical test?", o:["Passing a civics exam","Naming one right you use daily and one duty you perform without being asked","Joining a political party","Reading the constitution"], a:1, w:"The last paragraph gives exactly that test." },
      { q:"The title refers to ___.", o:["a classroom","the local, everyday scale where citizenship is practised","the national parliament","a small town in the north"], a:1, w:"The smallest room is the everyday space where citizenship happens." }
    ]
  },
  vocab:[
    { w:"citizen", pos:"noun", d:"a member of a country with rights and duties", e:"Every citizen can vote at eighteen." },
    { w:"duty", pos:"noun", d:"something you must do", e:"Paying tax is a duty, not a choice." },
    { w:"right", pos:"noun", d:"something you are allowed to have or do", e:"Education is a right." },
    { w:"to volunteer", pos:"verb", d:"to work without payment by choice", e:"They volunteer at the local association." },
    { w:"association", pos:"noun", d:"an organised group with a purpose", e:"The association runs literacy classes." },
    { w:"to report", pos:"verb", d:"to tell an authority about a problem", e:"He reported the broken street light." },
    { w:"civic", pos:"adjective", d:"connected with the duties of a citizen", e:"Civic education should be practical." },
    { w:"solidarity", pos:"noun", d:"support between people", e:"Solidarity during the earthquake was immediate." },
    { w:"to participate", pos:"verb", d:"to take part in something", e:"Students participate in the clean-up day." },
    { w:"public service", pos:"phrase", d:"a service provided by the state", e:"Health is a public service." },
    { w:"accountability", pos:"noun", d:"the duty to explain and accept responsibility", e:"Accountability requires clear budgets." },
    { w:"to campaign", pos:"verb", d:"to work in an organised way for a change", e:"They campaigned for a safe crossing." }
  ],
  grammar:{
    title:'Gerund and infinitive', minutes:5,
    body:[
      "Some verbs take the -ing form: <i>enjoy, avoid, suggest, mind, keep, finish, practise</i>. <i>She suggested meeting on Saturday.</i>",
      "Some verbs take the infinitive: <i>decide, hope, promise, plan, refuse, manage, offer</i>. <i>They decided to clean the street.</i>",
      "Some verbs take both with a change of meaning. <i>Stop smoking</i> means give it up; <i>stop to smoke</i> means pause in order to smoke. <i>Remember to lock</i> is a future task; <i>remember locking</i> is a memory.",
      "After a preposition, always -ing: <i>interested in helping, good at organising, instead of waiting</i>.",
      "The -ing form can be the subject of a sentence: <i>Volunteering teaches patience.</i>"
    ],
    examples:[
      { en:"He refused to sign the petition.", note:"refuse takes the infinitive" },
      { en:"They kept cleaning the beach until dark.", note:"keep takes the -ing form" },
      { en:"I am used to getting up early.", note:"after a preposition: -ing" }
    ],
    tip:"Learn the verb with its pattern. A list of ten verbs with patterns is worth more than a rule you cannot apply."
  },
  functions:{
    title:'Expressing certainty and uncertainty', minutes:4,
    body:[
      "Certain: <i>I am sure that... / There is no doubt that... / It is certain that... / Without question...</i>",
      "Almost certain: <i>It is very likely that... / I am fairly confident that...</i>",
      "Uncertain: <i>I am not sure whether... / It may well be that... / It is possible that... / I doubt that...</i>",
      "Hedging softens a claim and is normal in academic writing: <i>The evidence suggests that... / It would appear that...</i>",
      "Do not use <b>must</b> for certainty about the future. Use <i>will certainly</i> or <i>is certain to</i>."
    ],
    examples:[
      { en:"I am certain that the meeting starts at nine.", note:"full certainty" },
      { en:"It is possible that the decision will be delayed.", note:"uncertainty" },
      { en:"The results suggest that volunteering helps.", note:"hedged claim in writing" }
    ],
    tip:"Match the strength of the phrase to the strength of your evidence. That is what examiners reward."
  },
  writing:{
    prompt:"Your school wants to start a weekly volunteering hour. Write a short article (about 180 words) for the school magazine giving your opinion: two reasons in favour, one difficulty, and a practical proposal.",
    tips:[
      "Open with a concrete image of the school, not with a definition.",
      "Give two reasons, each with a short example.",
      "Name one real difficulty honestly: time, transport, organisation.",
      "Propose something practical: who, when, how long.",
      "Use a gerund as the subject of at least one sentence."
    ],
    useful:["Helping others is not...","One difficulty is that...","A practical solution would be...","In my view, the hour is worth more than..."]
  },
  practice:[
    { u:"Unit 7 - Grammar", q:"She suggested ___ the meeting after lunch.", o:["to hold","holding","hold","held"], a:1, w:"Suggest takes the -ing form." },
    { u:"Unit 7 - Grammar", q:"They decided ___ the broken bench themselves.", o:["repairing","to repair","repair","repaired"], a:1, w:"Decide takes the infinitive." },
    { u:"Unit 7 - Grammar", q:"He is good at ___ younger students.", o:["help","to help","helping","helped"], a:2, w:"After a preposition, use the -ing form." },
    { u:"Unit 7 - Vocabulary", q:"The duty to explain and accept responsibility is ___.", o:["accountability","solidarity","tolerance","heritage"], a:0, w:"Accountability is the duty to answer for decisions." },
    { u:"Unit 7 - Functions", q:"Which sentence expresses uncertainty?", o:["There is no doubt that he will come.","I am not sure whether he will come.","He will certainly come.","It is certain that he will come."], a:1, w:"I am not sure whether expresses uncertainty." },
    { u:"Unit 7 - Reading", q:"The writer warns that citizenship can be misused to ___.", o:["replace paid public services with unpaid work","raise taxes","close associations","limit voting"], a:0, w:"A volunteer is not a substitute for a nurse, a teacher or a cleaner." }
  ]
},
{
  id:'u8', n:8, semester:2, title:'International organizations',
  lead:'Who pays, who decides, who delivers. How to read the work of the UN, its agencies and the NGOs around them.',
  reading:{
    title:'Three letters and a budget', minutes:8,
    passage:[
      "International organisations are easier to understand once you separate three questions: who pays, who decides, and who delivers. The United Nations is a member-state organisation: its budget comes from governments, and its decisions are taken by governments, with the Security Council holding the strongest votes. Its agencies, such as UNICEF for children, the WHO for health or the WFP for food, deliver programmes in the field.",
      "The gap between the three questions explains most of the criticism. A government that pays can block a programme it dislikes. A programme that depends on voluntary contributions can be excellent in one country and absent in the next. An agency can be praised for its staff and blamed for the priorities its members set, which are not the same thing.",
      "Non-governmental organisations work differently. They are private, they raise money from the public and from foundations, and they answer to their own boards. They can move quickly and speak more freely than an agency that belongs to governments. They also compete with each other for the same funding, which can push them towards projects that photograph well.",
      "Morocco's relationship with these bodies is practical rather than abstract. Agencies provide technical help on water, education and health statistics; Moroccan staff work inside them; Moroccan associations receive small grants and carry out the work. A student who wants to understand the system should follow one programme from the announcement to the village, and notice how many of the words change on the way.",
      "The exam does not ask you to defend the UN or to attack it. It asks you to describe what an organisation does, who it serves and what limits it. Those three answers fit almost any text you will be given."
    ],
    questions:[
      { q:"What three questions does the writer use to explain international organisations?", o:["Who pays, who decides, who delivers","Who writes, who reads, who corrects","Where, when, how","Who leads, who follows, who leaves"], a:0, w:"The first sentence names the three questions." },
      { q:"What does the text say about the UN budget and decisions?", o:["They come from private donors","They come from governments, and governments decide","They come from companies","They come from the agencies"], a:1, w:"Member-state organisation: budget from governments, decisions by governments." },
      { q:"What explains most criticism of these organisations, according to the passage?", o:["The gap between who pays, who decides and who delivers","The number of employees","The language they use","Their buildings"], a:0, w:"The second paragraph names that gap." },
      { q:"How do NGOs differ from UN agencies?", o:["They are private, raise their own money and answer to their own boards","They are larger","They belong to governments","They cannot work in the field"], a:0, w:"The third paragraph describes private funding and their own boards." },
      { q:"What risk does the writer name for NGOs?", o:["They are too slow","Competition for funding can push them towards projects that photograph well","They cannot speak freely","They answer to the Security Council"], a:1, w:"The third paragraph names that risk." },
      { q:"What does the exam question usually ask, according to the last paragraph?", o:["To defend the UN","To describe what an organisation does, who it serves and its limits","To name all the agencies","To compare budgets"], a:1, w:"The last paragraph gives those three answers." }
    ]
  },
  vocab:[
    { w:"agency", pos:"noun", d:"an organisation that does a particular job", e:"The agency works on child nutrition." },
    { w:"donor", pos:"noun", d:"a person or country that gives money", e:"Donors met to discuss the programme." },
    { w:"funding", pos:"noun", d:"money provided for a project", e:"The funding ends next year." },
    { w:"mandate", pos:"noun", d:"the official authority to do something", e:"The agency has a clear mandate." },
    { w:"headquarters", pos:"noun", d:"the main office of an organisation", e:"Its headquarters are in Geneva." },
    { w:"humanitarian", pos:"adjective", d:"concerned with people's basic needs in a crisis", e:"Humanitarian aid arrived within days." },
    { w:"to implement", pos:"verb", d:"to put a plan into action", e:"The plan was implemented in three regions." },
    { w:"aid", pos:"noun", d:"help, often money or supplies", e:"Aid was sent after the flood." },
    { w:"treaty", pos:"noun", d:"a formal agreement between countries", e:"Both countries signed the treaty." },
    { w:"member state", pos:"phrase", d:"a country that belongs to an organisation", e:"Every member state has one vote in the assembly." },
    { w:"sustainable", pos:"adjective", d:"able to continue without outside help", e:"The project must become sustainable." },
    { w:"to coordinate", pos:"verb", d:"to organise people so they work together", e:"The office coordinates the local partners." }
  ],
  grammar:{
    title:'Reported questions and commands', minutes:5,
    body:[
      "Reported questions keep statement word order: <i>He asked me where I lived.</i> Not <i>where did I live</i>.",
      "Yes or no questions take <b>if</b> or <b>whether</b>: <i>She asked whether the report was ready.</i>",
      "Reported commands use <b>tell + object + to + infinitive</b>: <i>The officer told us to wait outside.</i> Negative: <i>told us not to move.</i>",
      "Other reporting verbs are more precise: <i>advise, warn, remind, invite, offer, refuse, suggest</i>. <i>They advised us to leave early. He warned us not to cross there.</i>",
      "The tense moves back as in reported statements: <i>\"Where is the office?\" He asked where the office was.</i>"
    ],
    examples:[
      { en:"The journalist asked whether the funding had been approved.", note:"yes/no question with whether" },
      { en:"They told the volunteers to register at the gate.", note:"reported command" },
      { en:"He asked how many countries had signed.", note:"question word, statement order" }
    ],
    tip:"Reported question: no auxiliary, no question mark, statement order."
  },
  functions:{
    title:'Defining and explaining in a formal register', minutes:4,
    body:[
      "Define: <i>X is a... which... / X refers to... / By X we mean... / X can be defined as...</i>",
      "Give a reason inside the definition: <i>A donor is a country or institution that provides funding for a programme.</i>",
      "Formal register avoids contractions and slang: write <i>does not</i>, not <i>doesn't</i>; <i>children</i>, not <i>kids</i>.",
      "Use the passive when the doer is not the point: <i>The programme was implemented in three regions.</i>",
      "Link definitions to the text: <i>The agency, that is to say the body responsible for health, ...</i>"
    ],
    examples:[
      { en:"A mandate refers to the official authority an organisation is given.", note:"definition with refers to" },
      { en:"By humanitarian aid we mean help given to people in a crisis.", note:"definition with by... we mean" },
      { en:"The treaty, that is to say the formal agreement, was signed in 1994.", note:"rephrasing for clarity" }
    ],
    tip:"In a definition question, name the category first, then the difference. A fund is a sum of money kept for a purpose."
  },
  writing:{
    prompt:"Your school is holding a model United Nations day. Write a short report (about 180 words) describing one international organisation: what it does, who funds it, one achievement and one limit.",
    tips:[
      "Title, one-line purpose, then two short sections.",
      "Name the organisation and its category first: agency, fund, NGO.",
      "Keep one paragraph on funding and decision-making.",
      "Name one limit honestly, without inventing figures.",
      "Use the passive at least twice."
    ],
    useful:["This report describes...","The organisation is funded by...","One limitation is that...","In conclusion, the body..."]
  },
  practice:[
    { u:"Unit 8 - Grammar", q:"He asked me where I ___.", o:["live","lived","do I live","did I live"], a:1, w:"Reported question: tense back, statement word order." },
    { u:"Unit 8 - Grammar", q:"She asked ___ the report was ready.", o:["that","whether","what","which"], a:1, w:"Yes or no questions take whether or if." },
    { u:"Unit 8 - Grammar", q:"The officer told us ___ outside.", o:["wait","to wait","waiting","waited"], a:1, w:"Reported command: tell + object + to + infinitive." },
    { u:"Unit 8 - Vocabulary", q:"The official authority to act is a ___.", o:["mandate","treaty","donor","quota"], a:0, w:"A mandate is the authority given to an organisation." },
    { u:"Unit 8 - Functions", q:"Which is the most formal definition?", o:["A donor is like, someone who gives money.","A donor is a country or institution that provides funding.","Donors give cash, you know.","A donor gives stuff."], a:1, w:"Category plus difference, no contractions, formal vocabulary." },
    { u:"Unit 8 - Reading", q:"According to the passage, a programme that depends on voluntary contributions can ___.", o:["be excellent in one country and absent in the next","never work","always be fair","replace governments"], a:0, w:"The second paragraph names that inconsistency." }
  ]
},
{
  id:'u9', n:9, semester:2, title:'Advances in science and technology',
  lead:'What a tool changes besides the task it was built for, and how to write about it without advertising it.',
  reading:{
    title:'The second effect', minutes:8,
    passage:[
      "Every technology has two effects. The first is the one in the advertisement: a phone lets you call, a vaccine prevents a disease, a water pump brings water closer. The second effect is the change in behaviour that follows, and it is usually the one that decides whether the tool is good for us.",
      "Mobile money is a clear case. The first effect is that a payment can be sent without a bank branch. The second effect is that a market trader in a small town can keep a record of sales, borrow against it, and stop carrying cash home at night. The same tool also makes it easier to spend money that was meant for something else, and a family budget can disappear in small transfers that nobody notices.",
      "Artificial intelligence is at the same stage. Its first effect is speed: text summarised, images generated, code suggested. Its second effect is a change in what people are willing to learn. If a tool writes a paragraph in two seconds, the student who no longer writes paragraphs loses the ability to think in them, and that ability was the point of the exercise, not the paragraph.",
      "The honest way to describe a technology in an exam is to give both effects, then name who gains and who loses. A machine that replaces a task does not replace a person in the same movement: it changes the price of a skill, and the person who held that skill must move to another one.",
      "None of this argues for refusing tools. It argues for asking the second question every time: what will this change in the way I behave? That question is cheap, it takes ten seconds, and almost nobody asks it before the tool is already in the pocket."
    ],
    questions:[
      { q:"What is the second effect of a technology?", o:["Its price","The change in behaviour that follows it","Its warranty","The advertisement"], a:1, w:"The first paragraph defines the second effect as the change in behaviour." },
      { q:"Which second effect of mobile money does the text name?", o:["Traders can record sales and borrow against them","Phones become cheaper","Banks close","People stop working"], a:0, w:"The second paragraph gives the trader's record and the risk of unnoticed spending." },
      { q:"What does the writer say is lost when a student stops writing paragraphs?", o:["Handwriting","The ability to think in paragraphs","Vocabulary","Grammar rules"], a:1, w:"The third paragraph says the ability to think in paragraphs was the point." },
      { q:"How does the writer suggest describing a technology in an exam?", o:["By listing its features","By giving both effects and naming who gains and who loses","By praising it","By refusing it"], a:1, w:"The fourth paragraph gives that structure." },
      { q:"What does the text say a machine replaces?", o:["A person completely","The price of a skill, not the person in the same movement","Nothing at all","Only factories"], a:1, w:"It changes the price of a skill; the person must move to another." },
      { q:"What question does the writer recommend asking?", o:["How much does it cost?","What will this change in the way I behave?","Who made it?","Is it new?"], a:1, w:"The last paragraph gives that question." }
    ]
  },
  vocab:[
    { w:"innovation", pos:"noun", d:"a new idea, method or product", e:"The prize rewards innovation in water saving." },
    { w:"device", pos:"noun", d:"a machine made for a purpose", e:"The device measures humidity." },
    { w:"breakthrough", pos:"noun", d:"an important discovery", e:"The treatment was a real breakthrough." },
    { w:"artificial intelligence", pos:"phrase", d:"computer systems that perform tasks needing intelligence", e:"Artificial intelligence is used in the clinic." },
    { w:"automation", pos:"noun", d:"the use of machines to do work", e:"Automation changed the factory in two years." },
    { w:"digital divide", pos:"phrase", d:"the gap between people with and without access to technology", e:"The digital divide affects rural schools." },
    { w:"to upgrade", pos:"verb", d:"to improve to a newer version", e:"They upgraded the lab computers." },
    { w:"reliable", pos:"adjective", d:"able to be trusted to work", e:"The connection is not reliable in the valley." },
    { w:"to replace", pos:"verb", d:"to take the place of something", e:"The pump replaced the old well." },
    { w:"data", pos:"noun", d:"facts and numbers collected for analysis", e:"The data show a clear seasonal pattern." },
    { w:"privacy", pos:"noun", d:"the right to keep personal information private", e:"Privacy settings were changed without warning." },
    { w:"efficiency", pos:"noun", d:"working well without waste", e:"Drip irrigation improved efficiency." }
  ],
  grammar:{
    title:'Future perfect', minutes:5,
    body:[
      "The future perfect describes something finished before a moment in the future: <i>By 2030 the clinic will have treated ten thousand patients.</i> Form: <b>will have + past participle</b>.",
      "Use <b>by</b> and <b>by the time</b> with it, not <b>until</b>. <i>By June</i> means before June; <i>until June</i> means continuing to June.",
      "The continuous form is <b>will have been + -ing</b>: <i>By next year he will have been working here for a decade.</i>",
      "The negative and question forms follow the modal: <i>They will not have finished by Friday. Will you have sent it by then?</i>",
      "Do not confuse it with the future simple. <i>I will finish it</i> is a promise; <i>I will have finished it by Friday</i> is a deadline."
    ],
    examples:[
      { en:"By the end of the month, the team will have tested the device.", note:"finished before a future point" },
      { en:"She will have been teaching for twenty years in June.", note:"duration up to a future point" },
      { en:"They will not have installed the system before the exam.", note:"negative future perfect" }
    ],
    tip:"Future perfect answers the question: what will already be done by then?"
  },
  functions:{
    title:'Expressing lack of understanding and asking for clarification', minutes:4,
    body:[
      "Say you did not follow: <i>I am sorry, I did not quite catch that. / I am not sure I follow. / Could you say that again, please?</i>",
      "Ask for clarification of a word: <i>What do you mean by...? / Could you explain what X refers to?</i>",
      "Check your own understanding: <i>So, if I understand correctly, ...? / Do you mean that...?</i>",
      "Ask for an example: <i>Could you give an example of that?</i> This is the most useful sentence in a language class.",
      "Never pretend to understand. One question saves ten minutes of confusion."
    ],
    examples:[
      { en:"Sorry, I did not catch the last part.", note:"asking for repetition" },
      { en:"What do you mean by automation exactly?", note:"asking for a definition" },
      { en:"So, if I understand correctly, the device measures humidity?", note:"checking understanding" }
    ],
    tip:"Checking understanding with 'so, do you mean...?' is polite and shows you were listening."
  },
  writing:{
    prompt:"Your school magazine is preparing a page on technology in the classroom. Write an article (about 180 words) describing one technology, its first effect and its second effect, and give your opinion on whether it helps students.",
    tips:[
      "Describe the tool in one sentence, then split the article into two effects.",
      "Use the future perfect once to make a prediction with a date.",
      "Name who gains and who loses.",
      "Give your opinion in the last paragraph, with one reason.",
      "No invented statistics or product names."
    ],
    useful:["The first effect is obvious:...","What changes, however, is...","By 2030, schools will have...","In my view, the tool is only as good as..."]
  },
  practice:[
    { u:"Unit 9 - Grammar", q:"By June, they ___ the new system.", o:["will install","will have installed","have installed","installed"], a:1, w:"Finished before a future point: will have + past participle." },
    { u:"Unit 9 - Grammar", q:"In May she ___ here for ten years.", o:["will be working","will have been working","works","has worked"], a:1, w:"Duration up to a future point: will have been + -ing." },
    { u:"Unit 9 - Grammar", q:"We ___ the report before the meeting.", o:["will not have finished","will not finishing","do not finish","not finish"], a:0, w:"Negative future perfect: will not have + participle." },
    { u:"Unit 9 - Vocabulary", q:"The gap between people with and without access to technology is the ___.", o:["digital divide","breakthrough","efficiency","privacy"], a:0, w:"That gap is called the digital divide." },
    { u:"Unit 9 - Functions", q:"Which sentence checks your own understanding?", o:["I do not care.","So, do you mean the device measures humidity?","Repeat.","That is wrong."], a:1, w:"Checking with so, do you mean... is the polite pattern." },
    { u:"Unit 9 - Reading", q:"The passage argues that a machine that replaces a task ___.", o:["replaces the person at once","changes the price of a skill","changes nothing","should be banned"], a:1, w:"It changes the price of a skill, and the person must move to another." }
  ]
},
{
  id:'u10', n:10, semester:2, title:'Brain drain',
  lead:'When the best-trained people leave, what is lost, what is sent back, and what a country can do about it.',
  reading:{
    title:'The return ticket', minutes:8,
    passage:[
      "Brain drain is the departure of highly trained people from the country that paid for their training. A doctor who studies in Rabat and works in a hospital in another country takes with her a decade of public investment, and the country that receives her receives it free.",
      "The usual argument stops there, and it stops too early. Migration also sends money home. Remittances from Moroccans abroad are one of the largest sources of foreign currency in the economy, and they support households directly, without an intermediary. The same movement that removes a nurse also pays for a brother's studies.",
      "A second complication is that the drain is not spread evenly. It is heaviest in health, engineering and computing, and within those fields it is heaviest among the most experienced. A hospital that loses two anaesthetists does not lose two employees; it loses a service that cannot be replaced in a month.",
      "Countries have tried three answers. The first is to make staying more attractive, with better equipment, clearer promotion and a salary that allows a family to live. The second is to accept the movement and organise it, with agreements that let people leave and return without losing their place, and with diaspora networks that teach, invest and mentor from a distance. The third is to train more people than the country needs, which works only if the training is genuinely cheap and the loss is planned rather than suffered.",
      "For a student planning to leave, none of this is a moral accusation. It is a description of a trade-off. The useful question is what would make a return possible in five years: a recognised qualification, a network kept alive, and one concrete project waiting. Without those three, the return ticket is a wish."
    ],
    questions:[
      { q:"How does the text define brain drain?", o:["Any migration","The departure of highly trained people from the country that paid for their training","Students going abroad for a year","Tourism"], a:1, w:"The first paragraph gives that definition." },
      { q:"What does the writer say the usual argument ignores?", o:["The cost of travel","Remittances and their effect on households","The weather","The number of universities"], a:1, w:"Migration also sends money home, which supports households directly." },
      { q:"Where is the drain heaviest, according to the text?", o:["In agriculture","In health, engineering and computing, and among the most experienced","In teaching only","Among new graduates only"], a:1, w:"The third paragraph names those fields and experience levels." },
      { q:"Which of the three answers does the text describe as organising the movement?", o:["Paying everyone more","Agreements that allow leaving and returning, and diaspora networks","Closing the borders","Training fewer people"], a:1, w:"The second answer accepts the movement and organises it." },
      { q:"What condition does the text attach to training more people than needed?", o:["It always works","It works only if training is cheap and the loss is planned","It is illegal","It is the only solution"], a:1, w:"The fourth paragraph attaches that condition." },
      { q:"What three things would make a return possible in five years?", o:["A recognised qualification, a network kept alive, one concrete project","Money, a car, a house","A passport, a visa, a ticket","A degree, a job, a family"], a:0, w:"The last paragraph names exactly those three." }
    ]
  },
  vocab:[
    { w:"brain drain", pos:"noun", d:"the emigration of highly trained people", e:"Brain drain is heaviest in medicine." },
    { w:"migration", pos:"noun", d:"movement of people to another place", e:"Migration changes both countries." },
    { w:"remittances", pos:"noun", d:"money sent home by people working abroad", e:"Remittances support many households." },
    { w:"skilled worker", pos:"phrase", d:"a worker with special training", e:"A skilled worker is hard to replace." },
    { w:"diaspora", pos:"noun", d:"people from one country living in others", e:"The diaspora invests in local projects." },
    { w:"to emigrate", pos:"verb", d:"to leave your country to live elsewhere", e:"He emigrated after his residency." },
    { w:"to immigrate", pos:"verb", d:"to come into a country to live", e:"She immigrated with a work contract." },
    { w:"shortage", pos:"noun", d:"a situation where there is not enough", e:"There is a shortage of nurses in the region." },
    { w:"incentive", pos:"noun", d:"something that encourages you to act", e:"Housing is an incentive to stay." },
    { w:"to retain", pos:"verb", d:"to keep someone or something", e:"The hospital struggles to retain staff." },
    { w:"qualification", pos:"noun", d:"an exam or training that fits you for work", e:"Her qualification is recognised abroad." },
    { w:"trade-off", pos:"noun", d:"a balance between two things you cannot both have fully", e:"Leaving is a trade-off, not a betrayal." }
  ],
  grammar:{
    title:'Linking words: cause, effect, purpose and concession', minutes:5,
    body:[
      "Cause: <b>because, since, as, because of, due to, owing to</b>. <i>Because</i> takes a clause; <i>because of</i> takes a noun: <i>because of the shortage</i>.",
      "Effect: <b>so, therefore, as a result, consequently, which leads to</b>. <i>The hospital lost two doctors, so the service closed.</i>",
      "Purpose: <b>to, in order to, so as to, so that</b>. <i>So that</i> takes a clause with can or could: <i>so that families could stay</i>.",
      "Concession: <b>although, even though, though, despite, in spite of, however</b>. <i>Although</i> takes a clause; <i>despite</i> takes a noun or -ing: <i>despite the salary</i>, <i>despite earning more</i>.",
      "Never write <i>despite of</i> or <i>although of</i>. Choose the word by what follows it: clause or noun."
    ],
    examples:[
      { en:"Many nurses leave because of the working conditions.", note:"because of plus noun" },
      { en:"The service closed, as a result of which two villages lost cover.", note:"effect with a relative link" },
      { en:"Despite the higher salary, he returned home.", note:"concession plus noun" }
    ],
    tip:"Look at the words after the gap. Clause means although, because, so that. Noun or -ing means despite, because of, in spite of."
  },
  functions:{
    title:'Cause and effect in writing', minutes:4,
    body:[
      "Name the cause, then the effect, in that order, unless you want the effect first for emphasis.",
      "Use a variety of links, not the same one four times: because, since, due to, as a result, consequently, which leads to.",
      "Separate immediate effects from long-term ones: <i>In the short term... In the long run...</i>",
      "Avoid <i>because</i> twice in one sentence. Split it or use a noun phrase.",
      "In a writing task, one clear causal chain with a real example scores better than five unconnected reasons."
    ],
    examples:[
      { en:"Since training is expensive, many graduates leave after qualifying.", note:"cause first" },
      { en:"The region lost two surgeons; consequently, the waiting list doubled.", note:"effect with consequently" },
      { en:"In the long run, the diaspora network may bring the skills back.", note:"long-term effect" }
    ],
    tip:"A causal chain, A leads to B, B leads to C, is the strongest paragraph in an argumentative essay."
  },
  writing:{
    prompt:"Your school magazine is preparing a debate: should a country try to keep its trained people, or accept migration and organise it? Write an article (about 180 words) giving your view, with two arguments and one counter-argument answered.",
    tips:[
      "State the question in your own words in the first line.",
      "Give two arguments for your side, each with a link word of cause or effect.",
      "Answer one counter-argument directly: it is true that..., however...",
      "Use one concession clause with despite or although.",
      "End with a specific proposal, not a slogan."
    ],
    useful:["The question is whether...","It is true that..., however...","As a result,...","A realistic policy would be to..."]
  },
  practice:[
    { u:"Unit 10 - Grammar", q:"___ the shortage of nurses, the hospital reduced its service.", o:["Because","Because of","Although","So"], a:1, w:"A noun phrase follows, so because of." },
    { u:"Unit 10 - Grammar", q:"___ he had a good salary, he decided to return.", o:["Despite","Although","Because of","Due to"], a:1, w:"A clause follows, so although." },
    { u:"Unit 10 - Grammar", q:"They offered housing ___ staff would stay longer.", o:["so that","despite","because of","in spite of"], a:0, w:"Purpose with a clause takes so that." },
    { u:"Unit 10 - Vocabulary", q:"Money sent home by people working abroad is called ___.", o:["remittances","incentives","qualifications","tariffs"], a:0, w:"Remittances are transfers sent home by migrants." },
    { u:"Unit 10 - Functions", q:"Which sentence expresses an effect?", o:["Since training is expensive...","As a result, the waiting list doubled.","Despite the cost...","In order to keep staff..."], a:1, w:"As a result introduces an effect." },
    { u:"Unit 10 - Reading", q:"The passage describes leaving as ___.", o:["a betrayal","a trade-off","a crime","a mistake"], a:1, w:"For a student planning to leave, it is a description of a trade-off." }
  ]
}
];

/* Extra practice bank: added to the general exercise pool in app.js. */
const BANK = [
  { u:"Grammar", q:"By the time we arrived, the film ___.", o:["already started","had already started","has already started","was already starting"], a:1, w:"Earlier than another past action: past perfect." },
  { u:"Grammar", q:"She ___ in the same office for six years when she resigned.", o:["worked","had been working","has been working","works"], a:1, w:"Duration up to a past moment: past perfect continuous." },
  { u:"Grammar", q:"The letters ___ yesterday morning.", o:["posted","were posted","have posted","are posting"], a:1, w:"The action matters, not the doer, and the time is past: past simple passive." },
  { u:"Grammar", q:"The results ___ before the end of the month.", o:["must publish","must be published","must to publish","must been published"], a:1, w:"Modal passive: must + be + past participle." },
  { u:"Grammar", q:"If I ___ about the deadline, I would have applied.", o:["knew","had known","know","would know"], a:1, w:"Third conditional: if + had + past participle." },
  { u:"Grammar", q:"If I ___ you, I would ask for a second opinion.", o:["am","was","were","would be"], a:2, w:"Second conditional advice uses were with all persons." },
  { u:"Grammar", q:"I wish I ___ more attention in the first term.", o:["paid","had paid","pay","would pay"], a:1, w:"Regret about the past takes the past perfect." },
  { u:"Grammar", q:"He asked me whether I ___ the message.", o:["receive","had received","did receive","have received"], a:1, w:"Reported question: the tense moves back." },
  { u:"Grammar", q:"The teacher told us ___ the introduction.", o:["rewrite","to rewrite","rewriting","rewrote"], a:1, w:"Reported command: tell + object + to + infinitive." },
  { u:"Grammar", q:"You ___ bring an umbrella; it never rains here in July.", o:["mustn't","don't have to","shouldn't","can't"], a:1, w:"No obligation, not prohibition." },
  { u:"Grammar", q:"We ___ leave the room before the invigilator said so.", o:["mustn't","weren't allowed to","didn't have to","shouldn't"], a:1, w:"Past permission uses were not allowed to." },
  { u:"Grammar", q:"By next September, she ___ her degree.", o:["will finish","will have finished","has finished","finishes"], a:1, w:"Finished before a future point: future perfect." },
  { u:"Grammar", q:"The village ___ I grew up has changed completely.", o:["which","that","where","who"], a:2, w:"A place takes where." },
  { u:"Grammar", q:"The novel, ___ was published in 1990, is still popular.", o:["that","which","who","whose"], a:1, w:"A non-restrictive clause about a thing takes which." },
  { u:"Grammar", q:"She enjoys ___ short stories in English.", o:["to read","reading","read","reads"], a:1, w:"Enjoy takes the -ing form." },
  { u:"Grammar", q:"They managed ___ the problem before the exam.", o:["solving","to solve","solve","solved"], a:1, w:"Manage takes the infinitive." },
  { u:"Grammar", q:"I am used to ___ up early for school.", o:["get","getting","got","to get"], a:1, w:"After a preposition, the -ing form." },
  { u:"Grammar", q:"___ the rain, the match continued.", o:["Although","Despite","Because","So"], a:1, w:"A noun follows, so despite." },
  { u:"Grammar", q:"He studied every night ___ he could pass the exam.", o:["so that","despite","because of","although"], a:0, w:"Purpose with a clause takes so that." },
  { u:"Grammar", q:"The shop was closed, ___ we went to the market.", o:["although","so","because","despite"], a:1, w:"An effect follows, so use so." },
  { u:"Grammar", q:"She has lived in Fes ___ 2018.", o:["for","since","during","ago"], a:1, w:"Since goes with a starting point; for with a length of time." },
  { u:"Grammar", q:"Neither the teacher ___ the students were ready.", o:["or","nor","and","but"], a:1, w:"Neither pairs with nor." },
  { u:"Vocabulary", q:"Choose the correct collocation: ___ a decision.", o:["do","make","take","have"], a:1, w:"You make a decision." },
  { u:"Vocabulary", q:"Choose the correct collocation: ___ an effort.", o:["do","make","take","put"], a:1, w:"You make an effort." },
  { u:"Vocabulary", q:"Choose the correct collocation: ___ progress.", o:["do","make","take","get"], a:1, w:"You make progress." },
  { u:"Vocabulary", q:"The noun from 'succeed' is ___.", o:["success","successful","successfully","succeeding"], a:0, w:"Success is the noun; successful is the adjective." },
  { u:"Vocabulary", q:"The adjective from 'care' meaning 'showing attention' is ___.", o:["careless","careful","caring","carefree"], a:1, w:"Careful means taking attention; careless means not." },
  { u:"Vocabulary", q:"'Generate' is closest in meaning to ___.", o:["produce","destroy","reduce","repair"], a:0, w:"To generate is to produce." },
  { u:"Vocabulary", q:"'Reluctant' means ___.", o:["willing","unwilling","ready","eager"], a:1, w:"Reluctant means not willing." },
  { u:"Vocabulary", q:"The opposite of 'scarce' is ___.", o:["rare","abundant","limited","short"], a:1, w:"Scarce means limited; abundant means plentiful." },
  { u:"Vocabulary", q:"A word that means the same as another is a ___.", o:["synonym","antonym","homonym","acronym"], a:0, w:"Synonyms share a meaning." },
  { u:"Vocabulary", q:"The prefix in 'misunderstand' means ___.", o:["again","wrongly","before","too much"], a:1, w:"Mis- means wrongly, as in mistake, misread." },
  { u:"Vocabulary", q:"The suffix in 'hopeless' means ___.", o:["full of","without","again","small"], a:1, w:"-less means without." },
  { u:"Vocabulary", q:"'To hand in' work means to ___.", o:["give it to the teacher","copy it","hide it","lose it"], a:0, w:"Hand in is to submit finished work." },
  { u:"Vocabulary", q:"'To put off' a meeting means to ___.", o:["cancel it","postpone it","attend it","shorten it"], a:1, w:"Put off means postpone." },
  { u:"Vocabulary", q:"'To give up' means to ___.", o:["stop trying","start again","stand up","hand over"], a:0, w:"Give up is to stop trying." },
  { u:"Vocabulary", q:"A person who studies a subject deeply and knows it well is an ___.", o:["expert","amateur","opponent","audience"], a:0, w:"An expert has deep knowledge of a field." },
  { u:"Vocabulary", q:"'Nevertheless' is closest in meaning to ___.", o:["however","therefore","moreover","because"], a:0, w:"Nevertheless introduces a contrast, like however." },
  { u:"Vocabulary", q:"'As a result' introduces ___.", o:["a cause","an effect","an example","a definition"], a:1, w:"As a result introduces the effect." },
  { u:"Vocabulary", q:"A 'deadline' is ___.", o:["the time by which work must be finished","the end of a road","a type of exam","a school rule"], a:0, w:"A deadline is a time limit." },
  { u:"Vocabulary", q:"'Evidence' in an argument means ___.", o:["an opinion","facts that support a claim","a conclusion","an example of bad writing"], a:1, w:"Evidence supports a claim with facts." },
  { u:"Vocabulary", q:"'To summarise' means to ___.", o:["give the main points briefly","translate word for word","add detail","copy the text"], a:0, w:"Summarising gives the main points in short form." },
  { u:"Functions", q:"A friend asks: 'Could you help me with this exercise?' A polite refusal with a reason is:", o:["No.","I am afraid I cannot, I have to leave now.","Why should I?","You never help me."], a:1, w:"I am afraid plus a reason is the polite pattern." },
  { u:"Functions", q:"Which sentence offers to help?", o:["Shall I carry that for you?","You must carry that.","Carry that.","That is heavy."], a:0, w:"Shall I...? is a standard offer." },
  { u:"Functions", q:"Your friend says: 'I got the scholarship.' The best response is:", o:["I am sorry to hear that.","That is wonderful news.","It does not matter.","Are you sure?"], a:1, w:"Good news calls for a positive response." },
  { u:"Functions", q:"Which sentence expresses regret?", o:["I wish I had listened to the advice.","I will listen next time.","You should listen.","I am listening."], a:0, w:"Wish plus past perfect expresses regret about the past." },
  { u:"Functions", q:"Which sentence is a formal complaint?", o:["This is rubbish.","I would like to complain about the delay.","You people are useless.","Fix it now."], a:1, w:"I would like to complain about is the formal opener." },
  { u:"Functions", q:"Which sentence apologises and offers a repair?", o:["Sorry.","I do apologise for the mistake, I will correct it today.","It was not my fault.","Mistakes happen."], a:1, w:"An apology with a repair is complete." },
  { u:"Functions", q:"'You had better see a doctor.' This expresses ___.", o:["a weak suggestion","strong advice","permission","a request"], a:1, w:"Had better is strong advice, close to a warning." },
  { u:"Functions", q:"'Would you mind closing the door?' The correct answer is:", o:["No, I mind.","Not at all.","Yes, I close it.","I would mind."], a:1, w:"Not at all accepts the request." },
  { u:"Functions", q:"'As far as I am concerned' introduces ___.", o:["an opinion","a complaint","an apology","a definition"], a:0, w:"It is a formal way to introduce your opinion." },
  { u:"Functions", q:"Which sentence expresses certainty?", o:["It may be true.","There is no doubt that she will come.","I am not sure.","Perhaps."], a:1, w:"There is no doubt that expresses full certainty." },
  { u:"Functions", q:"Which sentence asks for clarification?", o:["What do you mean by 'sustainable'?","That is wrong.","I know that.","Say it louder."], a:0, w:"What do you mean by...? asks for a definition." },
  { u:"Functions", q:"'In other words' is used to ___.", o:["give an example","restate an idea more clearly","contradict yourself","end a paragraph"], a:1, w:"It restates the same idea in clearer words." },
  { u:"Functions", q:"Which is the most formal way to define something?", o:["It is like a thing that...","A fund is a sum of money kept for a particular purpose.","You know, money stuff.","It means something with money."], a:1, w:"Category plus specific difference is the formal definition." },
  { u:"Functions", q:"Which sentence gives an example?", o:["For instance, solar panels now power the school.","Solar panels are expensive.","Solar panels exist.","I like solar panels."], a:0, w:"For instance introduces an example." },
  { u:"Functions", q:"Which sentence concedes a point before disagreeing?", o:["You are wrong.","That may be true, but the cost remains a problem.","I agree completely.","Never."], a:1, w:"Concession then contrast is the polite disagreement pattern." },
  { u:"Functions", q:"'I am not sure I follow.' This means ___.", o:["I disagree","I did not understand","I agree","I am tired"], a:1, w:"Not follow means not understand." },
  { u:"Functions", q:"Which opener suits a formal email to a school director?", o:["Hey,","Dear Mr El Amrani,","Hi there,","Yo,"], a:1, w:"A formal email opens with Dear plus the name." },
  { u:"Functions", q:"'I am writing with regard to your advertisement.' This is ___.", o:["a formal opening","a conclusion","a complaint","an apology"], a:0, w:"With regard to is a formal way to name the subject." },
  { u:"Functions", q:"Which sentence offers a suggestion politely?", o:["You must change it.","Why don't we start with the reading?","Change it now.","It is wrong."], a:1, w:"Why don't we...? is a polite suggestion." },
  { u:"Functions", q:"'I would rather not, if you do not mind.' This is ___.", o:["a refusal","an acceptance","a question","a complaint"], a:0, w:"I would rather not is a polite refusal." }
];

/* Every unit's practice questions also feed the general pool. */
UNITS.forEach(function (u) { u.practice.forEach(function (p) { QUIZ.push(p); }); });
QUIZ.push.apply(QUIZ, BANK);

/* Keep the pool clean: the same question text should appear only once. */
(function () {
  var seen = {}, out = [];
  QUIZ.forEach(function (q) { if (!seen[q.q]) { seen[q.q] = 1; out.push(q); } });
  QUIZ.length = 0;
  Array.prototype.push.apply(QUIZ, out);
})();

/* Second practice paper, in the shape of the national exam: reading, comprehension, writing. */
const EXAM2 = {
  title:'Practice paper 2 - Reading and writing',
  minutes:35,
  passage:[
    "In the south of Morocco, water has always been managed by agreement rather than by machinery. A khettara is a tunnel dug at a gentle slope that carries groundwater from the foot of a hill to the fields. Some of these tunnels are several kilometres long and more than five hundred years old. They were built and repaired by the families who used them, and the sharing of the water was fixed by custom, by turn, by hour, by field.",
    "When pumps arrived, the agreement lost its force. A pump takes water when its owner decides, not when the turn arrives, and it can empty a shared source in a season. Many khettaras dried up, and the young people who might have repaired them moved to the cities. What disappeared was not only water but the habit of deciding together.",
    "In a few villages, an association has tried to bring the system back. The work is unglamorous: clear a tunnel, repair a shaft, measure the flow, and write the turns on a board where everyone can read them. The money comes in small amounts, from members and from a regional grant. The first year produces no harvest. The second year produces a little water and a great deal of argument about who should have it.",
    "That argument is the point. A community that can disagree about water and still write a rule is stronger than one that waits for a pipe. The old system worked because it was understood by everyone who depended on it, and because breaking the rule was visible to a neighbour.",
    "None of this replaces modern supply. A village needs a clinic with running water and a school with taps. But a restored khettara does something a pipe cannot: it makes the resource visible, and it keeps the decision in the village."
  ],
  questions:[
    { q:"What is a khettara?", o:["A modern pump","A tunnel that carries groundwater to the fields","A kind of well in a house","A dam built across a river"], a:1, w:"The first paragraph defines it as a tunnel dug at a gentle slope carrying groundwater." },
    { q:"How was the water shared before pumps arrived?", o:["By auction","By custom, in turns fixed by hour and field","By the oldest farmer deciding","By the regional council"], a:1, w:"Sharing was fixed by custom, by turn, by hour, by field." },
    { q:"Why did the old agreement lose its force?", o:["The tunnels were too old","A pump takes water when its owner decides, not when the turn arrives","The families moved away","The law changed"], a:1, w:"The second paragraph names the pump and the loss of the turn." },
    { q:"According to the text, what disappeared besides the water?", o:["The houses","The habit of deciding together","The harvest","The school"], a:1, w:"The text says not only water but the habit of deciding together." },
    { q:"What does the writer say about the second year of the project?", o:["It produces nothing","It produces a little water and a great deal of argument","It fails completely","It pays for itself"], a:1, w:"The third paragraph: a little water and a great deal of argument." },
    { q:"Why does the writer call the argument the point?", o:["Arguments are unavoidable","A community that can disagree and still write a rule is stronger","It shows the project failed","It brings money"], a:1, w:"The fourth paragraph explains that a community able to disagree and write a rule is stronger." }
  ],
  writing:{
    prompt:"Your regional newspaper is preparing a page on water in your area. Write an article (about 180 words) describing one water problem, explaining its causes, and proposing one solution that involves the people who use the water.",
    tips:[
      "Open with a concrete detail from a place you know, not with a general statement.",
      "Explain one cause clearly before you propose anything.",
      "Use the passive for facts and the active for what people do.",
      "Name who would do what, and how the result would be visible.",
      "Do not invent figures. Describe what can be seen."
    ]
  }
};

/* Listening and speaking sets tied to the units. */
LISTEN.push(
  { id:'l11', text:'The khettara carries water from the hill to the fields.' },
  { id:'l12', text:'If the town had acted sooner, the river would have recovered.' },
  { id:'l13', text:'She said she had already handed in the writing task.' },
  { id:'l14', text:'Waste must be sorted before it is collected.' },
  { id:'l15', text:'Would you mind explaining that point again?' },
  { id:'l16', text:'By next June, the association will have repaired three tunnels.' },
  { id:'l17', text:'Although the salary is higher abroad, he decided to return.' },
  { id:'l18', text:'The report was written by a team from the region.' },
  { id:'l19', text:'I wish I had taken the vocational course.' },
  { id:'l20', text:'The agency is funded by member states, not by private donors.' }
);

SPEAK.push(
  { id:'s11', text:'In my view, water should be managed by the people who use it.' },
  { id:'s12', text:'The problem is that nobody reports the leaking pipe.' },
  { id:'s13', text:'If I had known about the deadline, I would have applied.' },
  { id:'s14', text:'The tunnel, which is five hundred years old, still works.' },
  { id:'s15', text:'I am afraid I did not catch the last part of the question.' },
  { id:'s16', text:'Although the work is hard, the result is visible.' },
  { id:'s17', text:'By the end of the year, they will have finished the project.' },
  { id:'s18', text:'Could you explain what the word means in this context?' },
  { id:'s19', text:'A quota is not equality, but it can change what people consider normal.' },
  { id:'s20', text:'The system works because everyone understands the rule.' }
);

/* Listening and speaking sentences for each unit. Ids are pushed into LISTEN and SPEAK
   so the same players and the same speech recognition work inside a unit page. */
const UNIT_AUDIO = {
  u1: { listen:['Young people learn from each other at a speed no classroom can match.',
                'By the time he was twenty, he had already changed direction twice.'],
        speak:['One advantage of being young is the time to try again.',
               'I wish I had taken the initiative earlier.'] },
  u2: { listen:['The punchline depends on a double meaning that does not travel.',
                'She told us she had never heard that joke before.'],
        speak:['Humour works when the expectation is broken in a way that makes sense.',
               'That may be funny, although it depends on who is listening.'] },
  u3: { listen:['Students must not use their phones during the test.',
                'You do not have to buy the book, it is online.'],
        speak:['If I were you, I would ask about the evening classes.',
               'Non-formal education is organised but it is not certified.'] },
  u4: { listen:['Waste must be sorted before it is collected.',
                'If the council had acted sooner, the river would have recovered.'],
        speak:['The price of the bottle does not include who pays later.',
               'I wish we had kept the old trees in the square.'] },
  u5: { listen:['Had the law not changed, she would not have stood for the council.',
                'Women are still under-represented in decision-making.'],
        speak:['I am afraid the room was not cleaned before we arrived.',
               'If only more women had been in the room.'] },
  u6: { listen:['The festival, which takes place in May, attracts many visitors.',
                'The rule belongs to a system, and a visitor who ignores it is misunderstood.'],
        speak:['In my view, a language is part of a person identity.',
               'That may be true, although the evidence is thin.'] },
  u7: { listen:['He reported the broken street light on Monday.',
                'Volunteering teaches patience, which no lesson can teach.'],
        speak:['I am not sure whether the association meets on Saturday.',
               'It is likely that more students will join this year.'] },
  u8: { listen:['The agency asked whether the funding had been approved.',
                'The officer told the volunteers to register at the gate.'],
        speak:['A donor is a country or institution that provides funding.',
               'I am sorry, I did not quite catch that.'] },
  u9: { listen:['By next June, the clinic will have treated ten thousand patients.',
                'The device measures humidity and sends the data every hour.'],
        speak:['So, do you mean the tool changes what people are willing to learn?',
               'In my view, the second effect matters more than the first.'] },
  u10:{ listen:['Many nurses leave because of the working conditions.',
                'Although the salary is higher abroad, he decided to return.'],
        speak:['Migration is a trade-off, not a betrayal.',
               'A realistic policy would be to organise the movement, not to stop it.'] }
};

Object.keys(UNIT_AUDIO).forEach(function (uid) {
  UNIT_AUDIO[uid].listen.forEach(function (text, i) {
    var id = 'lu' + uid.slice(1) + 'l' + (i + 1);
    UNIT_AUDIO[uid].listen[i] = id;
    LISTEN.push({ id: id, text: text });
  });
  UNIT_AUDIO[uid].speak.forEach(function (text, i) {
    var id = 'su' + uid.slice(1) + 's' + (i + 1);
    UNIT_AUDIO[uid].speak[i] = id;
    SPEAK.push({ id: id, text: text });
  });
});

/* The mistakes that cost marks in the national exam. Added to the Lessons tab. */
LESSONS.push(
  { id:'m1', unit:'Common mistakes', title:'I am agree, and other missing verbs', minutes:3,
    body:[
      'In English, a subject cannot be joined directly to an adjective that describes a reaction. You need the verb <b>be</b>: <i>I am agree</i> is wrong because <i>agree</i> is a verb, not an adjective.',
      'So: <i>I agree with you.</i> Not <i>I am agree</i>. But <i>I am happy</i> and <i>I am tired</i> are correct, because <i>happy</i> and <i>tired</i> are adjectives.',
      'The same mistake appears with <i>afraid, interested, married, used to</i>, which do need <b>be</b>, and with <i>agree, disagree, refuse, accept, decide</i>, which never do.'
    ],
    examples:[
      { en:'I agree with the writer.', note:'agree is a verb: no am' },
      { en:'I am afraid of failing the test.', note:'afraid is an adjective: be is needed' },
      { en:'They refused to sign the form.', note:'refuse is a verb' }
    ],
    tip:'Ask: is the word an adjective or a verb? Only an adjective needs be in front of it.' },

  { id:'m2', unit:'Common mistakes', title:'I have twenty years', minutes:3,
    body:[
      'Age uses the verb <b>be</b>, not <b>have</b>: <i>I am twenty years old.</i>',
      'The same rule applies to hunger, thirst, cold and heat in English: <i>I am hungry, I am thirsty, I am cold.</i>',
      'Use <b>have</b> for possession and for experiences: <i>I have a brother, I have a headache, I have been to Fes.</i>'
    ],
    examples:[
      { en:'She is eighteen years old.', note:'age takes be' },
      { en:'I am very hungry.', note:'states take be in English' },
      { en:'He has a bad headache.', note:'have for a pain you carry' }
    ],
    tip:'Age, hunger, thirst, cold and heat are states in English, so they take be.' },

  { id:'m3', unit:'Common mistakes', title:'Informations, advices, furnitures', minutes:3,
    body:[
      'Some nouns are uncountable in English and never take <b>-s</b>: <i>information, advice, furniture, news, luggage, homework, research, equipment</i>.',
      'To count them, use a phrase: <i>a piece of information, two pieces of advice, an item of furniture</i>.',
      'Remember that <i>news</i> looks plural but takes a singular verb: <i>The news is good.</i>'
    ],
    examples:[
      { en:'She gave me two pieces of advice.', note:'not two advices' },
      { en:'The information was useful.', note:'singular verb' },
      { en:'The news is surprising.', note:'news takes a singular verb' }
    ],
    tip:'If you cannot say a number in front of it, it probably does not take an -s.' },

  { id:'m4', unit:'Common mistakes', title:'Explain me, discuss about, married with', minutes:3,
    body:[
      'Some verbs take no preposition and no indirect object in English: <i>explain, describe, suggest, discuss, answer, enter, phone</i>.',
      'So: <i>Explain the rule to me</i> (not explain me), <i>discuss the problem</i> (not discuss about the problem), <i>answer the question</i> (not answer to the question).',
      'Some adjectives take a fixed preposition: <i>married to, depend on, interested in, good at, afraid of, different from</i>.'
    ],
    examples:[
      { en:'Can you explain the exercise to me?', note:'explain something to somebody' },
      { en:'We discussed the plan for an hour.', note:'no about after discuss' },
      { en:'She is married to a teacher.', note:'married to, never married with' }
    ],
    tip:'Learn each verb with the words that follow it. The preposition is part of the word.' },

  { id:'m5', unit:'Common mistakes', title:'Since, for, ago and during', minutes:3,
    body:[
      '<b>Since</b> marks a starting point: <i>since 2019, since Monday</i>.',
      '<b>For</b> marks a length of time: <i>for three years, for two hours</i>.',
      '<b>Ago</b> goes after the length and takes the past simple: <i>three years ago</i>.',
      '<b>During</b> goes before a noun, not a number: <i>during the exam</i>, never <i>during three hours</i>.'
    ],
    examples:[
      { en:'I have studied English for six years.', note:'length of time with present perfect' },
      { en:'I started English six years ago.', note:'ago with past simple' },
      { en:'The phone rang during the exam.', note:'during plus a noun' }
    ],
    tip:'Since needs a date, for needs a duration, ago needs a past tense.' },

  { id:'m6', unit:'Common mistakes', title:'Actually, currently, and false friends', minutes:3,
    body:[
      '<b>Actually</b> means <i>in fact</i>, not <i>currently</i>. <i>Currently</i> means <i>at the moment</i>.',
      'Other traps for French speakers: <b>assist</b> means help, not attend; <b>attend</b> means go to; <b>sensible</b> means reasonable, not sensitive; <b>library</b> is a place for books, <b>bookshop</b> is where you buy them.',
      '<b>Eventually</b> means finally, not possibly. <b>Billion</b> in English is a thousand million.'
    ],
    examples:[
      { en:'Actually, the exam is on Tuesday, not Monday.', note:'actually means in fact' },
      { en:'She is currently working in Agadir.', note:'currently means at the moment' },
      { en:'He attended the meeting.', note:'attend means be present at' }
    ],
    tip:'When a word looks like a French word, check it before you use it in writing.' },

  { id:'m7', unit:'Common mistakes', title:'Word order in questions and reported speech', minutes:4,
    body:[
      'A direct question inverts the subject and the auxiliary: <i>Where does he live?</i>',
      'A reported question does not: <i>He asked where he lived.</i> No <i>does</i>, no question mark.',
      'The same rule applies to indirect questions: <i>Could you tell me where the office is?</i> Not <i>where is the office</i>.',
      'Adverbs of frequency go before the main verb and after <b>be</b>: <i>She always arrives early. She is always late.</i>'
    ],
    examples:[
      { en:'He asked me what time the train left.', note:'statement order' },
      { en:'Do you know where the library is?', note:'indirect question, statement order' },
      { en:'They usually study in the evening.', note:'frequency adverb before the verb' }
    ],
    tip:'Count the auxiliaries in a reported question. There should be none of the question kind.' },

  { id:'m8', unit:'Common mistakes', title:'Linking words that lose marks', minutes:4,
    body:[
      '<b>Although</b> takes a clause; <b>despite</b> takes a noun or -ing. <i>Despite of</i> does not exist.',
      '<b>However</b> and <b>therefore</b> are followed by a comma and a full sentence. They cannot join two clauses with a comma alone.',
      '<b>In addition</b> adds, <b>moreover</b> adds more formally, <b>on the other hand</b> contrasts, <b>as a result</b> gives an effect.',
      'Never open a sentence with <i>And</i> or <i>But</i> in an exam answer. Use <i>In addition</i> or <i>However</i>.'
    ],
    examples:[
      { en:'Although the text is long, it is clear.', note:'clause after although' },
      { en:'Despite the length of the text, it is clear.', note:'noun after despite' },
      { en:'The plan is expensive. However, it is necessary.', note:'however plus a full sentence' }
    ],
    tip:'Look at the words after the gap before you choose the linker: clause or noun.' }
);

/* One-line Arabic gloss for each word, so a student can read the meaning in one glance.
   The English definition stays the primary line; the gloss can be hidden. */
const AR_GLOSS = {
  'revise':'يُراجع', 'revision':'مُراجعة', 'essay':'مقال قصير', 'paragraph':'فقرة',
  'summarise':'يُلخّص', 'highlight':'يُبرز', 'confidence':'ثقة بالنفس', 'fluent':'طليق اللسان',
  'accurate':'دقيق', 'improve':'يُحسّن', 'improvement':'تحسّن', 'effort':'مجهود',
  'deadline':'آخر أجل', 'hand in':'يُسلّم', 'task':'مهمة', 'instruction':'تعليمة',
  'answer key':'مفتاح التصحيح', 'mistake':'خطأ', 'correct':'يُصحّح', 'pronounce':'ينطق',
  'pronunciation':'نُطق', 'vocabulary':'مُفردات', 'collocation':'تلازم لفظي', 'synonym':'مُرادف',
  'opposite':'عكس', 'context':'سياق', 'passage':'نصّ قصير', 'comprehension':'فهم المقروء',
  'gap':'فراغ', 'option':'اختيار', 'evidence':'دليل', 'argument':'حُجّة',
  'conclusion':'خاتمة', 'introduction':'مقدمة', 'coherent':'مُترابط', 'despite':'بالرغم من',

  'ambition':'طموح', 'commitment':'التزام', 'curiosity':'فضول', 'resilience':'صمود',
  'peer pressure':'ضغط الأقران', 'to volunteer':'يتطوّع', 'to take the initiative':'يُبادر',
  'open-minded':'متفتّح الذهن', 'self-confidence':'ثقة في النفس', 'to burn out':'يُنهك نفسه',
  'role model':'قدوة', 'determination':'عزيمة',

  'joke':'نكتة', 'punchline':'نهاية الطُرفة', 'pun':'تلاعب لفظي', 'irony':'مفارقة',
  'sarcasm':'تهكّم لاذع', 'to make fun of':'يسخر من', 'cartoonist':'رسّام كاريكاتير',
  'to exaggerate':'يُبالغ', 'sense of humour':'حسّ الفكاهة', 'to take a joke':'يتقبّل المزاح',
  'audience':'جمهور', 'self-deprecating':'يسخر من نفسه',

  'curriculum':'منهاج', 'literacy':'محو الأمية', 'certificate':'شهادة',
  'vocational training':'تكوين مهني', 'dropout':'منقطع عن الدراسة', 'to enrol':'يُسجّل',
  'compulsory':'إجباري', 'syllabus':'برنامج المادة', 'to attend':'يحضر', 'assessment':'تقويم',
  'self-taught':'عصامي', 'to catch up':'يستدرك ما فاته',

  'sustainable':'مستدام', 'renewable energy':'طاقة متجددة', 'to pollute':'يُلوّث',
  'waste':'نفايات', 'scarce':'شحيح', 'to recycle':'يُعيد التدوير', 'footprint':'أثر بيئي',
  'trade-off':'مقايضة', 'irrigation':'سقي', 'biodiversity':'تنوّع بيولوجي',
  'to preserve':'يصون', 'awareness':'وعي',

  'equality':'مساواة', 'gender':'النوع الاجتماعي', 'representation':'تمثيلية',
  'empowerment':'تمكين', 'quota':'حصة إلزامية', 'stereotype':'صورة نمطية',
  'discrimination':'تمييز', 'household chores':'أشغال المنزل', 'to lead':'يقود',
  'decision-making':'اتخاذ القرار', 'to promote':'يُرقّي', 'awareness campaign':'حملة تحسيسية',

  'heritage':'تراث', 'custom':'عادة', 'values':'قيم', 'identity':'هوية',
  'prejudice':'حكم مسبق', 'tolerance':'تسامح', 'to belong':'ينتمي',
  'cultural exchange':'تبادل ثقافي', 'tradition':'تقليد', 'misunderstanding':'سوء فهم',

  'citizen':'مواطن', 'duty':'واجب', 'right':'حق', 'association':'جمعية',
  'to report':'يُبلّغ', 'civic':'مدني', 'solidarity':'تضامن', 'to participate':'يُشارك',
  'public service':'مرفق عام', 'accountability':'مساءلة', 'to campaign':'يقود حملة',

  'agency':'وكالة', 'donor':'ممول', 'funding':'تمويل', 'mandate':'تفويض',
  'headquarters':'مقر رئيسي', 'humanitarian':'إنساني', 'to implement':'يُنفّذ',
  'aid':'مساعدة', 'treaty':'معاهدة', 'member state':'دولة عضو', 'to coordinate':'يُنسّق',

  'innovation':'ابتكار', 'device':'جهاز', 'breakthrough':'اكتشاف حاسم',
  'artificial intelligence':'ذكاء اصطناعي', 'automation':'أتمتة', 'digital divide':'فجوة رقمية',
  'to upgrade':'يُحدّث', 'reliable':'موثوق', 'to replace':'يستبدل', 'data':'معطيات',
  'privacy':'خصوصية', 'efficiency':'نجاعة',

  'brain drain':'هجرة الأدمغة', 'migration':'هجرة', 'remittances':'تحويلات مالية',
  'skilled worker':'عامل مؤهّل', 'diaspora':'جالية في الخارج', 'to emigrate':'يُهاجر من بلده',
  'to immigrate':'يُهاجر إلى بلد آخر', 'shortage':'خصاص', 'incentive':'حافز',
  'to retain':'يُحافظ على', 'qualification':'مؤهّل'
};

/* Third practice paper. */
const EXAM3 = {
  title:'Practice paper 3 - Reading and writing',
  minutes:35,
  passage:[
    "The library in the old quarter opens at four in the afternoon because that is when the volunteer who holds the key finishes work. It has two rooms, a ceiling fan, and about nine hundred books, most of them donated. On a good day thirty children pass through it. On a bad day, four.",
    "The association that runs it was created by five former students of the same primary school. They had no money and no plan beyond the first month. What they had was a habit: they had all used a similar room when they were ten, and they remembered the man who ran it. None of them could name his qualifications. All of them could name what he did on a Tuesday.",
    "Running a library is mostly administration that nobody photographs. Books have to be stamped, listed, repaired, and sometimes recovered from a house where they have lived for a year. A rota has to be written and rewritten when someone finds a job. The association has learned to keep the rules short: three books at a time, two weeks, no pen in the reading room.",
    "The results are hard to measure and easy to see. A girl who came at seven to look at the pictures now helps younger children find books. Two of the volunteers passed the baccalaureate and stayed. Attendance rises in the two weeks before the school exams and collapses in the summer, which the association has stopped treating as a failure and started treating as a season.",
    "The lesson is not that volunteering replaces a public library. It is that a service survives when the people who use it also run it, and that the smallest version of a good idea, repeated every Tuesday for eleven years, is worth more than a large version that opens once and closes."
  ],
  questions:[
    { q:"Why does the library open at four in the afternoon?", o:["Because children are at school in the morning","Because the volunteer with the key finishes work then","Because the building is used for something else","Because the books arrive late"], a:1, w:"The first paragraph gives the volunteer's working hours as the reason." },
    { q:"What did the five founders have in common?", o:["Money for books","A habit: each had used a similar room as a child","A university degree in librarianship","A grant from the ministry"], a:1, w:"They had all used a similar room when they were ten." },
    { q:"According to the text, what is most of the work?", o:["Reading to children","Administration that nobody photographs","Raising money abroad","Buying new books"], a:1, w:"The third paragraph: stamping, listing, repairing, recovering books, and the rota." },
    { q:"What does the writer say about measuring the results?", o:["They are easy to measure","They are hard to measure and easy to see","They cannot be seen at all","They are measured by the ministry"], a:1, w:"The fourth paragraph says the results are hard to measure and easy to see." },
    { q:"How does the association now treat the summer collapse in attendance?", o:["As a failure of the project","As a season","As a reason to close","As proof that children do not read"], a:1, w:"They stopped treating it as a failure and started treating it as a season." },
    { q:"What is the lesson the writer draws?", o:["Volunteering replaces public libraries","A service survives when its users also run it","Small projects never work","Large projects are always better"], a:1, w:"The last paragraph: a service survives when the people who use it also run it." }
  ],
  writing:{
    prompt:"Your school magazine wants an article on a small local project that works. Write the article (about 180 words): describe the project, explain why it works, and say what your school could learn from it.",
    tips:[
      "Start with one concrete detail: a time, a place, a number you can see.",
      "Describe the project in two sentences, no more.",
      "Explain why it works: who runs it, what rule keeps it simple.",
      "Give one honest difficulty.",
      "End with what the school could copy, in one sentence."
    ]
  }
};

/* Arabic layer for the units: full translation of each reading, plus the grammar and
   function explanations in Arabic. Shown under the English, hidden by the same toggle. */
const AR_UNITS = {
  u1: {
    reading: [
      "إذا سألت الكبار عمّا يتذكرونه من سن العشرين ستحصل على جوابين: بعضهم يتحدث عن الطاقة والفضول وحرية التجربة، وبعضهم يتذكر الضغط: الامتحانات وتوقعات الأسرة والشعور بأن الآخرين يقيسونك بالنتائج. الجوابان صحيحان، وهما يصفان العمر نفسه من وجهين.",
      "عطايا الشباب ليست شعارًا، بل مزايا محددة تذوب إن لم تُستعمل. الأولى هي الوقت: طالب في العشرين يستطيع أن يتعلم لغة ويغيّر الاتجاه ويفشل في شيء صغير ثم يبدأ من جديد دون أن يخسر سنوات. والثانية هي المرونة: الدماغ في هذا العمر يتكيف بسرعة مع المهارات الجديدة، ولهذا يعلّم العمل الأول أكثر مما تعلّمه دورة تكوينية.",
      "العطية الثالثة هي رفقة الأقران. الشباب يتعلمون من بعضهم بسرعة لا تلحقها قاعة درس. مجموعة أصدقاء يقرؤون ويتجادلون ويبنون معًا تصنع مدرستها الخاصة. والخطر أن تتحول الرفقة نفسها إلى ضغط: الخوف من أن تكون الوحيد الباقي في البيت، والحاجة إلى أن تعيش الحياة نفسها التي يعيشها الجميع.",
      "في المغرب يأخذ الضغط شكلًا خاصًا: كثير من الطلاب يحملون أمل أسرة كاملة، ورسوب في البكالوريا يصبح رسوبًا للجميع. هذا الثقل قد يدفع الشاب إلى طريق يبدو آمنًا ويشعر أنه فارغ، وقد يبني أيضًا انضباطًا يدوم سنوات.",
      "ما يحوّل هذه العطايا إلى حياة ليس الموهبة بل الاتجاه: الشاب الذي يختار مهارة واحدة ويحمي لها ساعتين في اليوم ويجد شخصًا أكبر منه يسأله بصراحة، سيقطع في سنة واحدة مسافة أكبر من شخص أذكى ينتظر الخطة المثالية."
    ],
    grammar: "الماضي التام (past perfect): had + التصريف الثالث، ويُستعمل لفعل حدث قبل فعل آخر في الماضي: By the time the exam started, she had finished. والماضي التام المستمر (past perfect continuous): had been + الفعل مع ing، لحدث كان مستمرًا حين وقع شيء آخر: He had been studying when the light went out. البسيط يركّز على النتيجة والمستمر على النشاط. مع before و after و by the time لا يكون الماضي التام إلزاميًا لأن ترتيب الأحداث واضح.",
    functions: "طلب الأشياء (making requests): Could you...? / Would you mind + الفعل مع ing؟ / Do you think you could...? وكلما طال الطلب كان أكثر تهذيبًا. القبول: Of course / Certainly / No problem. والرفض المؤدب يحتاج سببًا قصيرًا: I am afraid I cannot, I have a class at that time. وبعد Would you mind يأتي الفعل مع ing لا المصدر."
  },
  u2: {
    reading: [
      "النكتة آلة صغيرة من جزأين: تقديم ونهاية. التقديم يبني توقعًا، والنهاية تكسره بطريقة تبقى مفهومة. إن لم تكن النهاية مفهومة فشلت النكتة، وإن جاءت كما توقعنا تمامًا فلا نكتة أصلًا.",
      "لهذا نادرًا ما تنجح النكتة في الترجمة: النهاية تعتمد عادة على معنى مزدوج أو على صوت أو على إشارة ثقافية تخص لغة واحدة. التلاعب اللفظي في الإنجليزية لا ينتقل إلى العربية دون أن يفقد آليته. الذي ينتقل هو الوضع: الجار البخيل، والامتحان المستحيل، والأم التي تعرف كل شيء.",
      "الضحك اجتماعي أيضًا: الناس يضحكون أكثر في جماعة، ويضحكون أكثر حين يسمعون غيرهم يضحك. الكوميدي لا يروي النكات فقط بل يمنح الجمهور الإذن بالضحك، والجمهور يعيد له الإذن نفسه. وعلى هذا المبدأ كان يعمل الضحك المسجّل في البرامج القديمة، وما زال يعمل.",
      "للفكاهة ثمن حين تعتمد النهاية على شخص: النكتة عن جماعة مضحكة لمن هم داخلها وجرح صغير لمن هم خارجها، والفرق ليس مسألة حساسية بل مسألة من يملك القوة في الغرفة.",
      "في الامتحان تحليل الفكاهة أسهل من أدائها: قل ما كان التوقع، وكيف كُسر، ولماذا الكسر مقبول. هذا الجواب الثلاثي يصلح لرسم كاريكاتيري كما يصلح لجملة."
    ],
    grammar: "الكلام المنقول (reported speech) للجمل الخبرية: يرجع الزمن خطوة إلى الوراء. المضارع البسيط يصبح ماضيًا بسيطًا، والماضي البسيط والمضارع التام يصبحان ماضيًا تامًا، و will تصبح would، و can تصبح could. وتتغير ظروف الزمان والمكان: now تصبح then و tomorrow تصبح the next day. الفعل say لا يأخذ مفعولًا شخصيًا، أما tell فيحتاج شخصًا: He told me that it was late.",
    functions: "الرد على الأخبار السارة: That is wonderful news / I am so pleased for you / Congratulations. والرد على الأخبار السيئة: I am sorry to hear that / That is terrible / Is there anything I can do? ومن الأدب تلطيف الخبر السيئ قبل قوله: I am afraid I have some bad news. ولا تبدأ بالنصيحة قبل الاعتراف بالخبر."
  },
  u3: {
    reading: [
      "يُرسَم التعليم عادة كسلّم، لكنه أقرب إلى بناء له ثلاثة أبواب. التعليم النظامي (formal) هو الباب ذو الجدول الزمني: مدرسة وبرنامج وشهادة في النهاية. هو ناجع لأنه منظم، ومحدود لأنه يقيس فقط ما يمكن امتحانه.",
      "التعليم غير النظامي (informal) هو كل ما تتعلمه دون خطة: من طبخ الجدة، ومن إصلاح دراجة، ومن سنة كاملة تستمع فيها إلى أغانٍ بلغة أخرى. لا أحد يشهد عليه، ولهذا يختفي من السيرة الذاتية حتى حين يفسّر معظم ما يستطيع الشخص فعله.",
      "التعليم شبه النظامي (non-formal) بينهما: منظم لكنه غير مشهود، مثل ورشة مسرح أو نادٍ للبرمجة أو درس محو أمية أو دورة إسعاف تنظمها جمعية. له مدرّس وبرنامج وليس له دبلوم، وهو غالبًا المكان الذي يكتشف فيه الطالب المادة التي فشلت المدرسة في جعلها مشوقة.",
      "للمغرب تقليد طويل في الباب الثالث: حملات محو الأمية وجمعيات القرى ومراكز الشباب علّمت مهارات لم يستطع النظام المدرسي الوصول إليها. والضعف هو الاستمرارية: ورشة تدوم ثلاثة أشهر ثم تُغلق تعلّم الحماس وتترك فراغًا.",
      "الدرس العملي للطالب ألا يختار بابًا واحدًا: الشهادة تفتح المقابلة الأولى، والنادي يمنح المشروع الحقيقي الأول، وساعات التعلم غير النظامي تمنح الثقة للكلام في تلك المقابلة. والثلاثة تعمل أفضل حين تغذي بعضها."
    ],
    grammar: "أفعال الوجوب (modals): must و have to للإلزام، و must غالبًا رأي المتكلم بينما have to قاعدة خارجية. و must not تعني المنع، أما do not have to فتعني عدم الضرورة، والفرق بينهما كبير. و should و ought to للنصيحة، و had better نصيحة أقوى تقترب من التحذير. وللماضي نستعمل had to و was allowed to لأن must لا ماضي لها.",
    functions: "طلب النصيحة: What should I do about...? / If you were me, what would you do? وتقديمها: You should... / Have you thought about...? / Why don't you...? والنصيحة بصيغة السؤال أسهل في الاستقبال. ورفض النصيحة بأدب: That is a good idea, but I have already tried it."
  },
  u4: {
    reading: [
      "قنينة الماء في المتجر تكلف دراهم قليلة، لكن الثمن لا يشمل النفط المستعمل في صناعة البلاستيك ولا الوقود المستعمل في نقلها ولا كلفة جمعها بعد رميها. يسمي الاقتصاديون هذه الكلفة الخفية الآثار الخارجية: هي حقيقية وتُدفع، لكن ليس من طرف من اشترى القنينة.",
      "التنمية المستدامة تبدأ بسؤال بسيط: من يدفع؟ التنمية التي تستهلك الماء أو التربة أو الوقود أسرع مما تعيده الطبيعة ترسل الفاتورة إلى أناس ليسوا في المتجر، غالبًا في بلد آخر، ودائمًا في وقت لاحق.",
      "المغرب مكان مناسب لرؤية المشكلة بوضوح: الماء شحيح والتساقطات غير منتظمة، فكل قرار في السقي مهم. ومشاريع الشمس والريح نمت بسرعة فخففت فاتورة استيراد الوقود وخلقت مهنًا تقنية لم تكن موجودة قبل عشرين سنة. وفي الوقت نفسه تنتج المدن نفايات أكثر مما تستطيع أنظمة الجمع استيعابه.",
      "الأركان الثلاثة المذكورة عادة هي الاقتصادي والاجتماعي والبيئي، والصعوبة أنها قد تتعارض: إغلاق مصنع ملوّث جيد للبيئة وسيئ لمئتي أسرة تعمل فيه. والخطة الجدية لا تخفي التعارض بل تسميه وتقترح انتقالًا، بتكوين ونشاط جديد ووقت.",
      "عادات الطالب المفيدة متواضعة: أصلح قبل أن تستبدل، واحمل قنينة بدل أن تشتري واحدة، وانتبه حين يخفي رقم في إعلان من يدفع. ولا شيء من هذا حل بذاته، وكلّه يغيّر ما يعتبره جيل كامل عاديًا."
    ],
    grammar: "المبني للمجهول (passive): be في الزمن المناسب + التصريف الثالث، ونستعمله حين يكون الفعل أهم من الفاعل أو حين يكون الفاعل مجهولًا: The results were published in June. ومع الأفعال الناقصة يكون النمط modal + be + التصريف الثالث، مثل Waste must be collected. ولا نضيف by + الفاعل إلا إذا كان مفيدًا.",
    functions: "التعبير عن الأسف (regret): I wish I had + التصريف الثالث، و If only + الماضي التام، للأسف على الماضي. وللأسف على الحاضر نستعمل الماضي البسيط بعد wish ونستعمل were مع كل الضمائر. وللتعبير عن عادة تزعجك: I wish people would stop... وللأسف على فعل قمت به: I should have + التصريف الثالث."
  },
  u5: {
    reading: [
      "السلطة ليست فقط حق التوقيع على وثيقة، بل أيضًا القدرة على أن تكون في الغرفة التي تُناقش فيها الوثيقة. يمكن لبلد أن يكون فيه نساء كثيرات في العمل ونساء قليلات جدًا في الغرف التي تُقرَّر فيها الميزانيات والقوانين والأولويات. والرقمان يقيسان شيئين مختلفين.",
      "يُظهر المغرب حركتين في الوقت نفسه: الجامعات تخرّج نساء أكثر من الرجال في عدة شعب، والنساء حاضرات في الطب والتعليم والهندسة والوظيفة العمومية. وفي الوقت ذاته يبقى نصيب النساء في البرلمان والمجالس المحلية ضعيفًا مقارنة بحجم السكان الذي يمثلنه. التقدم في التعليم لم يتحول إلى تقدم مماثل في القرار.",
      "يُذكر عائقان عادة: الأول الوقت، فالمرأة التي تحمل معظم أشغال البيت يبقى لديها وقت أقل للاجتماعات والسفر والعلاقات غير الرسمية التي تحوّل المسار المهني إلى موقع نفوذ. والثاني التوقع: الأسرة والمشغّل والناخب قد يقبلون امرأة مهنية ويعتبرون قيادتها أمرًا غريبًا.",
      "الإصلاح القانوني تحرك أسرع من العادة: مدونة الأسرة والدستور وعدد من القوانين القطاعية تنص على المساواة بوضوح أكبر مما كانت عليه قبل جيل، والحصص فتحت مقاعد كانت مغلقة في الواقع. والحصة ليست مساواة، لكنها قد تغيّر ما يعتبره الناس عاديًا، وهذه غالبًا الخطوة قبل المساواة.",
      "السؤال المفيد للطالب ليس هل الوضع عادل، فالجواب سهل، بل أين المنفذ القادم. النقابات الطلابية والجمعيات المحلية ولجان المؤسسة هي الغرف التي تُبنى فيها عادة الكلام أمام الناس، وهي مفتوحة الآن."
    ],
    grammar: "الشرط الثالث (conditional type 3): if + had + التصريف الثالث ثم would have + التصريف الثالث، ويصف ماضيًا مستحيل التغيير: If I had started earlier, I would have finished. ولا نضع would في جملة الشرط. و wish و if only تستعملان الصيغ نفسها: الماضي التام للأسف على الماضي والماضي البسيط لحاضر غير واقعي.",
    functions: "الشكوى المؤدبة: I am afraid I have a problem with... / I would like to complain about... وتُبنى من ثلاثة أجزاء: الحقيقة ثم الأثر ثم ما تريده. والاعتذار: I do apologize for... / Please accept my apologies، ويُستحسن أن يُضاف إصلاح: I will correct it today. وقبول الاعتذار: That is all right / No harm done."
  }
};

Object.assign(AR_UNITS, {
  u6: {
    reading: [
      "تُوصف الثقافة غالبًا كحقيبة تحملها: اللغة والطعام والموسيقى والآداب وطريقة تحية الكبير. الصورة مفيدة وناقصة: الحقيبة مغلقة ومنتهية، أما الثقافة فحوار مستمر، وكل من فيه يغيّر ما بداخله.",
      "القيم هي الجزء من الثقافة الذي يحدد ما يُعدّ سلوكًا حسنًا. في أسرة ما، النظر في عين الكبير يدل على الصدق، وفي أسرة أخرى يدل على قلة الأدب. ولا واحدة منهما مخطئة: القاعدة تنتمي إلى نظام، والزائر الذي يتجاهل النظام يُفهم خطأً حتى لو كانت كلماته صحيحة.",
      "الهوية تُبنى عند ملتقى عدة أنظمة: طالب من الدار البيضاء قد يتكلم العربية في البيت والفرنسية في الجامعة والإنجليزية على الإنترنت والأمازيغية مع الجدين، وينتقل بينها دون أن ينتبه. كل لغة تحمل طريقة في التأدب وطريقة في المزاح وطريقة في الاعتراض. وهذا ليس تشويشًا بل سعة.",
      "تظهر الصور النمطية حين يُوصف نظام من الخارج بجملة واحدة. الكتيّب السياحي يحتاج جملة قصيرة، والجملة القصيرة دائمًا خاطئة في التفاصيل. والعلاج ليس الدفاع عن الجماعة بشعار آخر، بل استبدال الجملة بحالة محددة: اسم، ومكان، وعادة لا تدخل في الصورة.",
      "التبادل الثقافي ينجح حين يستطيع الطرفان أن يكونا محددين. شراكة بين مدرستين تفشل إذا أدّت كل واحدة فولكلورها للأخرى، وتنجح حين يعمل الطلاب على المشكلة نفسها، كالماء في بلدة جافة، فيكتشفون أن افتراضاتهم لا حلولهم فقط كانت مختلفة."
    ],
    grammar: "الجمل الموصولة (relative clauses): الموصولة المُحدِّدة تعرّف أي شخص أو شيء تقصده ولا تُفصل بفواصل: The teacher who taught us has left. والموصولة غير المُحدِّدة تضيف معلومة عن شيء معروف أصلًا وتُفصل بفواصل: My teacher, who taught us, has left. ونستعمل who للأشخاص و which للأشياء و where للأماكن و whose للملكية، و that تحل محل who أو which في الجملة المُحدِّدة فقط. والفواصل تغيّر المعنى.",
    functions: "إبداء الرأي: In my view / I am convinced that / As far as I am concerned. والاتفاق: I could not agree more / You have a point there. والاختلاف المؤدب: I see your point, but... / That may be true, although... ودرجة الكتابة ترتفع حين يتبع الرأي سبب ومثال، وتنويع الافتتاحيات أفضل من تكرار I think في كل جملة."
  },
  u7: {
    reading: [
      "يُدرَّس المواطن عادة كقائمة: حقوق في جهة وواجبات في جهة. القائمة دقيقة وتخفي الجزء المهم، وهو أن الحقوق لا تصبح حقيقية إلا حين يمارسها أحد، والواجبات لا تصبح حقيقية إلا حين يختارها أحد دون رقابة.",
      "حق في ماء نظيف لا يعني كثيرًا إن لم يُبلّغ أحد عن أنبوب يسرب منذ شهر، وواجب في نظافة الحي لا يعني كثيرًا إن كان معلقًا على غرامة. بين القانون والعادة مساحة يعمل فيها المواطن أو لا يعمل، ومعظم الحياة اليومية يحدث في تلك المساحة.",
      "التطوع أوضح مثال: طالب يقضي ساعتين في الأسبوع يساعد أطفالًا أصغر في القراءة ينتج خيرًا صغيرًا وقابلًا للقياس، ويتعلم ما لا يعلّمه أي درس في التربية المدنية: أن المشكل العمومي مكوّن من مهام عادية. وهذا الطالب نفسه سينتخب ويشتكي وينخرط أو يترشح للمجلس لاحقًا بفكرة مختلفة تمامًا عن معنى هذه الكلمات.",
      "في الكلمة نفسها خطر: قد تُستعمل المواطنة لطلب عمل مجاني يجب أن يوفره مرفق عام. فالمتطوع ليس بديلًا عن ممرض أو أستاذ أو عامل نظافة، والجمعية التي تعوّض خدمة بشكل دائم علامة على أن شيئًا قُطع لا على أن المجتمع كريم.",
      "الاختبار المفيد صغير وعملي: هل يستطيع الطالب أن يذكر حقًا يستعمله كل يوم وواجبًا يؤديه دون أن يُطلب منه؟ إن جاء الجوابان بسهولة فقد وصل الدرس."
    ],
    grammar: "المصدر والاسم الفعلي (gerund and infinitive): بعض الأفعال يأخذ الفعل مع ing مثل enjoy و avoid و suggest و mind و keep و finish و practise، وبعضها يأخذ to + المصدر مثل decide و hope و promise و plan و refuse و manage. وبعضها يقبل الاثنين بمعنى مختلف: stop smoking تعني الإقلاع و stop to smoke تعني التوقف من أجل التدخين. وبعد حرف الجر يأتي الفعل مع ing دائمًا: interested in helping.",
    functions: "التعبير عن اليقين وعدمه: I am sure that / There is no doubt that لليقين، و It is likely that لليقين القوي غير المطلق، و I am not sure whether / It is possible that / I doubt that للشك. وفي الكتابة الأكاديمية يُستحسن التخفيف: The evidence suggests that. ولا تستعمل must للتعبير عن اليقين في المستقبل."
  },
  u8: {
    reading: [
      "تُفهم المنظمات الدولية أسهل إذا فصلنا ثلاثة أسئلة: من يدفع، ومن يقرر، ومن ينفذ. فالأمم المتحدة منظمة دول أعضاء: ميزانيتها من الحكومات وقراراتها بيد الحكومات، ومجلس الأمن يملك أقوى الأصوات. ووكالاتها مثل اليونيسف للطفولة والصحة العالمية للصحة وبرنامج الأغذية تنفذ البرامج في الميدان.",
      "الفجوة بين الأسئلة الثلاثة تفسر معظم الانتقادات: حكومة تدفع تستطيع أن تعطل برنامجًا لا يعجبها، وبرنامج يعتمد على تبرعات طوعية قد يكون ممتازًا في بلد وغائبًا في البلد المجاور، وقد تُمدح وكالة من أجل موظفيها وتُلام من أجل أولويات يحددها أعضاؤها، وهذا ليس الشيء نفسه.",
      "المنظمات غير الحكومية تعمل بشكل مختلف: هي خاصة، تجمع المال من الجمهور والمؤسسات، وتجيب على مجالس إدارتها. تستطيع أن تتحرك بسرعة وأن تتكلم بحرية أكبر من وكالة تخص الحكومات، لكنها تتنافس أيضًا على التمويل نفسه، وهذا قد يدفعها إلى مشاريع تبدو جيدة في الصورة.",
      "علاقة المغرب بهذه الهيئات عملية لا نظرية: تقدم الوكالات مساعدة تقنية في الماء والتعليم والإحصاءات الصحية، ويعمل مغاربة داخل هذه المؤسسات، وتتلقى جمعيات مغربية منحًا صغيرة تنفذ بها العمل. والطالب الذي يريد فهم النظام عليه أن يتابع برنامجًا واحدًا من الإعلان إلى القرية، ويلاحظ كم من الكلمات تتغير في الطريق.",
      "الامتحان لا يطلب منك الدفاع عن الأمم المتحدة أو مهاجمتها، بل وصف ما تفعله منظمة ومن تخدم وما حدودها. وهذه الأجوبة الثلاثة تصلح لأي نص يُعطى لك."
    ],
    grammar: "الأسئلة والأوامر المنقولة: السؤال المنقول يحافظ على ترتيب الجملة الخبرية: He asked me where I lived، بلا فعل مساعد وبلا علامة استفهام. والسؤال الذي جوابه نعم أو لا يأخذ if أو whether: She asked whether the report was ready. والأمر المنقول: tell + مفعول + to + المصدر: They told us to wait، والنفي told us not to move. وهناك أفعال أدق: advise و warn و remind و invite.",
    functions: "التعريف (defining) بأسلوب رسمي: X is a ... which ... / X refers to ... / By X we mean ... ويُستحسن ذكر التصنيف أولًا ثم الفرق: A fund is a sum of money kept for a purpose. والأسلوب الرسمي يتجنب الاختصارات والعامية، ويستعمل المبني للمجهول حين لا يكون الفاعل هو المهم."
  },
  u9: {
    reading: [
      "لكل تقنية أثران: الأول هو الذي في الإعلان، فالهاتف يتيح الاتصال واللقاح يمنع المرض والمضخة تقرّب الماء. والثاني هو التغير في السلوك الذي يلي، وهو عادة ما يقرر هل الأداة نافعة لنا.",
      "المال عبر الهاتف حالة واضحة: الأثر الأول أن الدفع يُرسل دون وكالة بنكية، والأثر الثاني أن تاجرًا في بلدة صغيرة يستطيع أن يسجل مبيعاته ويقترض على أساسها ويتوقف عن حمل النقود ليلًا. والأداة نفسها تسهّل أيضًا صرف مال كان مخصصًا لشيء آخر، فقد تختفي ميزانية أسرة في تحويلات صغيرة لا يلاحظها أحد.",
      "الذكاء الاصطناعي في المرحلة نفسها: أثره الأول السرعة، في التلخيص وتوليد الصور واقتراح الشيفرة. وأثره الثاني تغيّر في ما يقبل الناس تعلمه: إن كانت الأداة تكتب فقرة في ثانيتين، فالطالب الذي لم يعد يكتب الفقرات يفقد القدرة على التفكير بها، وهذه القدرة كانت هدف التمرين لا الفقرة.",
      "الطريقة الصادقة لوصف تقنية في الامتحان هي ذكر الأثرين ثم تسمية من يربح ومن يخسر. والآلة التي تستبدل مهمة لا تستبدل شخصًا في الحركة نفسها، بل تغيّر ثمن المهارة، وعلى من يملكها أن ينتقل إلى غيرها.",
      "لا شيء من هذا يدعو إلى رفض الأدوات، بل يدعو إلى طرح السؤال الثاني كل مرة: ما الذي سيغيّره هذا في سلوكي؟ السؤال رخيص ويأخذ عشر ثوان، ولا أحد تقريبًا يطرحه قبل أن تكون الأداة في الجيب."
    ],
    grammar: "المستقبل التام (future perfect): will have + التصريف الثالث، ويصف شيئًا ينتهي قبل لحظة في المستقبل: By 2030 the clinic will have treated ten thousand patients. ونستعمل معه by و by the time لا until، فـ by June تعني قبل يونيو و until June تعني إلى غاية يونيو. والصيغة المستمرة will have been + ing للمدة: By next year he will have been working here for a decade.",
    functions: "التعبير عن عدم الفهم وطلب التوضيح: I am sorry, I did not quite catch that / I am not sure I follow / Could you say that again? ولطلب تعريف: What do you mean by...? وللتأكد من فهمك: So, do you mean that...? ولطلب مثال: Could you give an example of that? ولا تتظاهر بالفهم، فسؤال واحد يوفر عشر دقائق من الالتباس."
  },
  u10: {
    reading: [
      "هجرة الأدمغة هي مغادرة أشخاص ذوي تكوين عالٍ للبلد الذي دفع ثمن تكوينهم. فالطبيبة التي تدرس في الرباط وتعمل في مستشفى بلد آخر تأخذ معها عشر سنوات من الاستثمار العمومي، والبلد الذي يستقبلها يستقبلها مجانًا.",
      "الحجة المعتادة تتوقف هنا وتتوقف مبكرًا: الهجرة ترسل المال أيضًا. فتحويلات المغاربة في الخارج من أكبر مصادر العملة الصعبة في الاقتصاد، وتدعم الأسر مباشرة دون وسيط. والحركة نفسها التي تُخرج ممرضة تدفع تكاليف دراسة أخ.",
      "المفارقة الثانية أن النزيف غير موزع بالتساوي: هو أثقل في الصحة والهندسة والمعلوماتية، وفي هذه الميادين أثقل بين الأكثر خبرة. فمستشفى يفقد طبيبَي تخدير لا يفقد موظفين بل خدمة لا تُعوَّض في شهر.",
      "جرّبت البلدان ثلاثة أجوبة: الأول أن تجعل البقاء أكثر جذبًا بتجهيزات أفضل وترقية أوضح وأجر يسمح للأسرة بالعيش، والثاني أن تقبل الحركة وتنظمها باتفاقات تتيح المغادرة والعودة دون فقدان المكان وبشبكات للجالية تعلّم وتستثمر وتوجّه من بعيد، والثالث أن تكوّن أكثر مما تحتاج، وهذا لا ينجح إلا إن كان التكوين رخيصًا فعلًا والخسارة مخططة لا متحملة.",
      "بالنسبة لطالب يخطط للمغادرة، لا شيء من هذا اتهام أخلاقي بل وصف لمقايضة. والسؤال المفيد هو ما الذي يجعل العودة ممكنة بعد خمس سنوات: شهادة معترف بها، وشبكة علاقات حيّة، ومشروع واحد ملموس ينتظر. وبدون هذه الثلاثة تبقى تذكرة العودة أمنية."
    ],
    grammar: "روابط السبب والنتيجة والغرض والتنازل: السبب because و since و as و because of و due to، و because تأخذ جملة و because of تأخذ اسمًا. النتيجة so و therefore و as a result و consequently. الغرض to و in order to و so that، و so that تأخذ جملة. والتنازل although و even though و though و despite و in spite of و however، و although تأخذ جملة و despite اسمًا أو فعلًا مع ing. ولا تكتب despite of أبدًا.",
    functions: "السبب والنتيجة في الكتابة: اذكر السبب ثم النتيجة إلا إذا أردت التأكيد فابدأ بالنتيجة، ونوّع الروابط ولا تكرر because في كل جملة، وميّز بين الأثر الفوري والأثر البعيد بـ in the short term و in the long run. والسلسلة السببية الواضحة، أ يؤدي إلى ب وب يؤدي إلى ج، هي أقوى فقرة في مقال حجاجي."
  }
});

/* Arabic translation of the three exam passages, keyed by paper title. */
const AR_EXAMS = {
  'Practice paper 1 - Reading and writing': [
    "بالنسبة لكثير من الطلاب، الشهر الأخير قبل البكالوريا هو أصعب فترة في السنة. فالعمل لم يعد جديدًا، والصعوبة هي الاحتفاظ به كله في الذهن. وقد بدأ مدرسون في عدة مدارس يغيّرون طريقة تحضير دروسهم، والنتائج مشجعة.",
    "التغيير الأول هو المراجعة القصيرة والمنتظمة: بدل جلسة طويلة يوم السبت، يعمل الطلاب عشرين دقيقة في اليوم، خمسة أيام في الأسبوع. عشرون دقيقة سهلة الحماية: تتسع بين مهمتين وأقصر من أن يؤجلها أحد. والجلسة اليومية تجعل ملاحظة ما لم يتضح أسهل، لأن الثغرة تظهر في اليوم نفسه لا بعد ثلاثة أسابيع.",
    "التغيير الثاني هو الاسترجاع النشط. إعادة قراءة الدرس تبدو مفيدة، لكنها تبني الألفة لا الذاكرة. الطالب الذي يغلق الكتاب ويحاول كتابة ما يتذكره يكتشف بسرعة أين الثغرات. وصفحة مكتوبة من الذاكرة أفضل من خمس صفحات مقروءة والكتاب مفتوح.",
    "التغيير الثالث هو الكلام. اللغة التي تُتعلم بالعين فقط تبقى ضعيفة. وحين ينطق الطلاب الجمل بصوت عال، ولو وحدهم في غرفة، يسمعون أخطاءهم ويصححونها. وبعض المدرسين يطلبون الآن دقيقتين من التدريب الشفهي في بداية كل درس، ويقولون إن التحسن يظهر في الكتابة أيضًا.",
    "لا شيء من هذا يحتاج مالًا أو تجهيزات، بل يحتاج جدولًا وقليلًا من الصدق بشأن ما تعلمته وما لم تتعلمه."
  ],
  'Practice paper 2 - Reading and writing': [
    "في جنوب المغرب، كان الماء يُدار دائمًا بالاتفاق لا بالآلات. الخطارة نفق يُحفر بانحدار لطيف ينقل الماء الجوفي من سفح جبل إلى الحقول. وبعض هذه الأنفاق يمتد كيلومترات ويبلغ عمره أكثر من خمس مئة سنة. بناها وأصلحها الأسر التي تستعملها، وكان توزيع الماء محددًا بالعادة: بالدور، بالساعة، بالحقل.",
    "حين وصلت المضخات فقد الاتفاق قوته. فالمضخة تأخذ الماء حين يقرر صاحبها لا حين يحين الدور، وتستطيع أن تفرغ مصدرًا مشتركًا في موسم واحد. جفّت خطارات كثيرة، وهاجر إلى المدن الشباب الذين كانوا سيصلحونها. والذي اختفى ليس الماء فقط بل عادة القرار المشترك.",
    "في قرى قليلة حاولت جمعية إعادة النظام. والعمل غير لامع: تنظيف نفق، وإصلاح بئر، وقياس التدفق، وكتابة الأدوار على لوحة يقرؤها الجميع. والمال يأتي بمبالغ صغيرة من الأعضاء ومن منحة إقليمية. السنة الأولى لا تعطي حصادًا، والسنة الثانية تعطي ماء قليلًا وجدلًا كبيرًا حول من يستحقه.",
    "وهذا الجدل هو المقصود. فجماعة تستطيع أن تختلف في الماء وتكتب قاعدة تبقى أقوى من جماعة تنتظر أنبوبًا. النظام القديم كان يعمل لأنه مفهوم من كل من يعتمد عليه، ولأن خرق القاعدة كان يُرى من طرف الجار.",
    "لا شيء من هذا يعوّض التزويد الحديث: القرية تحتاج مستوصفًا بالماء الجاري ومدرسة بالصنابير. لكن الخطارة المُصلَحة تفعل ما لا يفعله الأنبوب: تجعل المورد مرئيًا، وتُبقي القرار في القرية."
  ],
  'Practice paper 3 - Reading and writing': [
    "تفتح مكتبة الحي القديم أبوابها في الرابعة بعد الزوال لأن ذلك وقت انتهاء عمل المتطوع الذي يحمل المفتاح. فيها غرفتان ومروحة سقفية ونحو تسع مئة كتاب، معظمها مُهدى. في اليوم الجيد يمر منها ثلاثون طفلًا، وفي اليوم السيئ أربعة.",
    "الجمعية التي تديرها أسسها خمسة طلاب سابقين من المدرسة الابتدائية نفسها. لم يكن لديهم مال ولا خطة تتجاوز الشهر الأول، لكن كانت لديهم عادة: كلهم استعملوا غرفة مشابهة في العاشرة من عمرهم، وتذكروا الرجل الذي كان يديرها. لم يستطع أحد منهم ذكر شهاداته، وكلهم يستطيعون ذكر ما كان يفعله يوم الثلاثاء.",
    "إدارة مكتبة هي في معظمها إدارة لا يصوّرها أحد: الكتب تُوسم وتُسجل وتُصلح، وأحيانًا تُستعاد من بيت عاشت فيه سنة. وجدول المداومة يُكتب ويُعاد كتابته حين يجد أحدهم عملًا. وقد تعلمت الجمعية أن تُبقي القواعد قصيرة: ثلاثة كتب في المرة، أسبوعان، ولا قلم في قاعة القراءة.",
    "النتائج صعبة القياس وسهلة الرؤية: طفلة جاءت في السابعة لتنظر إلى الصور تساعد الآن أطفالًا أصغر في إيجاد الكتب. ومتطوعان نجحا في البكالوريا وبقيا. والحضور يرتفع في الأسبوعين السابقين لامتحانات المدرسة وينهار في الصيف، وقد توقفت الجمعية عن اعتباره فشلًا وأصبحت تعتبره موسمًا.",
    "الدرس ليس أن التطوع يعوّض مكتبة عمومية، بل أن الخدمة تعيش حين يديرها من يستعملونها أيضًا، وأن أصغر نسخة من فكرة جيدة، مكررة كل ثلاثاء لأحد عشر عامًا، تساوي أكثر من نسخة كبيرة تُفتح مرة ثم تُغلق."
  ]
};

/* Arabic for the three writing prompts. */
const AR_EXAM_PROMPTS = {
  'Practice paper 1 - Reading and writing': "مهمة الكتابة: تحضّر مجلة مدرستك مقالًا عن كيفية مراجعة الطلاب للبكالوريا. اكتب مقالًا (نحو 180 كلمة) تعبّر فيه عن رأيك في أفضل طريقة للمراجعة، مع سببين على الأقل ومثال من تجربتك الشخصية.",
  'Practice paper 2 - Reading and writing': "مهمة الكتابة: تحضّر صحيفة جهوية صفحة عن الماء في منطقتك. اكتب مقالًا (نحو 180 كلمة) تصف فيه مشكلًا واحدًا متعلقًا بالماء، وتشرح أسبابه، وتقترح حلًا يشارك فيه من يستعملون الماء.",
  'Practice paper 3 - Reading and writing': "مهمة الكتابة: تريد مجلة مدرستك مقالًا عن مشروع محلي صغير ينجح. اكتب المقال (نحو 180 كلمة): صف المشروع، واشرح لماذا ينجح، وقل ما يمكن لمدرستك أن تتعلمه منه."
};

/* Arabic one-liners for the unit practice explanations, in the same order as u.practice. */
const AR_UNIT_WHY = {
  u1: ["الماضي التام: التمرين أُنجز قبل فعل ماضٍ آخر، فنستعمل had + التصريف الثالث.",
       "الماضي التام المستمر: نشاط كان جاريًا حتى لحظة ماضية، had been + الفعل مع ing.",
       "قبل لحظة ماضية مع never نستعمل had never + التصريف الثالث.",
       "الصمود (resilience) هو القدرة على المتابعة بعد الصعوبة.",
       "Would you mind + الفعل مع ing هو أرقى صيغ الطلب بين هذه الاختيارات.",
       "النص يذكر الوجهين: تعلم سريع مع الأقران وضغط محتمل منهم."],
  u2: ["الكلام المنقول: last week تصبح the week before والزمن يرجع إلى الماضي التام.",
       "tell تحتاج مفعولًا شخصيًا: he told me that، أما say فلا.",
       "will تصبح would في الكلام المنقول.",
       "pun تلاعب بمعنيين لكلمة واحدة أو بصوتين متشابهين.",
       "الرد على خبر سيئ يبدأ بالاعتراف: I am sorry to hear that.",
       "الضحك المسجّل يمنح الجمهور الإذن بالضحك، وهذا مبدأ اجتماعي."],
  u3: ["عدم الضرورة: do not have to. أما must not فتعني المنع.",
       "التدخين داخل المبنى ممنوع: must not.",
       "must لا ماضي لها، فنستعمل had to.",
       "dropout هو من يترك الدراسة قبل إتمامها.",
       "السؤال بصيغة Have you thought about... اقتراح لطيف لا أمر.",
       "التعليم شبه النظامي منظم لكنه غير مشهود بشهادة."],
  u4: ["المبني للمجهول مع الأفعال الناقصة: modal + be + التصريف الثالث.",
       "المبني للمجهول في المضارع البسيط: is visited.",
       "الأسف على الماضي: wish + had + التصريف الثالث.",
       "الأسف على الحاضر: wish + الماضي البسيط.",
       "trade-off مقايضة بين أمرين لا يمكن الحصول عليهما كاملين.",
       "scarce يعني غير متوفر بكميات كبيرة."],
  u5: ["الشرط الثالث: if + had + التصريف الثالث.",
       "wish عن الحاضر يأخذ الماضي البسيط، و were مع كل الضمائر.",
       "نتيجة الشرط الثالث: would have + التصريف الثالث.",
       "stereotype صورة نمطية ثابتة عن جماعة كاملة.",
       "الشكوى المؤدبة تبدأ بـ I am afraid ثم الحقيقة.",
       "الحصة ليست مساواة، لكنها تغيّر ما يعتبره الناس عاديًا."],
  u6: ["الملكية تأخذ whose.",
       "الجملة غير المُحدِّدة عن شخص تأخذ who ولا تقبل that مع الفواصل.",
       "المكان يأخذ where.",
       "prejudice حكم مسبق دون معرفة.",
       "الاعتراض المؤدب: تسليم جزئي ثم اختلاف.",
       "الصورة النمطية تظهر حين يوصف نظام من الخارج بجملة واحدة."],
  u7: ["suggest يأخذ الفعل مع ing.",
       "decide يأخذ to + المصدر.",
       "بعد حرف الجر يأتي الفعل مع ing دائمًا.",
       "accountability هي مسؤولية المرء عن قراراته.",
       "I am not sure whether تعبير عن الشك لا عن اليقين.",
       "المواطنة قد تُستعمل لتعويض خدمة عمومية بعمل مجاني."],
  u8: ["السؤال المنقول: الزمن يرجع خطوة، وترتيب الجملة يبقى خبريًا.",
       "السؤال المغلق يأخذ whether أو if.",
       "الأمر المنقول: tell + مفعول + to + المصدر.",
       "mandate هو التفويض الرسمي للعمل.",
       "التعريف الرسمي: التصنيف أولًا ثم الفرق، وبلا اختصارات.",
       "البرامج القائمة على التبرعات قد تكون ممتازة هنا وغائبة هناك."],
  u9: ["المستقبل التام: will have + التصريف الثالث لما ينتهي قبل لحظة مستقبلية.",
       "المدة إلى لحظة مستقبلية: will have been + الفعل مع ing.",
       "النفي: will not have + التصريف الثالث.",
       "الفجوة الرقمية هي الفرق في الوصول إلى التقنية.",
       "التأكد من الفهم: So, do you mean...?",
       "الآلة تغيّر ثمن المهارة ولا تستبدل الشخص في اللحظة نفسها."],
  u10:["بعد because of يأتي اسم، وبعد because تأتي جملة.",
       "بعد although تأتي جملة، وبعد despite اسم أو فعل مع ing.",
       "الغرض مع جملة كاملة: so that.",
       "التحويلات المالية من المهاجرين تسمى remittances.",
       "as a result تقدم النتيجة لا السبب.",
       "الهجرة تُوصف في النص كمقايضة لا كخيانة."]
};

/* Arabic one-liners for the general bank, in the same order as BANK. */
const AR_BANK_WHY = [
  "الماضي التام: الفعل وقع قبل لحظة ماضية أخرى.",
  "الماضي التام المستمر: مدة نشاط استمرت إلى لحظة ماضية.",
  "المبني للمجهول في الماضي البسيط: were posted.",
  "مع الأفعال الناقصة: modal + be + التصريف الثالث.",
  "الشرط الثالث: if + had + التصريف الثالث.",
  "الشرط الثاني للنصيحة: were مع كل الضمائر.",
  "الأسف على الماضي: wish + had + التصريف الثالث.",
  "السؤال المنقول: الزمن يرجع خطوة إلى الوراء.",
  "الأمر المنقول: tell + مفعول + to + المصدر.",
  "عدم الضرورة: do not have to، وليس المنع.",
  "السماح في الماضي: were not allowed to.",
  "المستقبل التام: will have + التصريف الثالث.",
  "المكان يأخذ where.",
  "الجملة غير المُحدِّدة عن شيء تأخذ which.",
  "الفعل enjoy يأخذ الفعل مع ing.",
  "الفعل manage يأخذ to + المصدر.",
  "بعد حرف الجر يأتي الفعل مع ing.",
  "بعد despite يأتي اسم أو فعل مع ing.",
  "الغرض مع جملة كاملة: so that.",
  "so تقدم النتيجة لا السبب.",
  "since مع نقطة البداية، و for مع المدة.",
  "neither تقترن بـ nor.",
  "التلازم اللفظي: make a decision.",
  "التلازم اللفظي: make an effort.",
  "التلازم اللفظي: make progress.",
  "success هي الاسم، و successful هي الصفة.",
  "careful تعني منتبه، و careless عكسها.",
  "generate تعني يُنتج.",
  "reluctant تعني غير راغب.",
  "عكس scarce هو abundant، أي متوفر بكثرة.",
  "synonym تعني مُرادف.",
  "السابقة mis- تعني خطأً، كما في mistake.",
  "اللاحقة -less تعني بلا.",
  "hand in تعني يُسلّم العمل.",
  "put off تعني يؤجل.",
  "give up تعني يتوقف عن المحاولة.",
  "expert هو الخبير في مجاله.",
  "Nevertheless تعني however، أي في المقابل.",
  "As a result تقدم النتيجة.",
  "deadline هو آخر أجل لتسليم العمل.",
  "evidence هي الأدلة التي تدعم الرأي.",
  "summarise تعني التلخيص في نقاط قصيرة.",
  "الرفض المؤدب: I am afraid ثم سبب قصير.",
  "Shall I...? صيغة عرض المساعدة.",
  "الخبر السار يستدعي ردًا إيجابيًا: That is wonderful news.",
  "الأسف على الماضي: wish + التصريف الثالث.",
  "الشكوى الرسمية: I would like to complain about...",
  "الاعتذار الكامل يحتوي إصلاحًا: I will correct it today.",
  "had better نصيحة قوية تقترب من التحذير.",
  "Not at all هي القبول بعد Would you mind.",
  "As far as I am concerned صيغة رسمية لإبداء الرأي.",
  "There is no doubt that تعبير عن اليقين التام.",
  "What do you mean by...? طلب توضيح.",
  "In other words إعادة صياغة الفكرة بوضوح.",
  "التعريف الرسمي: التصنيف ثم الفرق، بلا عامية.",
  "For instance تقدم مثالًا.",
  "التسليم قبل الاختلاف: That may be true, but...",
  "I am not sure I follow تعني لم أفهم.",
  "افتتاح البريد الرسمي: Dear ثم الاسم.",
  "with regard to افتتاح رسمي يذكر الموضوع.",
  "Why don't we...? اقتراح مؤدب.",
  "I would rather not رفض مؤدب."
];


/* Arabic explanations keyed by the question text itself (normalised: lower case, blanks kept),
   so reordering or editing the bank can never mispair a rule with a question. */
const AR_WHY = {
  "by the time we arrived the film blank": "الماضي التام: الفعل وقع قبل لحظة ماضية أخرى.",
  "she blank in the same office for six years when she resigned": "الماضي التام المستمر: مدة نشاط استمرت إلى لحظة ماضية.",
  "the letters blank yesterday morning": "المبني للمجهول في الماضي البسيط: were posted.",
  "the results blank before the end of the month": "مع الأفعال الناقصة: modal + be + التصريف الثالث.",
  "if i blank about the deadline i would have applied": "الشرط الثالث: if + had + التصريف الثالث.",
  "if i blank you i would ask for a second opinion": "الشرط الثاني للنصيحة: were مع كل الضمائر.",
  "i wish i blank more attention in the first term": "الأسف على الماضي: wish + had + التصريف الثالث.",
  "he asked me whether i blank the message": "السؤال المنقول: الزمن يرجع خطوة إلى الوراء.",
  "the teacher told us blank the introduction": "الأمر المنقول: tell + مفعول + to + المصدر.",
  "you blank bring an umbrella it never rains here in july": "عدم الضرورة: do not have to، وليس المنع.",
  "we blank leave the room before the invigilator said so": "السماح في الماضي: were not allowed to.",
  "by next september she blank her degree": "المستقبل التام: will have + التصريف الثالث.",
  "the village blank i grew up has changed completely": "المكان يأخذ where.",
  "the novel blank was published in 1990 is still popular": "الجملة غير المُحدِّدة عن شيء تأخذ which.",
  "she enjoys blank short stories in english": "الفعل enjoy يأخذ الفعل مع ing.",
  "they managed blank the problem before the exam": "الفعل manage يأخذ to + المصدر.",
  "i am used to blank up early for school": "بعد حرف الجر يأتي الفعل مع ing.",
  "blank the rain the match continued": "بعد despite يأتي اسم أو فعل مع ing.",
  "he studied every night blank he could pass the exam": "الغرض مع جملة كاملة: so that.",
  "the shop was closed blank we went to the market": "so تقدم النتيجة لا السبب.",
  "she has lived in fes blank 2018": "since مع نقطة البداية، و for مع المدة.",
  "neither the teacher blank the students were ready": "neither تقترن بـ nor.",
  "choose the correct collocation blank a decision": "التلازم اللفظي: make a decision.",
  "choose the correct collocation blank an effort": "التلازم اللفظي: make an effort.",
  "choose the correct collocation blank progress": "التلازم اللفظي: make progress.",
  "the noun from succeed is blank": "success هي الاسم، و successful هي الصفة.",
  "the adjective from care meaning showing attention is blank": "careful تعني منتبه، و careless عكسها.",
  "generate is closest in meaning to blank": "generate تعني يُنتج.",
  "reluctant means blank": "reluctant تعني غير راغب.",
  "the opposite of scarce is blank": "عكس scarce هو abundant، أي متوفر بكثرة.",
  "a word that means the same as another is a blank": "synonym تعني مُرادف.",
  "the prefix in misunderstand means blank": "السابقة mis- تعني خطأً، كما في mistake.",
  "the suffix in hopeless means blank": "اللاحقة -less تعني بلا.",
  "to hand in work means to blank": "hand in تعني يُسلّم العمل.",
  "to put off a meeting means to blank": "put off تعني يؤجل.",
  "to give up means to blank": "give up تعني يتوقف عن المحاولة.",
  "a person who studies a subject deeply and knows it well is an blank": "expert هو الخبير في مجاله.",
  "nevertheless is closest in meaning to blank": "Nevertheless تعني however، أي في المقابل.",
  "as a result introduces blank": "As a result تقدم النتيجة.",
  "a deadline is blank": "deadline هو آخر أجل لتسليم العمل.",
  "evidence in an argument means blank": "evidence هي الأدلة التي تدعم الرأي.",
  "to summarise means to blank": "summarise تعني التلخيص في نقاط قصيرة.",
  "a friend asks could you help me with this exercise a polite refusal with a reason is": "الرفض المؤدب: I am afraid ثم سبب قصير.",
  "which sentence offers to help": "Shall I...? صيغة عرض المساعدة.",
  "your friend says i got the scholarship the best response is": "الخبر السار يستدعي ردًا إيجابيًا: That is wonderful news.",
  "which sentence expresses regret": "الأسف على الماضي: wish + التصريف الثالث.",
  "which sentence is a formal complaint": "الشكوى الرسمية: I would like to complain about...",
  "which sentence apologises and offers a repair": "الاعتذار الكامل يحتوي إصلاحًا: I will correct it today.",
  "you had better see a doctor this expresses blank": "had better نصيحة قوية تقترب من التحذير.",
  "would you mind closing the door the correct answer is": "Not at all هي القبول بعد Would you mind.",
  "as far as i am concerned introduces blank": "As far as I am concerned صيغة رسمية لإبداء الرأي.",
  "which sentence expresses certainty": "There is no doubt that تعبير عن اليقين التام.",
  "which sentence asks for clarification": "What do you mean by...? طلب توضيح.",
  "in other words is used to blank": "In other words إعادة صياغة الفكرة بوضوح.",
  "which is the most formal way to define something": "التعريف الرسمي: التصنيف ثم الفرق، بلا عامية.",
  "which sentence gives an example": "For instance تقدم مثالًا.",
  "which sentence concedes a point before disagreeing": "التسليم قبل الاختلاف: That may be true, but...",
  "i am not sure i follow this means blank": "I am not sure I follow تعني لم أفهم.",
  "which opener suits a formal email to a school director": "افتتاح البريد الرسمي: Dear ثم الاسم.",
  "i am writing with regard to your advertisement this is blank": "with regard to افتتاح رسمي يذكر الموضوع.",
  "which sentence offers a suggestion politely": "Why don't we...? اقتراح مؤدب.",
  "i would rather not if you do not mind this is blank": "I would rather not رفض مؤدب.",
};

Object.assign(AR_WHY, {
  "i blank my homework two hours ago": "two hours ago تحدد زمنًا ماضيًا منتهيًا، فنستعمل الماضي البسيط.",
  "she blank in marrakech since 2020": "since تشير إلى فترة مستمرة إلى الآن: المضارع التام.",
  "the bridge blank in 1998": "الفعل أهم من الفاعل والزمن ماضٍ: المبني للمجهول was built.",
  "if i blank you i would accept the offer": "الشرط الثاني للنصيحة: were مع كل الضمائر.",
  "if she had studied she blank the exam": "الشرط الثالث: would have + التصريف الثالث.",
  "he asked me where i blank": "السؤال المنقول: الزمن يرجع خطوة وترتيب الجملة خبري.",
  "you blank bring a pen the school gives you one": "غير ضروري: do not have to، وليس ممنوعًا.",
  "the forms blank before friday": "المبني للمجهول مع الأفعال الناقصة: must be signed.",
  "she said she blank arrive the next day": "will تصبح would في الكلام المنقول.",
  "i have lived here blank three years": "for مع المدة، و since مع نقطة البداية.",
  "students who blank progress every week feel more confident": "التلازم اللفظي: make progress.",
  "the noun from decide is blank": "decide فعل، و decision اسم، و decisive صفة.",
  "choose the correct collocation blank an exam": "نقول take an exam أو sit an exam.",
  "careless is the opposite of blank": "اللاحقة -less تنفي الصفة، و -ful تضيفها.",
  "he was blank to hear the news so he called his mother": "الشطر الثاني يدل على فرح قوي: thrilled.",
  "your friend wants a polite way to disagree which fits": "الاعتراض المؤدب: تسليم ثم اختلاف.",
  "which sentence gives strong advice": "had better نصيحة قوية تقترب من التحذير.",
  "if you were me what would you do is asking for blank": "سؤال الشرط الثاني صيغة لطلب النصيحة.",
  "which opener states an opinion most formally": "In my view هي الصيغة الرسمية لإبداء الرأي.",
  "a classmate says that may be true although the evidence is thin they are blank": "تسليم ثم شك: اعتراض مؤدب."
});

/* Unit practice explanations, keyed by question text as well. */
Object.assign(AR_WHY, {
  "by the time the bell rang the students blank the whole exercise": "الماضي التام: التمرين أُنجز قبل فعل ماضٍ آخر، فنستعمل had + التصريف الثالث.",
  "she blank for two hours when the lights went out": "الماضي التام المستمر: نشاط كان جاريًا حتى لحظة ماضية، had been + الفعل مع ing.",
  "he told me he blank never blank a mountain before that day": "قبل لحظة ماضية مع never نستعمل had never + التصريف الثالث.",
  "the ability to keep going after a difficulty is blank": "الصمود (resilience) هو القدرة على المتابعة بعد الصعوبة.",
  "which is the most polite request": "Would you mind + الفعل مع ing هو أرقى صيغ الطلب بين هذه الاختيارات.",
  "in the passage the company of peers is described as blank": "النص يذكر الوجهين: تعلم سريع مع الأقران وضغط محتمل منهم.",
  "she said she blank the film the week before": "الكلام المنقول: last week تصبح the week before والزمن يرجع إلى الماضي التام.",
  "he blank me that the show had been cancelled": "tell تحتاج مفعولًا شخصيًا: he told me that، أما say فلا.",
  "i will help you she said she said she blank help me": "will تصبح would في الكلام المنقول.",
  "a play on two meanings of a word is a blank": "pun تلاعب بمعنيين لكلمة واحدة أو بصوتين متشابهين.",
  "your friend says she failed the driving test the best response is": "الرد على خبر سيئ يبدأ بالاعتراف: I am sorry to hear that.",
  "according to the passage recorded laughter in old shows worked because blank": "الضحك المسجّل يمنح الجمهور الإذن بالضحك، وهذا مبدأ اجتماعي.",
  "you blank bring a pen the school gives you one": "عدم الضرورة: do not have to. أما must not فتعني المنع.",
  "visitors blank smoke inside the building": "التدخين داخل المبنى ممنوع: must not.",
  "i blank walk to school yesterday because the bus was on strike": "must لا ماضي لها، فنستعمل had to.",
  "a student who leaves school before finishing is a blank": "dropout هو من يترك الدراسة قبل إتمامها.",
  "have you thought about the evening classes this is blank": "السؤال بصيغة Have you thought about... اقتراح لطيف لا أمر.",
  "non formal education is described as blank": "التعليم شبه النظامي منظم لكنه غير مشهود بشهادة.",
  "the bottles blank before they are transported": "المبني للمجهول مع الأفعال الناقصة: modal + be + التصريف الثالث.",
  "the old medina blank by thousands of tourists every year": "المبني للمجهول في المضارع البسيط: is visited.",
  "i wish i blank the tap when i left the house": "الأسف على الماضي: wish + had + التصريف الثالث.",
  "if only water blank cheaper to treat": "الأسف على الحاضر: wish + الماضي البسيط.",
  "a balance between two things you cannot fully have at once is a blank": "trade-off مقايضة بين أمرين لا يمكن الحصول عليهما كاملين.",
  "water that is not plentiful is blank": "scarce يعني غير متوفر بكميات كبيرة.",
  "if she blank the meeting she would have heard the decision": "الشرط الثالث: if + had + التصريف الثالث.",
  "i wish i blank more confident at the interview": "wish عن الحاضر يأخذ الماضي البسيط، و were مع كل الضمائر.",
  "if they had trained her she blank the team": "نتيجة الشرط الثالث: would have + التصريف الثالث.",
  "a fixed idea about a whole group of people is a blank": "stereotype صورة نمطية ثابتة عن جماعة كاملة.",
  "which sentence is a polite complaint": "الشكوى المؤدبة تبدأ بـ I am afraid ثم الحقيقة.",
  "the passage argues that quotas blank": "الحصة ليست مساواة، لكنها تغيّر ما يعتبره الناس عاديًا.",
  "the writer blank book we studied lives in tangier": "الملكية تأخذ whose.",
  "my uncle blank works in agadir is visiting us": "الجملة غير المُحدِّدة عن شخص تأخذ who ولا تقبل that مع الفواصل.",
  "this is the village blank my grandmother was born": "المكان يأخذ where.",
  "an opinion formed without knowledge is blank": "prejudice حكم مسبق دون معرفة.",
  "which phrase disagrees politely": "الاعتراض المؤدب: تسليم جزئي ثم اختلاف.",
  "the passage says a stereotype appears when blank": "الصورة النمطية تظهر حين يوصف نظام من الخارج بجملة واحدة.",
  "she suggested blank the meeting after lunch": "suggest يأخذ الفعل مع ing.",
  "they decided blank the broken bench themselves": "decide يأخذ to + المصدر.",
  "he is good at blank younger students": "بعد حرف الجر يأتي الفعل مع ing دائمًا.",
  "the duty to explain and accept responsibility is blank": "accountability هي مسؤولية المرء عن قراراته.",
  "which sentence expresses uncertainty": "I am not sure whether تعبير عن الشك لا عن اليقين.",
  "the writer warns that citizenship can be misused to blank": "المواطنة قد تُستعمل لتعويض خدمة عمومية بعمل مجاني.",
  "he asked me where i blank": "السؤال المنقول: الزمن يرجع خطوة، وترتيب الجملة يبقى خبريًا.",
  "she asked blank the report was ready": "السؤال المغلق يأخذ whether أو if.",
  "the officer told us blank outside": "الأمر المنقول: tell + مفعول + to + المصدر.",
  "the official authority to act is a blank": "mandate هو التفويض الرسمي للعمل.",
  "which is the most formal definition": "التعريف الرسمي: التصنيف أولًا ثم الفرق، وبلا اختصارات.",
  "according to the passage a programme that depends on voluntary contributions can blank": "البرامج القائمة على التبرعات قد تكون ممتازة هنا وغائبة هناك.",
  "by june they blank the new system": "المستقبل التام: will have + التصريف الثالث لما ينتهي قبل لحظة مستقبلية.",
  "in may she blank here for ten years": "المدة إلى لحظة مستقبلية: will have been + الفعل مع ing.",
  "we blank the report before the meeting": "النفي: will not have + التصريف الثالث.",
  "the gap between people with and without access to technology is the blank": "الفجوة الرقمية هي الفرق في الوصول إلى التقنية.",
  "which sentence checks your own understanding": "التأكد من الفهم: So, do you mean...?",
  "the passage argues that a machine that replaces a task blank": "الآلة تغيّر ثمن المهارة ولا تستبدل الشخص في اللحظة نفسها.",
  "blank the shortage of nurses the hospital reduced its service": "بعد because of يأتي اسم، وبعد because تأتي جملة.",
  "blank he had a good salary he decided to return": "بعد although تأتي جملة، وبعد despite اسم أو فعل مع ing.",
  "they offered housing blank staff would stay longer": "الغرض مع جملة كاملة: so that.",
  "money sent home by people working abroad is called blank": "التحويلات المالية من المهاجرين تسمى remittances.",
  "which sentence expresses an effect": "as a result تقدم النتيجة لا السبب.",
  "the passage describes leaving as blank": "الهجرة تُوصف في النص كمقايضة لا كخيانة.",
});

/* Arabic summaries for the Lessons tab, keyed by lesson id. */
const AR_LESSONS = {
  g1: "الماضي البسيط لفعل انتهى في زمن معروف: yesterday, last week, in 2020, two days ago. والمضارع التام حين لا يُذكر الزمن أو حين تكون النتيجة ما زالت مهمة: ever, never, just, already, yet, since, for. القاعدة العملية: إن استطعت إضافة تاريخ ماضٍ إلى الجملة فاستعمل الماضي البسيط.",
  g2: "المبني للمجهول (passive) نستعمله حين يكون الحدث أهم من الفاعل أو حين يكون الفاعل مجهولًا. الصيغة: be في الزمن المناسب + التصريف الثالث، ونضيف by + الفاعل فقط إذا كان مفيدًا.",
  g3: "الشرط الأول لاحتمال حقيقي في المستقبل: if + المضارع البسيط ثم will. والثاني لحاضر متخيل: if + الماضي البسيط ثم would. والثالث لماضٍ مستحيل: if + had + التصريف الثالث ثم would have + التصريف الثالث. ولا نضع will أو would في جملة الشرط.",
  g4: "في الكلام المنقول يرجع الزمن خطوة إلى الوراء، وتتغير ظروف الزمان والمكان: now تصبح then، و tomorrow تصبح the next day. والسؤال المنقول يحافظ على ترتيب الجملة الخبرية: He asked me where I lived.",
  v1: "الكلمة تصبح لك حين تستعملها لا حين تقرؤها. تعلّمها في تراكيب جاهزة مثل make progress و take notes، وأدخلها في بطاقات المفردات ليعيدها البرنامج قبل أن تنساها.",
  v2: "من الجذر الواحد تحصل على أربع كلمات: succeed, success, successful, successfully. تعلّم العائلة كلها لا الكلمة وحدها، وانتبه إلى تغير الكتابة مثل decide ثم decision.",
  f1: "طلب النصيحة: What should I do? / If you were me, what would you do? وتقديمها: You should... / You had better... / Have you thought about...? والنصيحة القوية تكون أحيانًا تحذيرًا.",
  f2: "إبداء الرأي: In my view / As far as I am concerned. والاتفاق: I could not agree more. والاختلاف المؤدب: I see your point, but... / That may be true, although... والرأي يتبع دائمًا بسبب ومثال.",
  m1: "لا نقول I am agree لأن agree فعل لا صفة: الصواب I agree with you. أما الصفات مثل afraid و interested و married فتحتاج فعل be.",
  m2: "العمر والحالات مثل الجوع والعطش والبرد تأخذ فعل be لا have: I am twenty years old، I am hungry. ونستعمل have للملكية والتجارب.",
  m3: "كلمات مثل information و advice و furniture و news لا تأخذ s في الإنجليزية. ولعدّها نستعمل عبارة: a piece of information، two pieces of advice.",
  m4: "بعض الأفعال لا تأخذ حرف جر: explain something to somebody، discuss the problem، answer the question. وبعض الصفات تلزمها: married to، depend on، interested in، good at.",
  m5: "since مع نقطة البداية، for مع المدة، ago بعد المدة مع الماضي البسيط، و during قبل اسم لا قبل عدد.",
  m6: "احترس من الكلمات المتشابهة مع الفرنسية: actually تعني في الواقع لا حاليًا، و attend تعني يحضر لا يساعد، و sensible تعني عقلاني، و library مكتبة لا محل بيع الكتب.",
  m7: "السؤال المباشر يقلب الفاعل والمساعد: Where does he live? والسؤال المنقول لا: He asked where he lived. وظرف التكرار يأتي قبل الفعل الرئيسي وبعد be.",
  m8: "although و because و so that تأخذ جملة كاملة، أما despite و because of فتأخذان اسمًا أو فعلًا مع ing. ولا تكتب despite of أبدًا، ولا تبدأ جملة في الامتحان بـ And أو But."
};

/* Arabic for the listening and speaking sentences, keyed by sentence id. */
const AR_AUDIO = {
  l1: "الامتحان يبدأ في التاسعة، فكن في المدرسة على الساعة الثامنة والنصف.",
  l2: "راجعت القواعد بالفعل، لكن ما زلت أحتاج إلى التدرب على الكتابة.",
  l3: "إن قرأت عشرين دقيقة كل يوم فستنمو مفرداتك بسرعة.",
  l4: "طلب منا الأستاذ تسليم المقال قبل يوم الجمعة.",
  l5: "هل يمكنك أن تشرح الفرق بين since و for؟",
  l6: "قالت إنها سترسل الملاحظات في اليوم التالي.",
  l7: "نُشرت النتائج على موقع المدرسة الأسبوع الماضي.",
  l8: "من الأفضل أن تأخذ قنينة ماء إلى قاعة الامتحان.",
  l9: "لست متأكدًا أنني أوافق، مع أنني أفهم وجهة نظرك.",
  l10: "معظم الطلاب يجدون ورقة الاستماع أصعب من ورقة القراءة.",
  l11: "الخطارة تنقل الماء من الجبل إلى الحقول.",
  l12: "لو تحركت المدينة أبكر لكان النهر قد تعافى.",
  l13: "قالت إنها سلّمت مهمة الكتابة بالفعل.",
  l14: "يجب فرز النفايات قبل جمعها.",
  l15: "هل تمانع في شرح تلك النقطة مرة أخرى؟",
  l16: "قبل يونيو القادم ستكون الجمعية قد أصلحت ثلاثة أنفاق.",
  l17: "مع أن الأجر أعلى في الخارج فقد قرر أن يعود.",
  l18: "التقرير كتبه فريق من المنطقة.",
  l19: "أتمنى لو كنت قد اخترت التكوين المهني.",
  l20: "الوكالة تموّلها الدول الأعضاء لا المتبرعون الخواص.",
  s1: "درست الإنجليزية ثلاث سنوات.",
  s2: "لو كان لدي وقت أكثر لقرأت كتبًا أكثر بالإنجليزية.",
  s3: "أُعطينا الواجب يوم الاثنين.",
  s4: "هل يمكنك إعادة السؤال من فضلك؟",
  s5: "في رأيي، تعلم لغة يحتاج إلى صبر.",
  s6: "أخبرتني أنها أنهت المشروع بالفعل.",
  s7: "أتطلع إلى العطلة الصيفية.",
  s8: "يجب أن تراجع قليلًا كل يوم بدل كل شيء مرة واحدة.",
  s9: "كان الفيلم مملًا إلى درجة أنني نمت.",
  s10: "شكرًا على شرح ذلك مرة أخرى.",
  s11: "في رأيي يجب أن يدير الماء من يستعملونه.",
  s12: "المشكل أن لا أحد يبلّغ عن الأنبوب الذي يسرب.",
  s13: "لو كنت أعرف بآخر الأجل لتقدمت بالطلب.",
  s14: "النفق، الذي عمره خمس مئة سنة، ما زال يعمل.",
  s15: "أنا آسف، لم أسمع الجزء الأخير من السؤال.",
  s16: "مع أن العمل صعب فالنتيجة مرئية.",
  s17: "قبل نهاية السنة سيكونون قد أنهوا المشروع.",
  s18: "هل يمكنك أن تشرح معنى الكلمة في هذا السياق؟",
  s19: "الحصة ليست مساواة، لكنها قد تغيّر ما يعتبره الناس عاديًا.",
  s20: "النظام يعمل لأن الجميع يفهم القاعدة.",
  lu1l1: "الشباب يتعلمون من بعضهم بسرعة لا تلحقها قاعة درس.",
  lu1l2: "حين بلغ العشرين كان قد غيّر اتجاهه مرتين.",
  lu2l1: "نهاية النكتة تعتمد على معنى مزدوج لا ينتقل بالترجمة.",
  lu2l2: "قالت لنا إنها لم تسمع تلك النكتة من قبل.",
  lu3l1: "يُمنع على الطلاب استعمال هواتفهم أثناء الامتحان.",
  lu3l2: "لا تحتاج إلى شراء الكتاب، فهو على الإنترنت.",
  lu4l1: "يجب فرز النفايات قبل جمعها.",
  lu4l2: "لو تحرك المجلس أبكر لكان النهر قد تعافى.",
  lu5l1: "لو لم يتغير القانون لما ترشحت للمجلس.",
  lu5l2: "النساء ما زلن غير ممثلات بما يكفي في اتخاذ القرار.",
  lu6l1: "المهرجان، الذي يقام في ماي، يجذب زوارًا كثيرين.",
  lu6l2: "القاعدة تنتمي إلى نظام، ومن يتجاهلها يُفهم خطأً.",
  lu7l1: "بلّغ عن عمود الإنارة المعطّل يوم الاثنين.",
  lu7l2: "التطوع يعلّم الصبر، وهذا ما لا يعلّمه أي درس.",
  lu8l1: "سألت الوكالة إن كان التمويل قد تمت الموافقة عليه.",
  lu8l2: "طلب المسؤول من المتطوعين التسجيل عند البوابة.",
  lu9l1: "قبل يونيو القادم سيكون المستوصف قد عالج عشرة آلاف مريض.",
  lu9l2: "الجهاز يقيس الرطوبة ويرسل المعطيات كل ساعة.",
  lu10l1: "كثير من الممرضين يغادرون بسبب ظروف العمل.",
  lu10l2: "مع أن الأجر أعلى في الخارج فقد قرر أن يعود.",
  su1s1: "من مزايا أن تكون شابًا أن لديك وقتًا لتعيد المحاولة.",
  su1s2: "أتمنى لو كنت قد أخذت المبادرة أبكر.",
  su2s1: "الفكاهة تعمل حين يُكسَر التوقع بطريقة مفهومة.",
  su2s2: "قد يكون ذلك مضحكًا، وإن كان يتوقف على من يسمع.",
  su3s1: "لو كنت مكانك لسألت عن دروس المساء.",
  su3s2: "التعليم شبه النظامي منظم لكنه غير مشهود بشهادة.",
  su4s1: "ثمن القنينة لا يشمل من يدفع الثمن لاحقًا.",
  su4s2: "أتمنى لو حافظنا على الأشجار القديمة في الساحة.",
  su5s1: "أنا آسف، الغرفة لم تُنظّف قبل وصولنا.",
  su5s2: "أتمنى لو كان عدد أكبر من النساء في الغرفة.",
  su6s1: "في رأيي، اللغة جزء من هوية الشخص.",
  su6s2: "قد يكون ذلك صحيحًا، وإن كانت الأدلة ضعيفة.",
  su7s1: "لست متأكدًا إن كانت الجمعية تجتمع يوم السبت.",
  su7s2: "من المرجح أن ينضم طلاب أكثر هذه السنة.",
  su8s1: "المتبرع بلد أو مؤسسة تقدّم التمويل.",
  su8s2: "أنا آسف، لم أسمع ذلك جيدًا.",
  su9s1: "إذن هل تعني أن الأداة تغيّر ما يقبل الناس تعلمه؟",
  su9s2: "في رأيي الأثر الثاني أهم من الأول.",
  su10s1: "الهجرة مقايضة لا خيانة.",
  su10s2: "السياسة الواقعية هي تنظيم الحركة لا إيقافها."
};

/* Arabic for the unit reading comprehension explanations, in reading-question order. */
const AR_READ_WHY = [
  "الفقرة تعطي جوابين وتقول إن الاثنين صحيحان: الطاقة والضغط.",
  "الفقرة الثانية تربط العمل الأول بمرونة الدماغ في هذا العمر.",
  "النص يقول إن الرفقة نفسها قد تتحول إلى ضغط والخوف من أن تكون مختلفًا.",
  "كثير من الطلاب يحملون أمل أسرة كاملة، فالرسوب يصبح رسوبًا للجميع.",
  "الفقرة الأخيرة تذكر الاتجاه: مهارة واحدة وساعتان محميتان وشخص أكبر يسأله.",
  "المزايا تُوصف بأنها تذوب إن لم تُستعمل باتجاه واضح.",
  "الفقرة الأولى تسمي التقديم والنهاية.",
  "النهاية تعتمد على معنى مزدوج أو صوت أو إشارة ثقافية.",
  "الذي ينتقل هو الوضع لا التلاعب اللفظي.",
  "الناس يضحكون أكثر في جماعة، والضحك يمنح الإذن بالضحك.",
  "النكتة عن جماعة تجرح من هم خارجها، والمسألة مسألة قوة.",
  "الفقرة الأخيرة تقترح: التوقع، ثم الكسر، ثم سبب قبوله.",
  "التعليم النظامي ناجع لأنه منظم ومحدود لأنه يقيس ما يمكن امتحانه.",
  "لا أحد يشهد على التعليم غير النظامي، ولهذا يختفي من السيرة الذاتية.",
  "التعليم شبه النظامي منظم وله مدرّس وبرنامج، لكن بلا دبلوم.",
  "الورشة التي تُغلق بعد ثلاثة أشهر تعلّم الحماس وتترك فراغًا.",
  "الفقرة الأخيرة تنصح بعدم اختيار باب واحد لأن الثلاثة تغذي بعضها.",
  "البناء ذو الأبواب الثلاثة صورة مجازية لأنواع التعليم.",
  "الثمن لا يشمل النفط والوقود والجمع، وهذه هي الآثار الخارجية.",
  "التنمية المستدامة تبدأ بسؤال من يدفع.",
  "الماء شحيح والتساقطات غير منتظمة، فكل قرار في السقي مهم.",
  "الأركان الثلاثة قد تتعارض، والخطة الجدية تسمي التعارض.",
  "المثال في النص: إغلاق مصنع ملوّث يوظف مئتي أسرة.",
  "العادات الشخصية متواضعة لكنها تغيّر ما يعتبره الجيل عاديًا.",
  "السلطة تشمل الحضور في الغرفة التي تُتخذ فيها القرارات.",
  "الجامعات تخرّج نساء أكثر من الرجال في عدة شعب.",
  "العائقان: الوقت وأشغال البيت، والتوقع الاجتماعي من القيادة.",
  "الحصة ليست مساواة لكنها تغيّر ما يعتبره الناس عاديًا.",
  "الإصلاح القانوني تحرك أسرع من العادة.",
  "الفقرة الأخيرة تذكر النقابات الطلابية والجمعيات واللجان.",
  "الحقيبة صورة ناقصة لأن الثقافة حوار مستمر يتغير.",
  "المثال: النظر في عين الكبير يُقرأ صدقًا أو قلة أدب.",
  "كل لغة تحمل طريقة في التأدب والمزاح والاعتراض، وهذا سعة لا تشويش.",
  "العلاج استبدال الجملة العامة بحالة محددة.",
  "الشراكة تنجح حين يعمل الطرفان على المشكل نفسه فيكتشفان افتراضاتهما.",
  "القاعدة تنتمي إلى نظام، ومعناها يتوقف على النظام.",
  "الحق يصبح حقيقيًا حين يمارسه أحد، والواجب حين يُختار دون رقابة.",
  "المثال في النص: أنبوب يسرب منذ شهر لا يبلّغ عنه أحد.",
  "الطالب يتعلم أن المشكل العمومي مكوّن من مهام عادية.",
  "المتطوع ليس بديلًا عن ممرض أو أستاذ أو عامل نظافة.",
  "الاختبار: حق تستعمله كل يوم وواجب تؤديه دون أن يُطلب.",
  "المواطنة تُمارس في المساحة اليومية الصغيرة.",
  "من يدفع، ومن يقرر، ومن ينفذ.",
  "الميزانية من الحكومات والقرارات بيد الحكومات.",
  "الفجوة بين الأسئلة الثلاثة تفسر معظم الانتقادات.",
  "المنظمات غير الحكومية خاصة وتمول نفسها وتجيب على مجالسها.",
  "المنافسة على التمويل قد تدفع إلى مشاريع تبدو جيدة في الصورة.",
  "الامتحان يطلب الوصف والخدمة والحدود لا الدفاع أو الهجوم.",
  "الفقرة الأولى تذكر الأثر المعلن والأثر في السلوك.",
  "المثال: تاجر يسجل مبيعاته ويقترض على أساسها.",
  "إن كتبت الأداة الفقرة في ثانيتين يفقد الطالب القدرة على التفكير بها.",
  "الطريقة: الأثران ثم تسمية من يربح ومن يخسر.",
  "الآلة تغيّر ثمن المهارة ولا تستبدل الشخص في اللحظة نفسها.",
  "السؤال الرخيص: ما الذي سيغيّره هذا في سلوكي؟",
  "الهجرة تُعرَّف بمغادرة ذوي التكوين العالي للبلد الذي دفع تكوينهم.",
  "الحجة المعتادة تتجاهل التحويلات المالية وأثرها على الأسر.",
  "النزيف أثقل في الصحة والهندسة والمعلوماتية وبين الأكثر خبرة.",
  "الجواب الثاني يقبل الحركة وينظمها باتفاقات وشبكات للجالية.",
  "التكوين الزائد لا ينجح إلا إن كان رخيصًا والخسارة مخططة.",
  "ثلاثة أشياء تجعل العودة ممكنة: شهادة معترف بها، وشبكة حيّة، ومشروع ملموس."
];

/* Reading comprehension explanations, keyed by question text. */
Object.assign(AR_WHY, {
  "what does the first paragraph say about adults memories of being twenty": "الفقرة تعطي جوابين وتقول إن الاثنين صحيحان: الطاقة والضغط.",
  "according to the text why does a first job often teach more than a course": "الفقرة الثانية تربط العمل الأول بمرونة الدماغ في هذا العمر.",
  "what danger does the writer see in the company of peers": "النص يقول إن الرفقة نفسها قد تتحول إلى ضغط والخوف من أن تكون مختلفًا.",
  "how does the text describe the pressure on moroccan students": "كثير من الطلاب يحملون أمل أسرة كاملة، فالرسوب يصبح رسوبًا للجميع.",
  "what turns the gifts of youth into a life according to the writer": "الفقرة الأخيرة تذكر الاتجاه: مهارة واحدة وساعتان محميتان وشخص أكبر يسأله.",
  "which sentence best states the writer s view": "المزايا تُوصف بأنها تذوب إن لم تُستعمل باتجاه واضح.",
  "what are the two parts of a joke according to the text": "الفقرة الأولى تسمي التقديم والنهاية.",
  "why does a joke rarely survive translation": "النهاية تعتمد على معنى مزدوج أو صوت أو إشارة ثقافية.",
  "what can travel between languages according to the passage": "الذي ينتقل هو الوضع لا التلاعب اللفظي.",
  "what does the text say about laughter in a group": "الناس يضحكون أكثر في جماعة، والضحك يمنح الإذن بالضحك.",
  "when does humour have a cost": "النكتة عن جماعة تجرح من هم خارجها، والمسألة مسألة قوة.",
  "how does the writer suggest analysing humour in an exam": "الفقرة الأخيرة تقترح: التوقع، ثم الكسر، ثم سبب قبوله.",
  "how does the writer describe formal education": "التعليم النظامي ناجع لأنه منظم ومحدود لأنه يقيس ما يمكن امتحانه.",
  "why does informal learning disappear from a cv": "لا أحد يشهد على التعليم غير النظامي، ولهذا يختفي من السيرة الذاتية.",
  "what makes non formal education different from formal education": "التعليم شبه النظامي منظم وله مدرّس وبرنامج، لكن بلا دبلوم.",
  "what weakness does the text find in morocco s non formal tradition": "الورشة التي تُغلق بعد ثلاثة أشهر تعلّم الحماس وتترك فراغًا.",
  "what does the writer advise a student to do": "الفقرة الأخيرة تنصح بعدم اختيار باب واحد لأن الثلاثة تغذي بعضها.",
  "the building with three doors is used in the text as blank": "البناء ذو الأبواب الثلاثة صورة مجازية لأنواع التعليم.",
  "what is an externality as described in the text": "الثمن لا يشمل النفط والوقود والجمع، وهذه هي الآثار الخارجية.",
  "what question does sustainable development begin with": "التنمية المستدامة تبدأ بسؤال من يدفع.",
  "why is water a central issue in morocco according to the text": "الماء شحيح والتساقطات غير منتظمة، فكل قرار في السقي مهم.",
  "what does the text say about the three pillars": "الأركان الثلاثة قد تتعارض، والخطة الجدية تسمي التعارض.",
  "which example of a trade off does the writer give": "المثال في النص: إغلاق مصنع ملوّث يوظف مئتي أسرة.",
  "what is the writer s attitude to small personal habits": "العادات الشخصية متواضعة لكنها تغيّر ما يعتبره الجيل عاديًا.",
  "what distinction does the first paragraph make": "السلطة تشمل الحضور في الغرفة التي تُتخذ فيها القرارات.",
  "what does the text say about women graduates in morocco": "الجامعات تخرّج نساء أكثر من الرجال في عدة شعب.",
  "which two obstacles does the text name": "العائقان: الوقت وأشغال البيت، والتوقع الاجتماعي من القيادة.",
  "what does the text say about quotas": "الحصة ليست مساواة لكنها تغيّر ما يعتبره الناس عاديًا.",
  "what does the writer say has moved faster than habit": "الإصلاح القانوني تحرك أسرع من العادة.",
  "what does the writer recommend to a student": "الفقرة الأخيرة تذكر النقابات الطلابية والجمعيات واللجان.",
  "why does the writer call the suitcase image incomplete": "الحقيبة صورة ناقصة لأن الثقافة حوار مستمر يتغير.",
  "what example shows that the same behaviour can mean different things": "المثال: النظر في عين الكبير يُقرأ صدقًا أو قلة أدب.",
  "what does the writer say about a student who uses four languages": "كل لغة تحمل طريقة في التأدب والمزاح والاعتراض، وهذا سعة لا تشويش.",
  "how does the text suggest fighting a stereotype": "العلاج استبدال الجملة العامة بحالة محددة.",
  "when does a school partnership succeed according to the passage": "الشراكة تنجح حين يعمل الطرفان على المشكل نفسه فيكتشفان افتراضاتهما.",
  "which sentence best sums up the writer s view of cultural values": "القاعدة تنتمي إلى نظام، ومعناها يتوقف على النظام.",
  "what does the writer say the list of rights and duties hides": "الحق يصبح حقيقيًا حين يمارسه أحد، والواجب حين يُختار دون رقابة.",
  "which example shows a right that needs action": "المثال في النص: أنبوب يسرب منذ شهر لا يبلّغ عنه أحد.",
  "what does the student learn from volunteering according to the passage": "الطالب يتعلم أن المشكل العمومي مكوّن من مهام عادية.",
  "what risk does the writer see in the word citizenship": "المتطوع ليس بديلًا عن ممرض أو أستاذ أو عامل نظافة.",
  "what is the writer s practical test": "الاختبار: حق تستعمله كل يوم وواجب تؤديه دون أن يُطلب.",
  "the title refers to blank": "المواطنة تُمارس في المساحة اليومية الصغيرة.",
  "what three questions does the writer use to explain international organisations": "من يدفع، ومن يقرر، ومن ينفذ.",
  "what does the text say about the un budget and decisions": "الميزانية من الحكومات والقرارات بيد الحكومات.",
  "what explains most criticism of these organisations according to the passage": "الفجوة بين الأسئلة الثلاثة تفسر معظم الانتقادات.",
  "how do ngos differ from un agencies": "المنظمات غير الحكومية خاصة وتمول نفسها وتجيب على مجالسها.",
  "what risk does the writer name for ngos": "المنافسة على التمويل قد تدفع إلى مشاريع تبدو جيدة في الصورة.",
  "what does the exam question usually ask according to the last paragraph": "الامتحان يطلب الوصف والخدمة والحدود لا الدفاع أو الهجوم.",
  "what is the second effect of a technology": "الفقرة الأولى تذكر الأثر المعلن والأثر في السلوك.",
  "which second effect of mobile money does the text name": "المثال: تاجر يسجل مبيعاته ويقترض على أساسها.",
  "what does the writer say is lost when a student stops writing paragraphs": "إن كتبت الأداة الفقرة في ثانيتين يفقد الطالب القدرة على التفكير بها.",
  "how does the writer suggest describing a technology in an exam": "الطريقة: الأثران ثم تسمية من يربح ومن يخسر.",
  "what does the text say a machine replaces": "الآلة تغيّر ثمن المهارة ولا تستبدل الشخص في اللحظة نفسها.",
  "what question does the writer recommend asking": "السؤال الرخيص: ما الذي سيغيّره هذا في سلوكي؟",
  "how does the text define brain drain": "الهجرة تُعرَّف بمغادرة ذوي التكوين العالي للبلد الذي دفع تكوينهم.",
  "what does the writer say the usual argument ignores": "الحجة المعتادة تتجاهل التحويلات المالية وأثرها على الأسر.",
  "where is the drain heaviest according to the text": "النزيف أثقل في الصحة والهندسة والمعلوماتية وبين الأكثر خبرة.",
  "which of the three answers does the text describe as organising the movement": "الجواب الثاني يقبل الحركة وينظمها باتفاقات وشبكات للجالية.",
  "what condition does the text attach to training more people than needed": "التكوين الزائد لا ينجح إلا إن كان رخيصًا والخسارة مخططة.",
  "what three things would make a return possible in five years": "ثلاثة أشياء تجعل العودة ممكنة: شهادة معترف بها، وشبكة حيّة، ومشروع ملموس.",
});
