// Logged Out – A Day in Sydney · story content
// All game text lives here. The engine (game.js) turns PLACES into nodes.
window.STORY = (() => {

const MISSION = 'Should Germany follow Australia and ban social media for under-16s?';

const SCALE5 = ['Definitely yes', 'Rather yes', 'Not sure', 'Rather no', 'Definitely no'];
const SCALE4 = ['Agree', 'Partly agree', 'Partly disagree', 'Disagree'];

const FAMILIES = {
  safety:   'Safety and wellbeing',
  hooked:   'Designed to keep you hooked',
  life:     'Real-life time',
  connect:  'Connection and identity',
  works:    'Does it work?',
  resp:     'Who is responsible?',
  cope:     'Learning to cope'
};

const GLOSSARY = {
  'ban': 'a rule that says something is not allowed',
  'account': 'your personal profile on an app or website',
  'deactivated': 'switched off, so that it can no longer be used',
  'workaround': 'a clever way to get around a rule or a problem',
  'sponsor': 'a company that pays you (or gives you things) for showing its products',
  'fined': 'made to pay money as a punishment',
  'reasonable steps': 'actions that a sensible person would expect, without being perfect',
  'group chat': 'a chat with many people at the same time',
  'streak': 'a count of days in a row that you have used an app; it resets if you miss one day',
  'autoplay': 'when the next video starts by itself',
  'feed': 'the endless list of posts you scroll through',
  'symptom': 'a sign of a problem, not the problem itself',
  'lifeline': 'something that helps you survive a very difficult situation',
  'isolate': 'to cut someone off from other people',
  'age check': 'a test that proves how old you are, e.g. a face scan or an ID',
  'enforce': 'to make sure that people really follow a rule',
  'principal': 'the head teacher of a school',
  'distracted': 'not able to concentrate',
  'campaign': 'to work in an organised way to reach a political goal',
  'reading room': 'a quiet room in a library where people read and work',
  'country town': 'a small town far away from the big cities',
  'goosebumps': 'small bumps on your skin when you are cold or very moved'
};

// Each place: intro screens, two question rounds, outro, card, three star tasks, opinion.
// Option fx: +1 good question, 0 okay, -1 leading or rude. Evidence unlocks at trust >= 1.
const PLACES = [
{
  id: 'bondi', name: 'Bondi Beach', short: 'Bondi', bg: 'bg-bondi', ch: 'jordan', who: 'Jordan',
  map: { x: 868, y: 392 }, side: 'right',
  teaser: 'A surfer who lost his followers',
  intro: [
    { text: 'Bondi Beach. The surf is good today, and the promenade is full of runners, dogs and tourists. A boy with a surfboard films the waves with his phone, then stops, shrugs and puts the phone away.' },
    { pose: 1, who: 'Jordan', text: 'You\'re looking at me like you know me. Did you see my clips? No, you couldn\'t have. My [[account]]\'s gone.' },
    { text: 'This is Jordan Reyes, 15. He surfs every morning before school and used to film it for his followers.' }
  ],
  r1: { prompt: 'How do you start the interview?', opts: [
    { t: 'What happened to your account?', fx: 1, pose: 1,
      reply: 'It got [[deactivated]] in December. I had twelve thousand followers: surf clips, tips for beginners. A surf shop here in Bondi was my [[sponsor]]. Free wetsuits and fifty bucks a month for tagging them. When the account went, the deal went too.' },
    { t: 'Is surfing popular in Sydney?', fx: 0, pose: 1,
      reply: 'Mate, look around. But that\'s not why you\'re here, is it? It\'s the ban. My account got deactivated in December. Twelve thousand followers, gone. And the surf shop that paid me to tag them? Gone too.' },
    { t: 'So you think you\'re famous?', fx: -1, pose: 2,
      reply: 'Wow. Okay. No, I don\'t think I\'m famous. I thought I\'d found something I was good at. Twelve thousand people liked my clips, and a surf shop paid me to tag them. Then the account was deactivated.' }
  ]},
  r2: { prompt: 'What do you ask next?', opts: [
    { t: 'Was there anything bad about being online so much?', fx: 1, pose: 2,
      reply: 'Honestly? Yeah. I\'d post a clip and then sit there refreshing for two hours to see the likes. [[autoplay|Autoplay]], one more video, one more. Some nights it was 1 a.m. But I\'d still rather learn to stop than have someone switch it off for me.' },
    { t: 'Are you still on social media somehow?', fx: 0, pose: 1,
      reply: 'On a mate\'s account, sometimes. Everyone finds a [[workaround]]. Look, I know I scrolled way too much, sometimes until 1 a.m. But that\'s not the point.' },
    { t: 'So it was all about the money?', fx: -1, pose: 2,
      reply: 'No. It was about making something. Fine, I also scrolled way too much, sometimes until 1 a.m. Happy now?' }
  ]},
  outro: [
    { pose: 1, who: 'Jordan', text: 'Here\'s the thing. The ocean doesn\'t care how old you are. It just teaches you to read the waves. Why can\'t the internet work like that?' }
  ],
  card: { side: 'against', fam: 'connect',
    D: 'Bondi Beach is one of the most famous beaches in the world and attracts millions of tourists every year.',
    Dwhy: 'True, but it is about tourism, not about why social media matters for teenagers.',
    P: 'Social media gives teenagers a creative voice and can even be a first step into a job.',
    E: 'Jordan, 15, had 12,000 followers for his surf clips and a small deal with a surf shop. Both disappeared when his account was deactivated.',
    X: 'If teenagers are shut out completely, they lose the chance to learn to use these platforms well before it really matters.' },
  tasks: [
    { type: 'quiz', q: 'Why did the surf shop stop working with Jordan?',
      opts: ['The shop was afraid of breaking the new law by paying a 15-year-old.', 'Without the account, he could no longer show their products to his followers.', 'His followers stopped watching his clips when the ban was announced.', 'He refused to tag the shop on a friend\'s account.'],
      a: 1, ex: 'The shop paid him for tagging them in his clips. No account means no audience, so the deal ended. The law itself says nothing about shops.' },
    { type: 'gaps', title: 'Gerunds', q: 'Complete the sentences with the -ing form (gerund) of the verb in brackets.',
      items: [
        { pre: 'Instead of', verb: 'ban', post: 'apps, we should teach teenagers to use them well.', ok: ['banning'] },
        { pre: '', verb: 'scroll', post: 'for hours every night made me tired.', ok: ['scrolling'] }
      ],
      ex: 'After a preposition (instead of) we use a gerund: instead of banning. A gerund can also be the subject of a sentence: Scrolling for hours…' },
    { type: 'typed', q: 'What does Jordan admit about his own use of social media? Answer in one sentence.',
      groups: [['hour', 'late', 'night', '1 a.m', '1am', 'one a.m', 'refresh', 'scroll', 'autoplay', 'too much', 'long']],
      model: 'He admits that he often scrolled and refreshed for hours, sometimes until 1 a.m.' }
  ],
  op: { statement: '"Taking away my account took away my future."',
    agree: { pose: 1, text: 'Thanks. Maybe "future" is a big word. It took away a start. That\'s bad enough.' },
    disagree: { pose: 2, text: 'Maybe. But it\'s easy to say when your own account still exists.' } }
},
{
  id: 'parra', name: 'Parramatta', short: 'Parramatta', bg: 'bg-parramatta', ch: 'nguyen', who: 'Mrs Nguyen',
  map: { x: 118, y: 262 }, side: 'left',
  teaser: 'A mother who runs a bakery',
  intro: [
    { text: 'Parramatta, in Western Sydney, about an hour by train from the beaches. A small bakery smells of fresh bread rolls. Behind the counter stands Linh Nguyen, who runs the shop. Her daughter Bao is 13.' },
    { pose: 1, who: 'Mrs Nguyen', text: 'Two banh mi? No? A student with questions! Sit down, it\'s quiet before lunch.' }
  ],
  r1: { prompt: 'How do you start the interview?', opts: [
    { t: 'How has the ban changed things for your family?', fx: 1, pose: 2,
      reply: 'For us, it came too late. Last year Bao\'s classmates made a [[group chat]] on Snapchat. Thirty kids from her class. They posted photos of her and wrote what she eats, how she looks. Every night. She stayed away from school for three weeks.' },
    { t: 'Is your daughter allowed to use social media?', fx: 0, pose: 2,
      reply: 'Not anymore. She\'s 13, and I\'m glad. Last year thirty of her classmates bullied her in a Snapchat group chat. Every night. She stayed away from school for three weeks.' },
    { t: 'Shouldn\'t parents just control their kids\' phones?', fx: -1, pose: 2,
      reply: 'You think I didn\'t try? I took her phone at nine o\'clock. Her classmates\' messages were waiting at seven in the morning. Thirty kids in a group chat. You can\'t control thirty other phones.' }
  ]},
  r2: { prompt: 'What do you ask next?', opts: [
    { t: 'What was the worst part for Bao?', fx: 1, pose: 2,
      reply: 'That it never stopped. At school there is a bell, a teacher, a door you can close. The chat was in her bed at midnight. She said to me: "Mum, it\'s in my pocket."' },
    { if: s => s.visited.includes('newtown'), flag: 'askedKai',
      t: 'I met a boy who found his only real friends online. Doesn\'t a ban hurt kids like him?', fx: 1, pose: 1,
      reply: 'That\'s a fair question. I don\'t want to take that away from anyone. But a 13-year-old can\'t protect herself from thirty people at midnight. Maybe the answer is different for 13 and for 16.' },
    { t: 'But the bullies were classmates. A ban doesn\'t change classmates.', fx: 0, pose: 1,
      reply: 'True. It\'s not magic. But it takes away the stage. Thirty kids watching at midnight is different from three kids in the playground.' },
    { t: 'Why didn\'t Bao just leave the chat?', fx: -1, pose: 2,
      reply: 'Because then they talk about you and you don\'t know what they say. Have you ever been thirteen?' }
  ]},
  outro: [
    { pose: 1, who: 'Mrs Nguyen', text: 'Now we have a family rule: no phones at dinner, and at night every phone charges in the kitchen. Mine too. The first week was terrible. Now we talk again.' }
  ],
  card: { side: 'for', fam: 'safety',
    P: 'A ban protects young teenagers from bullying that follows them home.',
    E: 'Bao, 13, was bullied every night by about thirty classmates in a Snapchat group chat and stayed away from school for three weeks.',
    X: 'At school, adults can step in and the day ends. Online there is no bell and no closed door, so children need protection that does not depend only on their parents.' },
  tasks: [
    { type: 'quiz', q: 'Why was the bullying in the chat worse for Bao than bullying at school, according to her mother?',
      opts: ['The bullies used fake accounts, so nobody knew who they were.', 'It never stopped, not even at night at home.', 'Her teachers did not believe her when she told them.', 'Snapchat did not allow her to block the messages.'],
      a: 1, ex: 'The bullies were her own classmates, so they were not strangers. The problem was that it followed her everywhere: "Mum, it\'s in my pocket."' },
    { type: 'quiz', title: 'Participle clauses', q: 'Join the two sentences with a participle clause.<br><i>Bao was bullied by her classmates. She stayed away from school.</i>',
      opts: ['Bullied by her classmates, Bao stayed away from school.', 'Bullying by her classmates, Bao stayed away from school.', 'Being bully by her classmates, Bao stayed away from school.', 'Having bullied by her classmates, Bao stayed away from school.'],
      a: 0, ex: 'Bao didn\'t do the bullying; it was done to her. For this passive meaning we use the past participle: Bullied by her classmates, …' },
    { type: 'typed', q: 'What is the Nguyen family\'s rule now? Answer in one sentence.',
      groups: [['phone', 'mobile'], ['dinner', 'kitchen', 'night', 'charg', 'table', 'eat']],
      model: 'Nobody uses phones at dinner, and at night all phones charge in the kitchen.' }
  ],
  op: { statement: '"Parents can\'t protect their children alone. The law has to help."',
    agree: { pose: 1, text: 'Thank you. It\'s not about blaming parents. We just can\'t fight thirty phones alone.' },
    disagree: { pose: 2, text: 'Maybe in your family it works without a law. I hope it always does.' } }
},
{
  id: 'quay', name: 'Circular Quay', short: 'Circular Quay', bg: 'bg-quay', ch: 'rahman', who: 'Dr Rahman',
  map: { x: 600, y: 268 }, label: { dx: -18, dy: 26, anchor: 'end' }, side: 'right',
  teaser: 'A youth psychologist',
  intro: [
    { text: 'Circular Quay. Green-and-yellow ferries come and go, and the Opera House shines across the water. On a bench by the wharf sits Dr Aisha Rahman, a youth psychologist. Her ferry leaves in fifteen minutes.' },
    { pose: 1, who: 'Dr Rahman', text: 'So, a comment for your school paper? Good. Fifteen minutes. Ask me anything.' }
  ],
  r1: { prompt: 'How do you start the interview?', opts: [
    { t: 'What does research say about social media and teenagers?', fx: 1, pose: 1,
      reply: 'Honest answer: the research is mixed. Some studies link heavy use to worse sleep and anxiety, others find only small effects. Most teens I see aren\'t harmed by "social media" in general. They\'re harmed by too much of it, at the wrong time.' },
    { t: 'How many teenagers do you see?', fx: 0, pose: 1,
      reply: 'About twenty a week. Very few of them are "addicted". Many of them sleep far too little.' },
    { t: 'So the ban is right, isn\'t it?', fx: -1, pose: 2,
      reply: 'You\'ve written your article already, I see. I\'d rather you wrote it after we talk.' }
  ]},
  r2: { prompt: 'What do you ask next?', opts: [
    { t: 'What worries you most, then?', fx: 1, pose: 1, flag: 'design',
      reply: 'Design. [[streak|Streaks]] you mustn\'t break. Autoplay that starts the next video before you decide. [[feed|Feeds]] with no bottom. And games and streaming apps use exactly the same tricks. A ban on a few apps doesn\'t touch any of that.' },
    { t: 'Do you have a simple tip for teenagers?', fx: 0, pose: 1, flag: 'design',
      reply: 'Protect your sleep. No screens in bed. And notice the tricks: streaks, autoplay, endless feeds. Games and streaming apps use them too.' },
    { t: 'Isn\'t that just an excuse for lazy teenagers?', fx: -1, pose: 2, flag: 'design',
      reply: 'If adults can\'t put their phones down either, is it really about laziness? The apps are designed that way: streaks, autoplay, endless feeds.' }
  ]},
  outro: [
    { pose: 2, who: 'Dr Rahman', text: 'There\'s my ferry. One line for your article: the ban treats the [[symptom]], not the cause.' }
  ],
  card: { side: 'against', fam: 'hooked',
    P: 'The real problem is app design that keeps users hooked, and a ban on a few apps does not change it.',
    E: 'Streaks, autoplay and endless feeds are used by social media, games and streaming apps alike, and video games are not covered by the Australian ban.',
    X: 'If the same tricks continue elsewhere, teenagers simply move to other screens. It would be smarter to change the design for everyone.' },
  tasks: [
    { type: 'quiz', q: 'Dr Rahman says the ban "treats the symptom, not the cause". What does she mean?',
      opts: ['The ban fights the result (too much screen time) but not the reason (apps designed to hook you).', 'The ban only helps teenagers who already have problems, not healthy ones.', 'The ban hides the problem for a while, until teenagers find workarounds.', 'The ban is a quick fix that costs the government too much money.'],
      a: 0, ex: 'A symptom is a sign of a problem. She thinks the cause is the design of apps, games and streaming, which the ban does not change.' },
    { type: 'quiz', title: 'Gerunds', q: 'Which sentence is correct?',
      opts: ['Protecting your sleep is the most important step.', 'Protect your sleep is the most important step.', 'To protecting your sleep is the most important step.', 'Protected your sleep is the most important step.'],
      a: 0, ex: 'A gerund (-ing form) can be the subject of a sentence: Protecting your sleep is …' },
    { type: 'typed', q: 'Name two design features that keep people on their screens.',
      any: ['streak', 'autoplay', 'auto-play', 'feed', 'scroll', 'notification', 'like', 'next video'], need: 2,
      model: 'Streaks, autoplay and endless feeds.' }
  ],
  op: { statement: '"A ban won\'t help unless we change how the apps are built."',
    agree: { pose: 1, text: 'Then write that. Few people do.' },
    disagree: { pose: 2, text: 'Fair. A ban can buy time while we fix the design. Just don\'t think time alone fixes it.' } }
},
{
  id: 'newtown', name: 'Newtown', short: 'Newtown', bg: 'bg-newtown', ch: 'kai', who: 'Kai',
  map: { x: 512, y: 418 }, side: 'left',
  teaser: 'A teenager from a country town',
  intro: [
    { text: 'King Street, Newtown: vintage shops, street art and cafés. Next on Claire\u2019s list: Kai Walker, 16. He grew up in a small [[country town]], seven hours\' drive west, and is in Sydney this weekend.' },
    { pose: 1, who: 'Kai', text: 'You\'re the German one? Claire said you\'d come. Grab a chair.' }
  ],
  r1: { prompt: 'How do you start the interview?', opts: [
    { t: 'What was it like growing up in a small town?', fx: 1, pose: 2,
      reply: 'Quiet. Too quiet for me. Two thousand people, one footy club, and nobody like me. I\'m gay, and I didn\'t know a single other gay kid. Online I found people my age from all over Australia. They were the first people I could be honest with.' },
    { t: 'Why do you care about the ban? You\'re 16.', fx: 0, pose: 1,
      reply: 'I\'m 16 now. But at 14, in a town of two thousand, the internet was the only place I had friends who got me. I\'m gay, and I didn\'t know a single other gay kid at home. Kids in my town who are 14 now don\'t get that.' },
    { t: 'Couldn\'t you just make friends at school?', fx: -1, pose: 2,
      reply: 'Ever been the only one of something in a town of two thousand? I\'m gay. I didn\'t know a single other gay kid. You don\'t "just" make friends.' }
  ]},
  r2: { prompt: 'What do you ask next?', opts: [
    { t: 'What did those online friends change for you?', fx: 1, pose: 1,
      reply: 'Everything, honestly. I stopped feeling that something was wrong with me. One of them is why I\'m in Sydney this week. We\'re finally meeting in real life.' },
    { t: 'Isn\'t the internet dangerous for kids like you, too?', fx: 0, pose: 1,
      reply: 'Sometimes, yeah. I got some ugly messages. But I learned to block and report. You learn that by doing it, with help, not by waiting until you\'re sixteen.' },
    { t: 'Aren\'t online friends a bit fake?', fx: -1, pose: 2,
      reply: 'One of them is driving nine hours to meet me today. Tell me again they\'re fake.' }
  ]},
  outro: [
    { pose: 1, who: 'Kai', text: 'If it was up to me? Don\'t lock young people out. Teach them how to stay safe, and make the platforms deal with the hate. A ban protects some kids and [[isolate|isolates]] others.' }
  ],
  card: { side: 'against', fam: 'connect',
    P: 'For some teenagers, online communities are a [[lifeline]] that a ban cuts off.',
    E: 'Kai, 16, did not know a single other gay teenager in his town of 2,000 people. His first friends who understood him were online.',
    X: 'A ban protects some young people but isolates others who cannot find their community where they live, just when they need it most.' },
  tasks: [
    { type: 'quiz', q: 'Why couldn\'t Kai find what he needed in his home town?',
      opts: ['The internet in his town was too slow for video calls.', 'There was nobody there who shared his experience.', 'His parents did not allow him to meet friends after school.', 'Most young people had already moved away to the cities.'],
      a: 1, ex: 'In a town of 2,000 people he didn\'t know anyone else like him. Online he found people who shared his experience.' },
    { type: 'quiz', title: 'Participle clauses', q: 'Choose the correct ending:<br><i>Feeling alone in his small town, …</i>',
      opts: ['… Kai found friends online.', '… the internet helped Kai.', '… his town was too quiet for him.', '… online friends were found by Kai.'],
      a: 0, ex: 'The participle clause and the main clause need the same subject. Kai felt alone, so Kai must be the subject: Feeling alone, Kai found …' },
    { type: 'typed', q: 'What would Kai want instead of a ban? Answer in one sentence.',
      groups: [['teach', 'learn', 'skill', 'safe', 'block', 'report', 'platform', 'hate']],
      model: 'He wants young people to be taught how to stay safe online, and the platforms to deal with hate.' }
  ],
  op: { statement: '"Protecting some teens shouldn\'t mean isolating others."',
    agree: { pose: 1, text: 'Thanks. I\'m not saying the internet is perfect. I\'m saying it was where I found my people.' },
    disagree: { pose: 2, text: 'Maybe protection matters more for younger kids. I just wish someone had asked kids like me.' } }
},
{
  id: 'library', name: 'State Library', short: 'State Library', bg: 'bg-library', ch: 'byrne', who: 'Ms Byrne',
  map: { x: 588, y: 322 }, side: 'right',
  teaser: 'A librarian with the numbers',
  intro: [
    { text: 'The State Library of New South Wales. In the old [[reading room]], wooden galleries rise up to a glass roof, and everyone whispers. Fiona Byrne has worked here for thirty years. She runs digital skills workshops for teenagers.' },
    { pose: 1, who: 'Ms Byrne', text: 'A comment on the ban? Then you\'ll want numbers, not just feelings. Come with me.' }
  ],
  r1: { prompt: 'How do you start the interview?', opts: [
    { t: 'What do the numbers say? Is the ban working?', fx: 1, pose: 1, flag: 'chart',
      reply: 'Here\'s what the eSafety Commissioner found. Before the ban, about 52 percent of the 10- to 15-year-olds they surveyed had an account on a banned platform. Three months later: still 42 percent. And more than 80 percent were still using these platforms, some without logging in.' },
    { t: 'Do teenagers come to your workshops?', fx: 0, pose: 1, flag: 'chart',
      reply: 'Every Saturday. And plenty of the under-16s still have their accounts. The official figures say the same: about 52 percent of 10- to 15-year-olds had an account before the ban, and still 42 percent three months later.' },
    { t: 'Aren\'t libraries a bit old-fashioned for this topic?', fx: -1, pose: 2, flag: 'chart',
      reply: 'We run six digital workshops a week. But do go on. Here\'s a number for you: three months after the ban, four in ten of the 10- to 15-year-olds surveyed still had an account on a banned platform.' }
  ]},
  r2: { prompt: 'What do you ask next?', opts: [
    { t: 'How do teenagers get around the age checks?', fx: 1, pose: 1,
      reply: 'A parent\'s account. A fake birthday. An older sibling\'s face for the face scan. Some parents even help. And the class group chats? Many simply moved to messaging apps. Those aren\'t covered by the ban at all.' },
    { t: 'So should the government just give up?', fx: 0, pose: 2,
      reply: 'No. I\'d spend the money differently. On skills, not walls.' },
    { t: 'Isn\'t it the parents\' fault if kids break the rule?', fx: -1, pose: 2,
      reply: 'Blame is cheap. Some parents help their children around the rule. Shall we arrest them all?' }
  ]},
  outro: [
    { pose: 2, who: 'Ms Byrne', text: 'And one more thing. To check ages, platforms now scan the faces or check the IDs of millions of people. The law says that data must be deleted after the check, and nobody can be forced to show a government ID. But do you trust every tech company with your face?' },
    { pose: 1, who: 'Ms Byrne', text: 'If you ask me: teach them to swim instead of fencing off the beach.' }
  ],
  card: { side: 'against', fam: 'works',
    D: 'Many parents also worry that their children spend too much time playing video games.',
    Dwhy: 'It is about gaming, a different topic. This paragraph is about whether the ban works.',
    P: 'A ban that many teenagers get around does not protect them. It only hides the problem.',
    E: 'According to eSafety, 52% of the 10- to 15-year-olds surveyed had an account on a banned platform before the ban, and still 42% three months later.',
    X: 'If young people use the platforms anyway, secretly and without help, it would be better to teach them how to use them safely.' },
  tasks: [
    { type: 'quiz', chart: { title: 'Children aged 10–15 and the banned platforms', bars: [['Had an account: before', 52], ['Had an account: 3 months later', 42], ['Used them: before', 86], ['Used them: 3 months later', 81]], unit: '%',
        note: '"Used them" includes using a platform without an account, for example watching YouTube without logging in. That is still allowed.',
        source: 'eSafety Commissioner, "Early days, early insights" evaluation, July 2026' },
      q: 'Which statement does the chart support?',
      opts: ['The ban has stopped most children from using these platforms.', 'Fewer children had accounts, but most still used the platforms in some way.', 'The number of children with accounts stayed about the same.', 'Children spend fewer hours online since the ban.'],
      a: 1, ex: 'Accounts fell from 52% to 42%. Use only fell from 86% to 81%, partly because you can watch many things without an account. Careful: the chart counts how many children, not how many hours.' },
    { type: 'gaps', title: 'The passive', q: 'Complete the sentences in the passive. Use the verb in brackets.',
      items: [
        { pre: 'Ages', verb: 'check', post: 'by the platforms with face scans or IDs.', ok: ['are checked'] },
        { pre: 'More than 5 million accounts', verb: 'remove', post: 'since December 2025.', ok: ['have been removed'] }
      ],
      ex: 'Present simple passive: are checked. Present perfect passive (since December 2025): have been removed.' },
    { type: 'typed', q: 'What worries Ms Byrne about the age checks? Answer in one sentence.',
      groups: [['data', 'scan', 'id', 'privacy', 'information', 'face', 'collect', 'trust']],
      model: 'She worries that platforms scan the faces or check the IDs of millions of people, and she is not sure that every company can be trusted with this data.' }
  ],
  op: { statement: '"If most teenagers are still online, the ban has failed."',
    agree: { pose: 1, text: 'Or it has failed so far. To be fair, some rules need years.' },
    disagree: { pose: 2, text: 'Perhaps it sends a signal. Signals are nice. Skills are better.' } }
},
{
  id: 'milsons', name: 'Milsons Point', short: 'Milsons Point', bg: 'bg-milsons', ch: 'okafor', who: 'Tom',
  map: { x: 556, y: 196 }, side: 'left',
  teaser: 'He helped campaign for the law',
  intro: [
    { text: 'Milsons Point, right under the Harbour Bridge. Trains rumble overhead. Tom Okafor, 26, works for a member of parliament and helped [[campaign]] for the law. He\'s on his coffee break.' },
    { bg: 'event-bridge', overlay: 'LET\nTHEM\nBE\nKIDS', pylon: [[309, 92], [438, 146], [444, 446], [303, 418]], text: 'On 10 December 2025, the first day of the ban, this message was projected onto the Harbour Bridge.' },
    { pose: 1, who: 'Tom', text: 'You never saw the bridge that night? Shame. "Let them be kids." I still get [[goosebumps]].' }
  ],
  r1: { prompt: 'How do you start the interview?', opts: [
    { t: 'Why did you campaign for the law?', fx: 1, pose: 1,
      reply: 'Because we were asking parents to fight billion-dollar companies on their own. These apps are designed to be hard to put down. So the law says: the responsibility is on the platforms, not on parents or kids. If they don\'t take [[reasonable steps]], they can be [[fined]]. Since September, the maximum is more than 109 million dollars.' },
    { t: 'What does the law say exactly?', fx: 0, pose: 1,
      reply: 'Since 10 December 2025, platforms like TikTok, Instagram, Snapchat and YouTube must take reasonable steps so that under-16s don\'t have accounts. The responsibility is on the platforms, not on parents or kids. If they fail, they can be fined up to 109.2 million dollars.' },
    { t: 'Isn\'t this just politicians wanting good headlines?', fx: -1, pose: 2,
      reply: 'Headlines are cheap. Fines of up to 109 million dollars for the platforms aren\'t.' }
  ]},
  r2: { prompt: 'What do you ask next?', opts: [
    { t: 'What has the law achieved so far?', fx: 1, pose: 1,
      reply: 'More than five million accounts of under-16s have been removed, deactivated or restricted. And in September, parliament doubled the maximum fine to 109.2 million dollars for platforms that don\'t do enough.' },
    { if: s => s.flags.chart, flag: 'toldTom',
      t: 'But eSafety says over 81% of children are still on these platforms.', fx: 1, pose: 2,
      reply: 'I\'ve read the report. Yes, it leaks. Speed limits leak too: people still speed. We don\'t get rid of speed limits. We [[enforce]] them better. That\'s why the fines were doubled.' },
    { t: 'So children can\'t be trusted?', fx: 0, pose: 2,
      reply: 'It\'s not about trust. It\'s about power. Who is stronger: a 13-year-old, or an app built by thousands of engineers?' },
    { t: 'Do you even use social media yourself?', fx: -1, pose: 2,
      reply: 'Every day. That\'s exactly why I know how hard it is to stop.' }
  ]},
  outro: [
    { pose: 1, who: 'Tom', text: 'One more thing for your German readers. Phones have been banned in public schools in New South Wales since 2023. In a survey of almost 1,000 [[principal|principals]], 87 percent said students are less [[distracted]]. People said that wouldn\'t work either.' }
  ],
  card: { side: 'for', fam: 'resp',
    D: 'Many teenagers say that social media helps them stay in touch with friends who live far away.',
    Dwhy: 'It jumps to a different point, and it even supports the other side. This paragraph is about who is responsible.',
    P: 'The responsibility for protecting children must lie with the platforms, not with parents alone.',
    E: 'Platforms can be fined up to A$109.2 million, and more than 5 million under-16 accounts have been removed, deactivated or restricted since the ban started.',
    X: 'Parents cannot fight companies that design apps to be hard to put down. A law makes the companies themselves change.' },
  tasks: [
    { type: 'quiz', q: 'What does "Let them be kids" mean on the bridge?',
      opts: ['Children should decide for themselves which apps they use.', 'Childhood should be free from the pressure of social media.', 'Parents should spend more time playing with their children.', 'Teenagers should be treated like young children until they are 16.'],
      a: 1, ex: 'Supporters of the ban wanted children to grow up without the pressure of likes, followers and endless feeds.' },
    { type: 'gaps', title: 'The passive', q: 'Complete the sentences in the passive. Use the verb in brackets.',
      items: [
        { pre: 'The law', verb: 'pass', post: 'by the Australian parliament in 2024.', ok: ['was passed'] },
        { pre: 'Platforms can', verb: 'fine', post: 'up to A$109.2 million.', ok: ['be fined'] }
      ],
      ex: 'Past simple passive: was passed. After a modal verb (can): be + past participle → can be fined.' },
    { type: 'typed', q: 'What happened after phones were banned in NSW public schools, according to Tom?',
      groups: [['distract', 'focus', 'concentrat', 'attention']],
      model: 'In a survey of almost 1,000 principals, 87 percent said that students are less distracted.' }
  ],
  op: { statement: '"Even a ban that leaks is better than no rule."',
    agree: { pose: 1, text: 'Good. Rules shape what\'s normal. That\'s half the job.' },
    disagree: { pose: 2, text: 'Then what would you do instead? "Good luck, kids" isn\'t a plan either.' } }
}
];

// Writing desk tasks
const PEE = {
  q: 'Build a PEE paragraph for your comment: tap the three sentences that belong, in the right order (Point → Evidence → Explanation). One sentence does not belong in a comment that only presents your own position.',
  ex: 'Point (your claim) → Evidence (a fact or example) → Explanation (why it matters). The "However" sentence presents the other side, which a comment on your own position does not need.',
  order: ['p', 'e', 'x'], show: ['x', 'c', 'p', 'e'],
  for: { p: 'Firstly, a ban would protect young teenagers from bullying that follows them home.',
    e: 'In Sydney, I met a mother whose 13-year-old daughter was bullied every night in a group chat by thirty classmates.',
    x: 'This shows that online bullying, unlike bullying at school, never stops, which is why children need protection that does not depend on their parents alone.',
    c: 'However, some people think that bans do not work at all.' },
  against: { p: 'Firstly, a ban does not work if teenagers can easily get around it.',
    e: 'According to Australia\'s eSafety Commissioner, 42 percent of 10- to 15-year-olds still had an account on a banned platform three months after the ban.',
    x: 'This shows that many young people simply keep their accounts secretly, which is why it would be smarter to teach them how to stay safe online.',
    c: 'However, some people think that a ban protects children from bullying.' }
};

const HOOK = {
  q: 'Which is the strongest hook for the introduction of your comment?',
  opts: ['In this comment, I will explain whether Germany should follow Australia.', 'Social media is a very important topic for many people nowadays.', 'More than five million accounts closed, and yet, three months after the ban, four in ten young Australian teens still had one.', 'Many people have different opinions about the Australian social media ban.'],
  a: 2, ex: 'A surprising contrast with real figures makes readers curious and fits either opinion. The others are announcements or empty general statements.'
};

const UPGRADE = {
  q: 'Upgrade your sentences. Rewrite each one with the structure given.',
  items: [
    { tag: 'Participle clause', plain: 'Kai felt alone in his small town. He found friends online.', hint: 'Start with: Feeling …',
      test: t => /^\s*feeling alone/i.test(t) && /\bfound\b/i.test(t) && !/\bhe felt\b/i.test(t),
      model: 'Feeling alone in his small town, Kai found friends online.' },
    { tag: 'Passive', plain: 'The platforms have removed, deactivated or restricted more than five million accounts.', hint: 'Start with: More than five million accounts …',
      test: t => /accounts\s+have\s+been\s+(removed|deactivated|restricted)/i.test(t),
      model: 'More than five million accounts have been removed, deactivated or restricted (by the platforms).' },
    { tag: 'Gerund as subject', plain: 'If you scroll for hours every night, it damages your sleep.', hint: 'Start with: Scrolling …',
      test: t => /^\s*scrolling\b/i.test(t) && (t.match(/\S+/g) || []).length >= 5,
      model: 'Scrolling for hours every night damages your sleep.' }
  ]
};

const CHECKLIST = [
  'My introduction starts with a hook.',
  'My opinion is clear in the introduction.',
  'Each body paragraph follows PEE: Point, Evidence, Explanation.',
  'I use evidence from the people I met in Sydney.',
  'My conclusion repeats my opinion in new words.',
  'I use at least one participle clause.',
  'I use at least one passive sentence.',
  'I use at least one gerund.'
];

return { MISSION, SCALE5, SCALE4, FAMILIES, GLOSSARY, PLACES, PEE, HOOK, UPGRADE, CHECKLIST };
})();
