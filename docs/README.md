# Bully-Guard

https://haroonriaz116.github.io/Bully-Guard/

Bully-Guard is an interactive bullying prevention game built in C and JavaScript that walks players through branching school life scenarios and a pre and post assessment to measure learning gains. A companion C program reads exported results and aggregates assessment scores and trait values across a group of players for classroom review.

## Files

* Game Page (index.html) — Hosts the game, guiding the player through the pre game assessment, six branching scenarios, the post game assessment, and a results screen comparing both scores.
* Styling (css/style.css) — Provides the visual styling for every screen of the game.
* Assessment Questions (js/quizData.js) — Contains the five multiple choice questions covering the definition of bullying, bystander behaviour, cyberbullying, and empathetic response, used before and after play.
* Scenarios (js/scenarios.js) — Defines the six scenarios set in a school hallway, group chat, cafeteria, locker room, online forum, and classroom, each with three responses and their effects on empathy, courage, and awareness.
* Game Controller (js/game.js) — Handles game flow, scoring logic, trait updates, and the CSV export of results.
* Analyzer (c/assessment_analyzer.c) — Reads exported result files and reports average pre and post scores, average percentage improvement, the number of players whose score increased, and average trait values across the group.
* Sample Data (data/) — Includes two example exported results, sample_result_1.csv and sample_result_2.csv.

The game and the analyzer are independent, so players can use the game on its own while educators run the analyzer afterward on the exported files.

## Tech stack

No build step, framework, or backend is required. The game is built entirely with plain JavaScript, HTML, and CSS, and the analyzer is a single C source file that needs only a standard C compiler such as gcc.

## Project structure

```
docs/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── quizData.js
│   ├── scenarios.js
│   └── game.js
├── c/
│   └── assessment_analyzer.c
└── data/
    ├── sample_result_1.csv
    └── sample_result_2.csv
```

## Running it locally

No installation or server is required. Clone the repository and open index.html directly in a browser:

```
git clone https://github.com/haroonriaz116/Bully-Guard.git
cd Bully-Guard/docs
open index.html      # or just double-click the file
```

For a closer-to-production experience, you can also serve the folder with any static file server, for example:

```
python3 -m http.server 8000
```

and then visit http://localhost:8000/index.html.

To build and run the analyzer, compile it with gcc and pass it any number of exported CSV files:

```
cd c
gcc -o assessment_analyzer assessment_analyzer.c
./assessment_analyzer ../data/sample_result_1.csv ../data/sample_result_2.csv
```

The analyzer prints a per player line followed by an aggregate report for the whole group.

## Design notes

The web game and the C analyzer are deliberately decoupled. The browser holds all game state in memory and never depends on the analyzer to function, while the analyzer only depends on the fixed Metric, Value format that the export function in game.js produces, so the two pieces can be developed, run, and graded independently of one another. The analyzer treats a result file as malformed and skips it whenever any of the five expected metrics is missing, rather than guessing at partial data, so an aggregate report only ever reflects complete and trustworthy player results.

## Contact

Haroon Riaz — haroonriaz116@gmail.com
