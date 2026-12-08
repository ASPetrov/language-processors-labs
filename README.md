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

All labs load `shared/style.css` for the common layout, task panels, form controls, code and tree presentation, and feedback styles. All labs also load `shared/script.js` for answer toggles, multiple-choice checks, clearing outdated assessments, and the collapsible mobile table of contents. Changes to these shared files apply to every lab.

Additional files are listed below. Local stylesheets load after the shared stylesheet; file paths are relative to the corresponding lab folder.

| Lab | Additional CSS | Additional JavaScript | Purpose and usage |
| --- | --- | --- | --- |
| 1, 2, 4, 6, 9 | — | — | Use only the shared styles and script. |
| 3 | `style.css` | `lab3.js` | Automata visualizations and regular-expression exercises. |
| 5 | `style.css` | `script.js` | Lexeme checks and the interactive scanner. |
| 7 | `style.css` | `lab7.js` | Step-by-step derivation and syntax-tree exploration with shared grammar-rule explanations. Tree styles are in the shared stylesheet. |
| 8 | — | `lab8.js` | Loaded on pages with step-by-step traces or branch selection. Task hints use the shared `details`/`summary` styling. |
| 10 | — | `lab10.js` | Loaded on the two interactive tree pages to show node roles, STUDENT rules, paths, and children. AST reading questions are part of Example 2. |
| 11 | — | `lab11.js` | Loaded on the tables page for step-by-step symbol-table construction. The scope example uses the shared tree styles. |
| 12 | `diagrams.css` | — | Loaded on the symbols and scopes pages for horizontally scrollable SVG diagrams. |
| 13 | — | `quiz-feedback.js` | Loaded on the quiz page to append the existing explanation to each assessment. |
| 14 | `machine-diagram.css`, `execution-trace.css` | `execution-trace.js` | Machine and frames pages use `machine-diagram.css` for SVG diagrams. The examples page uses `execution-trace.css` and `execution-trace.js` for two independent fixed-state execution traces. |

When copying or publishing an individual lab, include the sibling `shared` folder as well. For example, keep `lab3/index.html` and `shared/style.css` at those relative paths.

The repository root intentionally has no landing page. When publishing the root with GitHub Pages, link directly to each lab (for example, `lab3/index.html`) from Microsoft Teams Classwork.
