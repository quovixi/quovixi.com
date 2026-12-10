# quovixi.com

Created by Vicky Carmichael

[quovixi.com](https://quovixi.com/)

## Background

This project started life as my submission for CS50's Homepage problem set, to test my understanding of using HTML, CSS and JavaScript. I've since adapted it to be my personal site with resume and list of projects.

## Projects

My bigger projects (such as [rankly](https://rankly.quovixi.com), [LinkedInspo](https://linkedinspo.quovixi.com) and [RSVPcalc](https://rsvpcalc.quovixi.com)) live on their own subdomains, but the following projects live on quovixi.com directly:

### [/consonant](https://quovixi.com/consonant)

An overview of Consonant, the language-practice app I built for myself on CARLOS with Claude: record up to two minutes a day, Whisper transcribes it on your device, and your own AI reviews it. The app itself lives at [consonant.quovixi.com](https://consonant.quovixi.com) and is invite-only. The screenshots in `assets/consonant/` and the thumbnail are of its public sign-in page.

### [/serum](https://quovixi.com/serum)

An overview of Serum, the CRM and sales playbook I built for Tito on CARLOS with Claude, with a playable demo. The demo in `serum-demo/` runs entirely in the browser: it uses Serum's own stylesheet and markup, filled with made-up prospects (`data.js`), and a small script (`app.js`) handles ticking steps, moving stages and adding notes and to-dos in memory. A reload resets it.

### [/voice](https://quovixi.com/voice)

Twenty-one rules for guiding AI to write better user-facing copy, each with a before and after, and `downloads/VOICE.md` to use in other projects. The page builds itself from two Markdown files, so its words are edited there, not in the HTML: `downloads/VOICE.md` holds the rules (and is the download), and `voice-page.md` holds the heading, intro and closing. `voice.js` reads both; its format rules are at the top of the file. The tab title, link-preview text and a fallback heading stay in `voice.html`.

### [/resume](https://quovixi.com/resume)

A single page detailing my background, experience, education and skills. Makes liberal use of Bootstrap accordions.

### [/quonnections](https://quovixi.com/quonnections)

The first of several connecting wall style quizzes I have planned. The game dynamically shuffles the words, tracks player selections, and provides feedback for correct, incorrect, or near-miss guesses (e.g., "One away!"). Incorrect guesses are tallied, and correct groups are displayed as they're completed. A chance for me to practice grid layouts, DOM manipulation, and event handling.

### [/perfect-match](https://quovixi.com/perfect-match)

A name compatibility game I used to play as a kid, styled to look like a 90s kid's notebook. It counts occurrences of specific letters (L, O, V, E, S) in the combined names and reduces the counts through successive summations until a figure of 100 or less emerges, and this is presented as the "compatibility score" as a percentage. You can optionally toggle the calculation breakdown.

### [/playground](https://quovixi.com/playground)

Practicing my CSS skills by designing different themes for the Classic Tito widget. When a theme button is clicked, a function is called to edit the href attribute of the <link> element to load a new CSS file path (e.g., themes/clean.css), update the href attribute of the download link to point to the corresponding theme's CSS file, and adjust other styles dynamically, such as the background color of the widget container and the appearance of the download link. 

### [/anthologia](https://quovixi.com/anthologia)

A digital anthology of art and media I love. A Google Sheet acts as a lightweight CMS, and a serverless function securely retrieves data from the Google Sheets API. Filter items by category, click on an item to see my review and toggle spoilers. 
