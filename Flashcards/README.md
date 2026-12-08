# Flashcards

Open `index.html` in a browser to study 216 Bulgarian question-and-answer cards in 10 sets. Select a set, click the card to show or hide its answer, and use the previous/next buttons to move between cards. No installation or server is required. Keep this folder beside `shared` so the common laboratory styles and navigation controls remain available.

- `index.html` — the interactive page.
- `flashcards.css` — card-specific styles, loaded after `../shared/style.css`.
- `flashcards.js` — set selection, answer toggling, and card navigation.
- `cards-data.js` — the cards used by the interactive page.
- [backup/flashcards.csv](backup/flashcards.csv) — an archived Teams export with module, set, card number, question, and answer columns. The Learning Activities and Teams Classwork link columns have been removed.

The CSV is a backup, not a file loaded by the page. Archiving a new Teams export does not automatically change the interactive cards. Decide separately whether an export should also update `cards-data.js`; when updating the page data, preserve the module, set name, card number, question, and answer for each card.
