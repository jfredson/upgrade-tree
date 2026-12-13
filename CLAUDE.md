# The Upgrade Tree — instructions for Claude

The workspace `CLAUDE.md` in `~/Code` applies on top of this: plain language everywhere, no bare
ids without a plain label, absolute dates. Modelled on The Belt Equation's `CLAUDE.md`, 2026-10-16.

## What this repository is

A public tracker of how much of a human being we can change on purpose today, as a record
(`data/`), a schema (`docs/upgrade-schema.md`), an export script (`scripts/export.py`) and a
static website (`site/`, Astro, Cloudflare Workers). The project record (charter, claims log,
worklog, roadmap) lives in TimeAssembler under the project "The Upgrade Tree"; this repository
holds the data and the site, not the story.

## Rules of the record

- Every upgrade has a plain name, a test of what would count, a source that settles it, and a
  stage with a date and a public record. No probabilities (ruled by John 2026-10-16).
- A stage never moves down. A withdrawal is a status and a note.
- A claim written from memory goes in the entry's `verify` list until it is checked against a
  source. Never present an unchecked claim as settled.
- Ids are never renamed once published; supersede instead.
- `python3 scripts/export.py --check` must pass before any commit that touches `data/`. Run
  `python3 scripts/export.py` first: the check refuses a headline file (`data/headline.json`)
  that no longer says what the record says, and only the export rewrites it (2026-10-17).

## Public pages use no internal vocabulary

The Sentient Horizons design standard (section 1a, ruled by John 2026-10-08) applies: the words
"node", "leaf", "criterion", "schema", "horizon" and the like stay in `docs/` and `scripts/`.
On a public page an upgrade is an upgrade, a branch is a branch, a stage is a stage, and the
test is "what would count". Explain an idea in ordinary words before naming it.

## Public text is written for visitors

Decided by John on 2026-11-14, after a review of the live site found notes to him on public pages.
Each upgrade's `notes`, the reasons on its dated changes, a claim's text and every line of a weekly
reading except its search queries appear on public pages, so each is written for a visitor: what
changed or was decided, and why. Never who was told, who ruled or what is waiting for whom ("flagged
for John", "John's ruling", "waiting on me"), and never how the work was done (which computer, a
session, a routine, a pull request or a commit). A question for John goes on the roadmap, not in
the record. `scripts/check_site.py` reads the built site after every build and stops the deploy if
a page carries one of those phrases, the check The Belt Equation has run since 2026-10-27.

## The site does not show the change log

Raised on 2026-11-20 and agreed by John on 2026-12-13. Until then the About page printed `CHANGELOG.md` word for word, and
it showed visitors tool names, file names and two lines saying facts had been "written from
memory". Now the "story so far" part of the About page is built only from the records' own dated
changes (`scripts/export.py`, `what_changed`), one plain line per day: an upgrade moving up a
stage, a date revised, an upgrade, claim or speed-chart figure added, an entry brought up to date,
a reading run. This is how Outrunning Ageing has worked since 2026-10-18. What follows from it:

- `CHANGELOG.md` is the working record for whoever works on the repository. Nothing in it reaches
  a page, so it may name files and scripts. Before showing any other raw record text on a page,
  ask John.
- Every upgrade, every claim and every point on the speed chart carries `added_on`, the day it was
  first written into the record. The export refuses one without it.
- A change a visitor should be able to find is a dated revision on the record, not only a line in
  the change log.
- The words "from memory" on a built page stop the deploy. They are an alarm that a fact has not
  been checked against a source: check the fact, do not reword the line.

## Design

The site wears its own skin, "Plate" (paper, ink and one green; ruled by John 2026-10-16 from the
proposal in `sentient-horizons/design/proposals/upgrade-tree-skin-2026-10-16.md`), on the family's
shared skeleton (design standard, section 3a). `site/src/styles/skin.css` holds this site's tokens
for both themes and nothing else; `site/src/styles/global.css` imports it, then carries
`sentient-horizons/design/shell.css` copied unchanged with the version noted, then this site's own
rules below the marked line. Never edit the skeleton here; update the copy when the standard
changes. Light is the default theme; there is no backdrop; the figure is the picture. Every colour
is a token; data is shaded with `--accent-3`, the skin's data green. No web fonts.

## Commit on main and push

In an interactive session, commit on `main` and push at the end of each working session,
without asking (the same ruling as The Belt Equation's, John 2026-09-08: one author, a public
data-and-documentation project, no review benefit from branches). Commit messages are dated
year-month-day and written in plain language. Background-job sessions cannot push to `main`;
say so up front and open a pull request.

## Every design choice comes with confidence and an alternative

Before asking John to accept a design choice (a field, a rule, a page), give him the choice,
how confident you are and why, whether it is standard practice or a judgment call, and the
strongest alternative with its cost. Flag any proposal you would change yourself on reflection.
(Ruled by John 2026-09-08 for The Belt Equation; applies here.)

## End of a session

Worklog entry on the TimeAssembler project "The Upgrade Tree" with `repo = upgrade-tree`, the
roadmap kept to the next few real moves, a dated line in `CHANGELOG.md` for anything that
changed the record or the site, and the daily reflection, as the workspace `CLAUDE.md` says.
