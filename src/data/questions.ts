import type { QuizQuestion } from '../types/demon';

/**
 * 14 everyday, approachable psychological scenarios crafted with subtle misdirection.
 * No overly dark or hyper-niche visual prompts—everyone can picture these easily—
 * yet each choice quietly separates our 26 canon & pop-culture demons.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    kicker: 'Everyday Instincts',
    prompt: 'A friend cancels plans thirty minutes before you were supposed to leave. What is your very first honest reaction?',
    footnote: 'Answer with the thought that lasted two seconds, not the polite text you sent.',
    options: [
      {
        id: 'q1a',
        label: 'Quiet relief—I can finally tackle that relaxing home project or rabbit hole I never make time for.',
        traits: { indolence: 14, pedantry: 6, grandiosity: -4 },
        affinities: { belphegor: 18, stolas: 6, bifrons: 14, mara: 10 },
      },
      {
        id: 'q1b',
        label: 'I politely say “Totally fine!” and file away a tiny mental note about their reliability for next time.',
        traits: { spite: 12, machiavellianism: 10, pedantry: 8 },
        affinities: { titivillus: 14, leviathan: 16, krampus: 14, mephistopheles: 8 },
      },
      {
        id: 'q1c',
        label: 'No problem at all—I immediately dress up anyway and find myself a better dinner or adventure.',
        traits: { appetite: 14, grandiosity: 12 },
        affinities: { asmodeus: 14, beelzebub: 12, lucifer: 10, chernabog: 12 },
      },
      {
        id: 'q1d',
        label: 'Fair enough; I respect everyone’s schedule, though I definitely stop rearranging mine for them.',
        traits: { grandiosity: 6, spite: 8, machiavellianism: 6 },
        affinities: { lilith: 16, abaddon: 12, mazikeen: 10, baphomet: 8 },
      },
    ],
  },
  {
    id: 'q2',
    kicker: 'Quiet Honesty',
    prompt: 'Someone tells a wildly exaggerated story at a family dinner—and you happen to know the real version. You:',
    footnote: 'Choose the impulse that feels hardest to suppress.',
    options: [
      {
        id: 'q2a',
        label: 'Let them finish cleanly, then politely drop one exact detail that makes the whole table pause.',
        traits: { pedantry: 14, machiavellianism: 12, spite: 8 },
        affinities: { titivillus: 12, mephistopheles: 22, samael: 14, astaroth: 10 },
      },
      {
        id: 'q2b',
        label: 'Honestly smile and play along—a better story is more fun than a boring fact-check.',
        traits: { appetite: 10, grandiosity: 8, pedantry: -6 },
        affinities: { crowley: 14, mara: 12, azazel: 12, beelzebub: 10 },
      },
      {
        id: 'q2c',
        label: 'Ask one innocent follow-up question just to watch how gracefully they talk their way out of it.',
        traits: { machiavellianism: 16, spite: 6 },
        affinities: { belial: 16, lucifer: 12, alastor: 14, baphomet: 10 },
      },
      {
        id: 'q2d',
        label: 'Call it out immediately with a grin because friends deserve the real version, not theater.',
        traits: { spite: 8, pedantry: 8, machiavellianism: -6 },
        affinities: { mazikeen: 18, buer: 12, pazuzu: 12, krampus: 10 },
      },
    ],
  },
  {
    id: 'q3',
    kicker: 'Subtle Psychology',
    prompt: 'A stranger gives you a compliment that sounds just slightly backhanded. Which thought crosses your mind?',
    footnote: 'Your first reflex gives away more than a personality essay ever could.',
    options: [
      {
        id: 'q3a',
        label: 'Amused curiosity—people only throw tiny darts when they are quietly impressed.',
        traits: { grandiosity: 14, machiavellianism: 8 },
        affinities: { lucifer: 14, paimon: 14, asmodeus: 10, azazel: 10 },
      },
      {
        id: 'q3b',
        label: 'I thank them warmly with the exact same tone, then forget their name on purpose.',
        traits: { spite: 14, grandiosity: 6 },
        affinities: { leviathan: 18, lilith: 14, alastor: 10 },
      },
      {
        id: 'q3c',
        label: 'I genuinely analyze what they actually meant and whether I agree with part of it.',
        traits: { pedantry: 14, grandiosity: -4 },
        affinities: { baphomet: 16, buer: 14, astaroth: 14, stolas: 10 },
      },
      {
        id: 'q3d',
        label: 'Mental replay later—I’ll craft a legendary comeback in the shower three days from now.',
        traits: { spite: 10, pedantry: 8, indolence: 6 },
        affinities: { titivillus: 10, crowley: 10, krampus: 10, chernabog: 8 },
      },
    ],
  },
  {
    id: 'q4',
    kicker: 'Hidden Priorities',
    prompt: 'When you walk into a crowded, unfamiliar gathering, what naturally wins your attention first?',
    footnote: 'Not what you should notice—what your eyes actually dart toward.',
    options: [
      {
        id: 'q4a',
        label: 'The food table, the music, and whichever corner seems to have the liveliest energy.',
        traits: { appetite: 16, grandiosity: 8 },
        affinities: { beelzebub: 16, chernabog: 12, paimon: 10, mara: 10 },
      },
      {
        id: 'q4b',
        label: 'Who is quietly running the room, who knows whom, and where the interesting dynamics live.',
        traits: { machiavellianism: 16, grandiosity: 6 },
        affinities: { mammon: 16, belial: 14, samael: 12, paimon: 10 },
      },
      {
        id: 'q4c',
        label: 'One fascinating object on a shelf, a friendly pet, or the single person reading quietly.',
        traits: { pedantry: 10, indolence: 10, grandiosity: -8 },
        affinities: { stolas: 22, bifrons: 10, belphegor: 6, baphomet: 6 },
      },
      {
        id: 'q4d',
        label: 'The quickest exit path—just in case the conversation turns hopelessly awkward.',
        traits: { indolence: 12, spite: 6 },
        affinities: { lilith: 14, abaddon: 14, crowley: 14, pazuzu: 8 },
      },
    ],
  },
  {
    id: 'q5',
    kicker: 'Effort & Efficiency',
    prompt: 'You face a repetitive chore that takes two hours the standard way. How do you honestly handle it?',
    footnote: 'All four answers are totally human; only one is actually yours.',
    options: [
      {
        id: 'q5a',
        label: 'Spend thirty playful minutes inventing a shortcut so I never have to do it slowly again.',
        traits: { indolence: 16, pedantry: 8 },
        affinities: { belphegor: 24, bifrons: 6, crowley: 10 },
      },
      {
        id: 'q5b',
        label: 'Turn it into a dramatic event with loud music, snacks, or a reward waiting at the end.',
        traits: { appetite: 14, grandiosity: 10 },
        affinities: { chernabog: 14, mara: 14, beelzebub: 10, asmodeus: 8 },
      },
      {
        id: 'q5c',
        label: 'Tackle it decisively in one brisk sprint just so I can ruthlessly cross it off my life.',
        traits: { spite: 8, grandiosity: 6, indolence: -8 },
        affinities: { abaddon: 18, mazikeen: 12, krampus: 12, buer: 10 },
      },
      {
        id: 'q5d',
        label: 'Re-read the instructions twice to make sure half of it wasn’t actually unnecessary.',
        traits: { machiavellianism: 12, pedantry: 14 },
        affinities: { mephistopheles: 24, titivillus: 8, samael: 12, mammon: 10 },
      },
    ],
  },
  {
    id: 'q6',
    kicker: 'Social Mirror',
    prompt: 'Which flattering rumor would secretly delight you most if friends whispered it behind your back?',
    footnote: 'Assume nobody finds out you chose this option.',
    options: [
      {
        id: 'q6a',
        label: '“They somehow know the smartest way out of any mess—and act like it was no big deal.”',
        traits: { machiavellianism: 12, indolence: 10 },
        affinities: { crowley: 16, belphegor: 12, mammon: 10, belial: 10 },
      },
      {
        id: 'q6b',
        label: '“Never ask them to read your draft unless you’re ready for brutally accurate notes.”',
        traits: { pedantry: 16, spite: 8 },
        affinities: { titivillus: 18, krampus: 12, mephistopheles: 10 },
      },
      {
        id: 'q6c',
        label: '“They walk into every room like a protagonist and somehow pull it off effortlessly.”',
        traits: { grandiosity: 18, appetite: 8 },
        affinities: { paimon: 16, lucifer: 14, alastor: 14, asmodeus: 10 },
      },
      {
        id: 'q6d',
        label: '“They look calm on the outside, yet you definitely want them on your side in a crisis.”',
        traits: { spite: 8, grandiosity: 6 },
        affinities: { pazuzu: 18, mazikeen: 14, leviathan: 12, lilith: 10 },
      },
    ],
  },
  {
    id: 'q7',
    kicker: 'Decision Traps',
    prompt: 'A group of friends cannot agree where to eat after twenty minutes of polite circling. What do you do?',
    footnote: 'Politeness is often just strategy wearing a sweater.',
    options: [
      {
        id: 'q7a',
        label: 'Calmly name two great spots and nudge everyone softly toward the one I secretly wanted.',
        traits: { machiavellianism: 16, appetite: 6 },
        affinities: { belial: 18, mammon: 12, baphomet: 10, alastor: 8 },
      },
      {
        id: 'q7b',
        label: 'Stand up and announce “Follow me” before anyone has time to propose a worse option.',
        traits: { grandiosity: 14, spite: 4 },
        affinities: { paimon: 14, pazuzu: 14, chernabog: 10, mazikeen: 10 },
      },
      {
        id: 'q7c',
        label: 'Compare parking, price, menu variety, and distance like an overly cheerful analyst.',
        traits: { pedantry: 14, machiavellianism: 8 },
        affinities: { astaroth: 16, buer: 14, mephistopheles: 10, mammon: 8 },
      },
      {
        id: 'q7d',
        label: 'Suggest somewhere spontaneous across town solely because it sounds like a fun detour.',
        traits: { appetite: 14, indolence: 6 },
        affinities: { mara: 16, azazel: 14, beelzebub: 10, crowley: 8 },
      },
    ],
  },
  {
    id: 'q8',
    kicker: 'Quiet Mischief',
    prompt: 'You unexpectedly find a twenty-dollar bill inside an old winter coat pocket. How do you spend it?',
    footnote: 'Tiny windfalls expose your entire worldview.',
    options: [
      {
        id: 'q8a',
        label: 'Immediately treat myself to one absurdly nice snack, drink, or little luxury today.',
        traits: { appetite: 16, indolence: 4 },
        affinities: { beelzebub: 16, asmodeus: 12, mara: 12, azazel: 8 },
      },
      {
        id: 'q8b',
        label: 'Quietly tuck it away so future-me gets a smug little bonus during a rainy week.',
        traits: { machiavellianism: 12, pedantry: 8 },
        affinities: { mammon: 18, astaroth: 10, leviathan: 8 },
      },
      {
        id: 'q8c',
        label: 'Spend it on an oddly specific niche book, weird plant, or small curious treasure.',
        traits: { pedantry: 12, indolence: 8 },
        affinities: { stolas: 24, bifrons: 8, buer: 8, baphomet: 6 },
      },
      {
        id: 'q8d',
        label: 'Split it or cover someone’s coffee casually—mostly because playing the suave hero feels great.',
        traits: { grandiosity: 12, appetite: 6 },
        affinities: { lucifer: 14, crowley: 12, alastor: 10, paimon: 8 },
      },
    ],
  },
  {
    id: 'q9',
    kicker: 'Conflict Style',
    prompt: 'A friend asks for honest feedback on a risky idea they are clearly excited about. Which approach slips out?',
    footnote: 'Notice whether you protect their feelings, their wallet, or your own amusement.',
    options: [
      {
        id: 'q9a',
        label: 'Give calm, practical steps to make sure they don’t burn out halfway through.',
        traits: { pedantry: 12, spite: -4 },
        affinities: { buer: 20, astaroth: 10, stolas: 8 },
      },
      {
        id: 'q9b',
        label: 'Play devil’s advocate kindly so they stress-test the weak spots before jumping in.',
        traits: { machiavellianism: 10, pedantry: 12 },
        affinities: { baphomet: 18, samael: 16, mephistopheles: 10 },
      },
      {
        id: 'q9c',
        label: 'Give them the unvarnished truth in two sentences because sugar-coating wastes everyone’s time.',
        traits: { spite: 10, pedantry: 6 },
        affinities: { mazikeen: 18, abaddon: 14, krampus: 12, lilith: 8 },
      },
      {
        id: 'q9d',
        label: 'Cheer them on enthusiastically—if it turns into a wild story, at least it won’t be boring.',
        traits: { appetite: 14, grandiosity: 10 },
        affinities: { azazel: 18, asmodeus: 10, pazuzu: 10, mara: 8 },
      },
    ],
  },
  {
    id: 'q10',
    kicker: 'Internal Weather',
    prompt: 'Which mildly irritating habit in other people tests your patience fastest?',
    footnote: 'This one weeds out the perfectionists from the diplomats.',
    options: [
      {
        id: 'q10a',
        label: 'Sloppy phrasing, tiny unforced errors, and ignoring instructions that took five seconds to read.',
        traits: { pedantry: 18, spite: 10 },
        affinities: { titivillus: 18, mephistopheles: 10, samael: 8 },
      },
      {
        id: 'q10b',
        label: 'Last-minute charm offensives from people who forgot to show up when it mattered.',
        traits: { spite: 16, machiavellianism: 6 },
        affinities: { krampus: 20, leviathan: 14, lilith: 10 },
      },
      {
        id: 'q10c',
        label: 'Loudly suffering through boring routines instead of pausing to rethink the whole setup.',
        traits: { indolence: 14, machiavellianism: 8 },
        affinities: { belphegor: 20, abaddon: 10, bifrons: 6, crowley: 10 },
      },
      {
        id: 'q10d',
        label: 'Being painfully predictable, dull, or terrified of adding a little flair to ordinary life.',
        traits: { grandiosity: 14, appetite: 12 },
        affinities: { asmodeus: 14, chernabog: 14, alastor: 14, azazel: 10 },
      },
    ],
  },
  {
    id: 'q11',
    kicker: 'Evening Energy',
    prompt: 'You have one completely free weekend evening with zero obligations. What sounds genuinely irresistible?',
    footnote: 'Do not pick the productive answer unless you mean it.',
    options: [
      {
        id: 'q11a',
        label: 'Rearranging part of my space, reorganizing a shelf, or tuning up a personal project late at night.',
        traits: { pedantry: 12, indolence: 10 },
        affinities: { bifrons: 40, belphegor: 0, stolas: 2 },
      },
      {
        id: 'q11b',
        label: 'A really good movie, vinyl album, or cozy storm-watching session with zero interruptions.',
        traits: { appetite: 10, indolence: 10, grandiosity: 6 },
        affinities: { chernabog: 16, mara: 12, lilith: 10, leviathan: 8 },
      },
      {
        id: 'q11c',
        label: 'Dressing up slightly nicer than needed and going somewhere with great ambiance and people-watching.',
        traits: { grandiosity: 14, appetite: 14 },
        affinities: { lucifer: 14, alastor: 14, paimon: 10, beelzebub: 10 },
      },
      {
        id: 'q11d',
        label: 'Going down an unplanned curiosity rabbit hole until I know way too much about one odd topic.',
        traits: { pedantry: 16, indolence: 6 },
        affinities: { stolas: 24, astaroth: 14, baphomet: 10 },
      },
    ],
  },
  {
    id: 'q12',
    kicker: 'Subtle Leverage',
    prompt: 'Someone accidentally takes credit for your small idea in a meeting or group chat. Your quiet move?',
    footnote: 'No one gets penalized for a little healthy pettiness.',
    options: [
      {
        id: 'q12a',
        label: 'Drop one breezy, smiling comment mentioning the earlier draft—letting everyone connect the dots.',
        traits: { machiavellianism: 16, pedantry: 8, spite: 8 },
        affinities: { belial: 16, samael: 14, mephistopheles: 12, titivillus: 8 },
      },
      {
        id: 'q12b',
        label: 'Say nothing at all right then, yet stop generously sharing unfinished ideas with them forever.',
        traits: { spite: 14, indolence: 6 },
        affinities: { leviathan: 18, lilith: 16, abaddon: 10 },
      },
      {
        id: 'q12c',
        label: 'Jump in cheerfully and expand on the idea so smoothly that everyone remembers it as mine anyway.',
        traits: { grandiosity: 16, machiavellianism: 10 },
        affinities: { paimon: 16, lucifer: 12, alastor: 12, asmodeus: 8 },
      },
      {
        id: 'q12d',
        label: 'Tease them lightly in front of the group with a grin so it feels funny instead of awkward.',
        traits: { appetite: 6, spite: 8, grandiosity: 6 },
        affinities: { crowley: 14, pazuzu: 14, mazikeen: 10, azazel: 10 },
      },
    ],
  },
  {
    id: 'q13',
    kicker: 'Value System',
    prompt: 'If you had to give up one minor comfort for a whole month, which trade-off would annoy you least?',
    footnote: 'Elimination often tells the truth faster than preference.',
    options: [
      {
        id: 'q13a',
        label: 'Giving up fancy extras—I just need peace, clean spaces, and zero pointless drama.',
        traits: { appetite: -8, spite: 6, indolence: 8 },
        affinities: { abaddon: 18, lilith: 10, buer: 10, baphomet: 8 },
      },
      {
        id: 'q13b',
        label: 'Giving up being right out loud—as long as I still get to silently notice every mistake.',
        traits: { pedantry: 16, machiavellianism: 8, spite: 6 },
        affinities: { titivillus: 14, astaroth: 12, mephistopheles: 20, leviathan: 8 },
      },
      {
        id: 'q13c',
        label: 'Giving up strict schedules—give me freedom, cozy naps, and room to improvise.',
        traits: { indolence: 16, appetite: 10 },
        affinities: { mara: 16, belphegor: 8, crowley: 12, bifrons: 16 },
      },
      {
        id: 'q13d',
        label: 'Giving up blending in—I’d rather take the lively risk than play it painfully safe.',
        traits: { grandiosity: 16, appetite: 10 },
        affinities: { azazel: 16, lucifer: 12, pazuzu: 12, chernabog: 10 },
      },
    ],
  },
  {
    id: 'q14',
    kicker: 'Final Mirror',
    prompt: 'Which compliment from someone you admire would make you quietly think, “Finally, they see me”?',
    footnote: 'One last psychological check before the compendium renders its verdict.',
    options: [
      {
        id: 'q14a',
        label: '“You somehow always spot the detail, angle, or flaw everyone else rushed past.”',
        traits: { pedantry: 14, machiavellianism: 10 },
        affinities: { titivillus: 12, astaroth: 14, samael: 14, baphomet: 12, krampus: 10 },
      },
      {
        id: 'q14b',
        label: '“Life is genuinely more colorful, entertaining, and bold whenever you are in the room.”',
        traits: { grandiosity: 14, appetite: 14 },
        affinities: { asmodeus: 12, beelzebub: 12, alastor: 14, chernabog: 12, lucifer: 10 },
      },
      {
        id: 'q14c',
        label: '“You’re razor-sharp, impossible to fool, and somehow still make hard days feel easy.”',
        traits: { machiavellianism: 12, indolence: 8 },
        affinities: { crowley: 14, mammon: 12, belial: 12, buer: 12, belphegor: 8 },
      },
      {
        id: 'q14d',
        label: '“You never shrink yourself to keep the peace, yet you protect the people you love fiercely.”',
        traits: { grandiosity: 8, spite: 10 },
        affinities: { mazikeen: 16, pazuzu: 16, lilith: 12, abaddon: 10, leviathan: 8 },
      },
    ],
  },
];
