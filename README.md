# Language Processors — Laboratory Exercises

Static HTML laboratories. Open a lab's `index.html` directly in a browser; no installation, build step, or web server is required. Keep the lab folders and `shared` together under the same parent folder.

- [Lab 1 — Language processors](lab1/index.html)
- [Lab 2 — Formal languages and grammars](lab2/index.html)
- [Lab 3 — Regular expressions, regular languages, and finite automata](lab3/index.html)
- [Lab 4 — STUDENT](lab4/index.html)
- [Lab 5 — Lexical analysis](lab5/index.html)
- [Lab 6 — Implementing the STUDENT lexical analyzer](lab6/index.html)
- [Lab 7 — Syntax analysis and the STUDENT grammar](lab7/index.html)
- [Lab 8 — LL(1) and recursive descent](lab8/index.html)
- [Lab 9 — LL(1) syntax analyzer for STUDENT](lab9/index.html)
- [Lab 10 — Abstract syntax trees (AST)](lab10/index.html)
- [Lab 11 — Semantic analysis and symbol tables](lab11/index.html)
- [Lab 12 — Symbol-table implementation in the teaching compiler](lab12/index.html)
- [Lab 13 — Type compatibility in STUDENT](lab13/index.html)
- [Lab 14 — Virtual machine and code generation](lab14/index.html)

[Interactive flashcards](Flashcards/index.html) — 216 Bulgarian question-and-answer cards with set selection, click-to-reveal answers, and previous/next navigation, using the common laboratory styles. The page opens directly in a browser with all cards ready to use. The page uses `Flashcards/cards-data.js` independently of the [Teams CSV backup](Flashcards/backup/flashcards.csv). See the [flashcards README](Flashcards/README.md) for the file organization and update policy.

All labs load `shared/style.css`, which contains the common visual styles originally based on lab1. Changes to this file apply to every lab. Labs 3, 5, and 7 also load their own `style.css` after the shared stylesheet for their interactive examples. All labs load `shared/script.js` for answer toggles, multiple-choice checks, clearing outdated assessments, and the collapsible mobile table of contents. Task panels, form controls, code typography, and neutral/success/error feedback share one set of styles in `shared/style.css`. Lab 3 then loads `lab3.js` for its automata and regular-expression exercises; lab 5 loads its own `script.js` for lexeme checks and the scanner. Lab 7 loads `lab7.js` for the step-by-step derivation and syntax tree, sharing one set of grammar-rule explanations. Lab 8 loads its own `lab8.js` on pages with step-by-step traces or branch selection; task hints use the shared `details`/`summary` styling. Lab 9 uses only the shared stylesheet and script, including the common multiple-choice checks. Labs 7 and 10 share the syntax-tree presentation in `shared/style.css`. Lab 10 loads `lab10.js` only on its two interactive tree pages to show node roles, related STUDENT rules, paths, and children; answer toggles use the common script. Its AST reading questions are part of Example 2. Lab 11 reuses the shared styles and script for semantic-analysis exercises and self-checks. Its tables page also loads `lab11.js` for the step-by-step symbol-table demonstration; the scope example reuses the shared tree presentation. Lab 12 reuses the shared styles and script for concise Java excerpts, scope exercises, answer toggles, and multiple-choice checks. Its symbols and scopes pages also load `diagrams.css` for readable, horizontally scrollable SVG diagrams. Lab 13 reuses the shared styles and grading script for type-compatibility rules, compiler excerpts, exercises, and self-checks; `quiz-feedback.js` appends the existing explanation to each assessment. Lab 14 reuses the shared styles and script for virtual-machine concepts, verified instruction listings, exercises, and self-checks. Its machine and frames pages load `machine-diagram.css` for their SVG diagrams; its examples page loads `execution-trace.css` and `execution-trace.js` for two independent fixed-state execution traces. Labs 3 and 5 have no footer.

When copying or publishing an individual lab, include the sibling `shared` folder as well. For example, keep `lab3/index.html` and `shared/style.css` at those relative paths.

The repository root intentionally has no landing page. When publishing the root with GitHub Pages, link directly to each lab (for example, `lab3/index.html`) from Microsoft Teams Classwork.
