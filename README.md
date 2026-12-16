# BAC Anglais

English revision for the Moroccan baccalaureate, built as a static site and served by
GitHub Pages at **https://bac-anglais.github.io**

No account, no server, no tracking. Progress is stored in the browser's own storage.

## What is here

- **Units** - the ten themes of the second year baccalaureate English syllabus, in the order they are taught: the gifts of youth, humour, formal/informal/non-formal education, sustainable development, women and power, cultural values, citizenship, international organisations, advances in science and technology, brain drain. Each unit has an original reading with comprehension questions, twelve vocabulary items that enter the spaced repetition deck, a grammar point, a language function, listening and speaking sentences, a writing task with useful language, and its own practice set.
- **Lessons** - short grammar, vocabulary and functions lessons, with every example readable aloud.
- **Practice** - ten questions a set from a bank of about 140, corrected the moment you answer, with the reason.
- **Listening** - the browser's speech synthesis reads each sentence; slow mode and text reveal.
- **Speaking** - speech recognition compares what the student says with the target sentence.
- **Words** - a deck of about 150 words scheduled with FSRS, the open-source spaced repetition algorithm.
- **Games** - rapid fire and sentence builder, best score kept on the device.
- **Exam practice** - two original reading and writing papers in the shape of the real test, each with its own saved draft.
- **Offline** - a service worker caches the shell and the app opens without a connection.

All passages, exercises and the practice paper are written for this site. Nothing is copied
from ministry papers or textbooks, and there are no invented statistics or testimonials.

The unit themes and the grammar and function lists follow the ministry's English language
guidelines for secondary schools (2007), which set the syllabus for the second year
baccalaureate in all streams.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell, styles and the views |
| `app.js` | Navigation, exercise logic, speech, FSRS scheduler, games |
| `data.js` | Core lessons, exercise bank, listening and speaking sets, practice paper |
| `units.js` | The ten syllabus units and the extra practice bank |
| `manifest.webmanifest` | Web app manifest with PNG icons |
| `sw.js` | Offline cache |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App icons |
