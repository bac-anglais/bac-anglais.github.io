# BAC Anglais

English revision for the Moroccan baccalaureate, built as a static site and served by
GitHub Pages at **https://bac-anglais.github.io**

No account, no server, no tracking. Progress is stored in the browser's own storage.

## What is here

- **Lessons** - grammar, vocabulary and functions, with every example readable aloud by the browser.
- **Practice** - ten-question sets, corrected the moment you answer, with the reason.
- **Listening** - the browser's speech synthesis reads each sentence; slow mode and text reveal.
- **Speaking** - speech recognition compares what the student says with the target sentence and marks the words it heard.
- **Words** - a 36-word deck scheduled with FSRS, the open-source spaced repetition algorithm. Four ratings, real intervals.
- **Games** - rapid fire (45 seconds, streak counter, best score kept on the device) and sentence builder (tap the words in order).
- **Exam practice** - one original reading and writing paper in the shape of the real test.
- **Offline** - a service worker caches the shell, so the site opens without a connection after the first visit.

All lesson text, exercises and the practice paper are written for this site. Nothing is copied
from ministry papers, and there are no invented statistics, testimonials or other players.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell, styles and the seven views |
| `app.js` | Navigation, exercise logic, speech, FSRS scheduler, games |
| `data.js` | Lessons, exercises, vocabulary deck, listening and speaking sets, practice paper |
| `manifest.webmanifest` | Web app manifest (icons embedded as data URIs) |
| `sw.js` | Offline cache |
| `icon.svg` | App icon |

## Next

More lessons per unit, more papers, and PNG icon files for the install prompt.
