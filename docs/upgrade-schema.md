# Upgrade schema and data format

Drafted 2026-10-16, adapted from The Belt Equation's node schema (`docs/node-schema.md` in
that repository). The Belt Equation gives every event a probability; The Upgrade Tree gives
every upgrade a **stage** instead, a rung on a fixed ladder from "idea only" to "in wide use",
with the date and the public record that put it there. This document is the source of truth
for the record layout, and the export script (`scripts/export.py`) refuses any file that does
not follow it, so the website can never show a record that breaks these rules.

Plain language throughout. On the public site an "upgrade" is an upgrade, a "branch" is a
branch and a "stage" is a stage; the words "node", "leaf", "criterion" and "schema" stay in
this folder and in the scripts.

## What an upgrade is

An upgrade is one specific technology that changes how a human body or mind works: a device, a drug,
a procedure or a practice. It has a plain name, a description, a test that says what would count
as a person having it (so that two readers agree), a source that says who settles that, a place
on one of the seven branches, and a stage. An upgrade without a test is not an upgrade.

## The stage ladder

Five rungs, in order. An upgrade sits on the highest rung it has reached, and the rung never
moves down: if a device is later withdrawn, the record says so in `status` and `notes`, but the
stage stays, because it records what has happened.

| key | shown as | what it means |
|---|---|---|
| `idea-only` | Idea only | Proposed or worked on, but not yet shown to work in any living animal. |
| `shown-in-animals` | Shown in animals | Shown to work in a living animal, in a peer-reviewed report. |
| `first-human` | First human | At least one person has had it, with a public record of that. Approval not required: a thing done against the rules still counts as having happened. |
| `in-clinical-use` | In clinical use | A regulator somewhere has approved it, or it is in routine use in a named clinical setting, so a doctor can give it to a patient outside a trial. |
| `in-wide-use` | In wide use | Available to the general public in at least one country without needing to join a trial, and taken up by many people (a count the record names). |

The headline count on the home page is the number of upgrades at `first-human` or above.

**An upgrade's own test comes first.** The meanings above are the usual case. Where an upgrade's
`resolution` asks for more than its rung's meaning (a measured result, not only a person treated),
the `resolution` decides. Decided by John on 2026-11-09, on the partial cell-resetting entry: people
had been treated, but its test asks for a peer-reviewed report of a measured sign of aging turned
back, so it stays at `shown-in-animals`. Written into this document on 2026-12-13, after the first
Drift Review sitting found the decision on no public page and not in this layout.

**The upgrades are chosen examples.** The first list of 2026-10-16 was proposed by Claude and
accepted by John as listed; it grows through the disagree page. So the headline can move because the
list changed as well as because the world did, and the changelog says which.

## File format and layout

TOML, one file per branch, read by Python's standard library (`tomllib`). Plain text with
comments, one field per line, multi-line text for prose.

    data/
      branches.toml       the seven branches, in order
      senses.toml         upgrades under Senses
      movement.toml       upgrades under Movement and body
      mind.toml           upgrades under Memory and thinking
      mood.toml           upgrades under Mood and drive
      lifespan.toml       upgrades under Lifespan and repair
      inheritance.toml    upgrades under Inheritance
      link.toml           upgrades under The link to machines
      bandwidth.toml      the brain-to-machine bandwidth series (added 2026-10-16, see below)
      claims/             one TOML file per claim (added 2026-10-16, see below)
      readings/           one TOML file per weekly reading (added 2026-10-16, see below)
      headline.json       the headline file, written by the export and never by hand
                          (added 2026-10-17, see below)

Each branch file is a list of `[[upgrade]]` tables. A branch file may be empty but for
comments. Ids must be unique across all files.

## The branch record (`branches.toml`)

| Field | Required | Meaning |
|---|---|---|
| `key` | yes | Short lowercase word; the file name and the web address. Never renamed. |
| `order` | yes | Position, 1 to 7, as the branches are listed on the site. |
| `name` | yes | The plain name shown on the site. |
| `tagline` | yes | One line under the name. |
| `meaning` | yes | A short paragraph on what the branch covers and what an upgrade under it does. |
| `figure_region` | yes | Which part of the home page figure this branch shades; one of `senses`, `movement`, `mind`, `mood`, `lifespan`, `inheritance`, `link`. |

## The upgrade record

Required fields are marked. Everything else may be left out until it is known.

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Stable identifier: the branch key, a dash, then a short lowercase slug with dashes, like `senses-implant-restores-sight-to-a-blind-person`. Never renamed once published; retire it with `status = "superseded"` and point to the replacement. |
| `added_on` | yes | The day the entry was first written into the record (`2026-10-16`). The About page's day-by-day list is built from it. Added 2026-12-13. |
| `name` | yes | Plain-language name, one line, readable by someone outside the project. |
| `branch` | yes | One of the seven branch keys. Must match the file it lives in. |
| `description` | yes | Two to four sentences: what the upgrade is and why it is on the tree. |
| `resolution` | yes | What would count as a person having this upgrade, stated so that two people reading it would agree. The site calls this "what would count". |
| `source` | yes | Who or what settles it: a named public record, regulator, journal or report type. "Common knowledge" is not a source. |
| `horizon` | yes | `"leaf"` (could move a stage within 1 to 5 years), `"mid"` (5 to 20 years), `"root"` (longer) or `"top"` (already in wide use, so there is no next rung; added 2026-10-16 when the first list was written). The site shows this in plain words. |
| `status` | yes | `"tracked"` (live), `"withdrawn"` (the technology left the market or the clinic; the stage stays), or `"superseded"` (replaced by another entry). |
| `superseded_by` | if superseded | Id of the replacement. |
| `depends_on` | no | List of ids that must reach `first-human` before this one can. Empty or absent means none. |
| `stage` | yes | One of the five ladder keys above. |
| `stage_reached_on` | unless idea-only | Date (YYYY-MM-DD) the current stage was reached, as the record below dates it. |
| `stage_record` | unless idea-only | A link to the public record that settles the current stage: the trial report, the approval notice, the confirmed news report. |
| `earlier_stages` | no | List of `{ stage, reached_on, record }` tables for rungs below the current one whose dates and records are known. The stage ladder on the site shows these dates. A rung with no entry is shown as reached with no date on record. |
| `long_shot` | no | `true` for an upgrade that current biology, engineering or physics does not yet allow. Long shots belong on the tree; the two fields below are how they earn their place. |
| `mechanism` | long shots | The believable sequence from the present to this upgrade, each step named in order. |
| `breaking_point` | long shots | The point where current biology, engineering or physics would have to give way, stated plainly. |
| `revisions` | no | List of `{ date, field, old, new, why }` tables, newest last, one per change to any field after the record's first commit. A stage change always gets one. |
| `verify` | no | List of plain-language claims in this record that were written from memory and not yet checked against a source. Cleared by checking each one and either deleting the line or correcting the record. |
| `watch` | no | List of extra search terms for the weekly reading (`docs/weekly-reading.md`): a product name, a trial name or a term of art that the plain words of the test would miss. A search aid only; nothing on the site rests on it. The reading may add a term (with a revision marked as its own); John may add or remove any. Added 2026-10-16. |
| `sibling` | no | The id of the matching leaf on Outrunning Ageing (outrunningageing.com; its `data/leaves/<id>.toml`), for the five lifespan-and-repair entries that site shares with this one. A lowercase slug with single dashes and no branch prefix, checked for shape only. The upgrade page links to the leaf's page there, and the weekly reading compares the two stages (`docs/weekly-reading.md`, "The stage-agreement check"). The same field, by the same name, sits on the leaf there and names this entry's id. Proposed 2026-10-17; John ruled it as proposed the same day. |
| `notes` | no | Anything else worth keeping with the record. (The example entries seeded on 2026-10-16 said "EXAMPLE ENTRY" here; the real list replaced them the same day.) |

**No field not listed here.** An upgrade carrying any other field is refused by the export (added
2026-10-17 with `sibling`), so a misspelt field name is caught instead of silently ignored.

**No probabilities.** Ruled by John 2026-10-16: a stage, a date and a record say what has
happened; a probability would say what someone guesses, and this project does not guess.

## Rules the export script enforces

1. Every required field is present and every enumerated field has an allowed value.
2. Ids are unique across all files, and each upgrade's `branch` matches its file and names a
   branch in `branches.toml`.
3. A stage above `idea-only` has both `stage_reached_on` and `stage_record`, and the record is
   a web address.
4. Every entry in `earlier_stages` names a rung below the current stage, with a date and a
   record.
5. A long shot has both `mechanism` and `breaking_point`.
6. Every id in `depends_on` exists, and there are no cycles.
7. A superseded record names its replacement, and the replacement exists.
8. A `watch` list, when present, holds at least one term, each a line of text with something
   in it.
9. Every reading record in `data/readings/` follows the layout below: the file name is the
   reading's own date; the `[reading]` table has its six fields and a scope of `weekly` or
   `monthly`; `upgrades_read` equals the number of items; every item names an upgrade that
   exists, once per reading; every verdict is one of the four; every item lists at least two
   searches unless its verdict is `quiet` and `found` says why none was run; a `reused` line
   names one of the item's own searches and gives a reason; every verdict but `quiet` cites at
   least one source; a `stage-change` item names the rung it moved to, one above the rung it
   moved from, and both are ladder keys; and a `flagged` item carries `for_john`.
10. Every field on an upgrade is one of those listed in the upgrade record's table; an unknown
    field is refused (added 2026-10-17).
11. A `sibling`, when present, is a lowercase slug with single dashes (added 2026-10-17). The
    export does not check that the leaf exists on Outrunning Ageing, for the reason that site's
    own layout gives for not checking ours: a build on GitHub has no copy of the sibling
    repository, and a check that passes on one machine and skips on another is confusing. The
    weekly reading does the check that needs the other repository.
12. The committed headline file, `data/headline.json`, says what the record says (added
    2026-10-17, see "The headline file" below): `--check` refuses to pass while it is missing
    or carries a count, a rung total, a last-reading date or a latest bandwidth point that the
    record no longer gives. The day it was computed and the commit it came from may differ.
    `scripts/test_headline.py` tests the same thing from the outside.

If any rule fails, nothing is written and the build stops.

## Worked example

    [[upgrade]]
    id = "link-wireless-brain-implant-controls-a-computer"
    added_on = 2026-10-16
    name = "A fully implanted wireless brain chip lets a paralysed person control a computer"
    branch = "link"
    description = """..."""
    resolution = """..."""
    source = "The trial sponsor's own report, confirmed by a named news organisation or a peer-reviewed publication"
    horizon = "leaf"
    status = "tracked"
    depends_on = []
    stage = "first-human"
    stage_reached_on = 2024-01-28
    stage_record = "https://www.reuters.com/technology/neuralink-implants-brain-chip-first-human-musk-says-2024-01-29/"
    earlier_stages = [
      { stage = "shown-in-animals", reached_on = 2021-04-09, record = "https://neuralink.com/blog/monkey-mindpong/" },
    ]
    verify = ["The dates were written from memory; check both against the linked records."]
    notes = "EXAMPLE ENTRY, seeded 2026-10-16."

## The reading record (`data/readings/YYYY-MM-DD.toml`)

Added 2026-10-16 with the weekly reading (`docs/weekly-reading.md`). One file per run, appended
to the folder and never edited; a second run on the same day is `YYYY-MM-DD-2.toml`. The export
script validates every file and refuses to build if one fails. Dates are Pacific dates.

    [reading]
    date = 2026-10-16              # the Pacific date of the run; also the file name
    ran_at = "2026-10-17T05:40:00Z" # when it finished, universal time
    scope = "weekly"               # "weekly" (every tracked upgrade not at the top) or
                                   # "monthly" (every tracked upgrade, the first run of the month)
    upgrades_read = 33             # the number of items; the newest real record must read exactly the
                                   # upgrades its scope asks for (33 weekly, 35 monthly at 2026-10-18)
    searches = 71
    commit_before = "5a7a6d3"      # the record the reading read
    by = "hand"                    # optional: "hand" for a run done by a person in a session,
                                   # "scheduled" for the scheduled task; absent means scheduled
    test = false                   # optional: true marks a made-up fixture; the site says so

    [[item]]
    upgrade = "lifespan-organ-from-a-gene-edited-pig-keeps-a-person-alive"
    verdict = "noted"              # quiet, noted, stage-change or flagged
    queries = ["...", "..."]       # at least two, except a quiet item whose found says why; from the
                                   # reading of 2026-10-19 one of them is the register-aimed search
    register = ["fda.gov"]         # from the reading of 2026-10-19, every item: the sites that search
                                   # was limited to (a regulator, registry, journal or maker)
    found = "One to three sentences on what the week held, read against the test."
    sources = ["https://..."]      # required for every verdict but quiet; pages that were opened
    opened = ["https://..."]       # from the reading of 2026-10-19, every verdict but quiet: the
                                   # pages the reading opened and read; every source is among them
    moved_from = "first-human"     # stage-change only: the rung before
    moved_to = "in-clinical-use"   # stage-change only: the rung after, one above moved_from
    for_john = "..."               # flagged only: the change it would have made, the record,
                                   # and why it was not the scanner's to make
    ruling = "..."                 # optional, flagged only, added after the fact: John's ruling,
                                   # with his name and the date; the revision on the upgrade whose
                                   # reason names the reading's date is what clears the flag
                                   # (added 2026-11-09)
    reused = ["..."]               # a search first run for another upgrade and listed again:
                                   # the search as written in queries, that upgrade, and why it
                                   # bears on this one

The four verdicts: `quiet` (nothing about the upgrade turned up in the search results for the
week, which is not the same as nothing happening; also an older record the entry already holds),
`noted` (something relevant dated inside the week or new to the record, and no stage moves), `stage-change` (the next rung's test was met on a record of the
kind the entry names, and the reading moved the stage one rung), `flagged` (something the
reading may not do on its own, written up for John).

A stage change made by the reading also appears on the upgrade itself: the new `stage`,
`stage_reached_on` and `stage_record`, the old rung moved into `earlier_stages`, and a
`revisions` entry whose `why` begins `[reading YYYY-MM-DD]`. The export does not check that the
two agree, since the record is the truth and the reading is the account of how it got there;
a later reading that finds them apart flags it.

## What is not in the record

- **A probability.** See above.
- **The brain-to-machine bandwidth series.** The project's second number (how much
  information passes between a brain and a computer each second) has its own data file,
  `data/bandwidth.toml`, laid out below; it is not a field on an upgrade. (Seeded 2026-10-16.)
- **The claims.** What people have said about merging with machines is a separate record,
  `data/claims/`, laid out below. A claim never moves a stage (the tracker pattern's rule 6.1:
  talk and delivery are never mixed).
- **Opinion about whether an upgrade is good.** The record says what happened and who says so.

## The claim record (`data/claims/`, added 2026-10-16)

The claims are the project's record of talk: who said what about humans merging with or
upgrading themselves by machines, when, in what words, and where it can be checked. They were
kept in a TimeAssembler document ("Claims log") from 2026-10-16 until they moved here the same
day. The charter's "What counts as a claim entry" and "Sourcing standard" sections define them;
this section is the file layout. A claim never moves an upgrade's stage.

**One file per claim, not one per speaker.** A claim is one person saying one thing on one dated
occasion, and the record is read in date order, so each occasion gets its own file, named by its
date and then its id: `data/claims/2017-02-13-musk-world-governments-summit.toml`. The folder then
lists itself in date order, a restatement on a new date is a new file (the charter says repetition
is part of what the log shows), and two sessions adding claims never edit the same file. Moderate
to high confidence; a judgment call (Claude, 2026-10-16). The alternative is one file per speaker
holding a list of their claims: fewer files and a speaker's whole series in one place, at the cost
of ordering across files, a heavier diff for each addition, and a decision about where a claim
with two speakers goes.

Each file holds one `[claim]` table.

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | The file name without `.toml`: the date as far as it is known (`2017-02-13`, `2003-10` or `2005`), a dash, a short lowercase slug. Never renamed. |
| `added_on` | yes | The day the entry was first written into the record (`2026-10-16`). The About page's day-by-day list is built from it. Added 2026-12-13. |
| `speaker` | yes | Who said it, as a plain name. For a company's own statement, the company. |
| `role` | no | The role the speaker held at the time, where it matters. |
| `critic` | no | `true` when the entry is a critic of the merger idea, entered on the same terms as its advocates (the log marks these in their headings). |
| `when` | yes | The date of the occasion as a string: `YYYY-MM-DD`, or `YYYY-MM` or `YYYY` when the record settles no finer. Entries sort by this. |
| `when_note` | no | How the date was settled when it is inferred or approximate ("about", "inferred from the first archive capture"). |
| `released_on` | no | When the recording or text was published, if later than the occasion (a talk recorded in April and published in June). |
| `occasion` | yes | Where: a talk, an interview, a product event, a published essay, a book, a post. |
| `status` | yes | `"sourced"` (the speaker's own words, as recorded on that occasion, were reached) or `"unsourced"` (held on coverage only: a reporter's account, a paywalled text, a headline). An unsourced entry carries no quoted words. |
| `ruling` | no | A ruling of John's that the entry rests on, in one sentence, as the log records it. |
| `source` | yes | The primary source in prose: the recording or text, its identifiers (video id, DOI, ISBN, archive capture), how it was reached, and what could not be. For an unsourced entry, the coverage the entry rests on and who wrote it. |
| `source_url` | yes | The one address a reader should open: the recording, the text, or (unsourced) the coverage. |
| `source_locator` | no | Where in the source: a timestamp range, a page, a section. |
| `checked_how` | yes | How the words were checked: listened to, an official transcript, two automatic transcripts that agree, machine-made captions alone, the published text; and when. For a recording checked under the rule below it opens with one of the three set sentences. |
| `transcript_check` | no | The result of the check of a quoted recording (see "Checking quoted recordings"): a table `{ result, checked_on, whisper_model }` plus `settled_by` and `readings` where the two transcripts differed. Present exactly when `checked_how` opens with one of the set sentences. |
| `also_checked` | no | A list of `{ words, at }` items: wording other than the one quoted phrase that the account in `claimed` rests on (for example a word in an answer to a question), with its time in the recording. The check reads these as well; they are never shown on the page as quotations. |
| `captions_url` | no | Another upload of the same recording, to take the automatic captions from when `source_url` is a copy that has none (the check reads the captions of this one and the audio of `source_url`). Say in `source` why. |
| `words` | if sourced | The exact short phrase, at most one, without the quotation marks (the site adds them). At most twenty-five words. Forbidden on an unsourced entry. |
| `words_locator` | no | The timestamp or page of the phrase. |
| `claimed` | yes | What was claimed, in our own words, hedges and conditions kept. On an unsourced entry, what was reported, with the reporter named as the source of the paraphrase. |
| `not_in_source` | no | What a reader might expect to find in the source and does not. |
| `bears_on` | yes | Branch keys and upgrade ids the claim bears on; may be empty. Every entry must exist. |
| `bears_on_note` | no | The log's own words on what the claim bears on and why. |
| `coverage` | no | List of news or secondary accounts that carried the remark, in prose, so a reader can see how it spread. |
| `paraphrase` | no | A table `{ repeated, seen, differs, primary_found }` for a version that circulates as a quote: the repeated version in our words, where it was seen, what differs from the source, and `primary_found = false` when no primary source with the repeated words was found after checking. |
| `why_here` | no | Why the entry is in the record when that is not obvious. |
| `notes` | no | Anything else worth keeping: attribution notes, leads not entered, related works not reached. |
| `verify` | no | Plain-language claims in the entry not yet checked against a source, as on an upgrade. |

Two more files sit beside the claims and are exported with them:

- `data/claims/not-entered.toml`: `[[checked]]` items, each `{ who, role, checked, result }`, for a
  speaker who was looked for and not found on any dated occasion (the charter: exclusions are
  written down); and `[[to_add]]` items, each `{ lead, status }`, for occasions noted and not yet
  checked. Neither is a claim and neither appears in the count of claims.

**Rules the export script enforces for claims:** every required field; `status` one of the two
values; `when` in one of the three date forms and matching the start of the file name; `id`
matching the file name; `source_url` a web address; `words` present on a sourced entry and absent
on an unsourced one, and at most twenty-five words; every `bears_on` entry an existing branch key
or upgrade id; a `paraphrase` table with all four of its fields; a `transcript_check` table that
is complete for its result (below), with `checked_how` opening with the sentence for that result;
`also_checked` items that each carry `words` and `at`.

### Checking quoted recordings (ruled 2026-10-17)

John ruled on 2026-10-17 that he will not check quoted passages by ear: automatic captions are
acceptable, and the project adopts an automated check that settles quoted words without him. The idea
is his and was approved that day; John ratified the wording below, as Claude proposed it, the same day ("yes to all").

**The rule.** A quoted passage from a recording counts as checked when two independent automatic
transcripts agree on the quoted words: the platform's own automatic captions, and a local Whisper
transcription of the audio (a speech-recognition program from OpenAI, run on this Mac). Agreement is
tested word for word, ignoring case, punctuation and filler sounds (uh, um); a hyphen counts as a
space; every other difference in a word counts.

**When they differ.** A difference on any quoted word is a flag, and the record shows both readings.
It is settled by a third source, tried in this order:

1. a larger local Whisper model (the same audio, a bigger model);
2. an official transcript of the occasion;
3. the speaker's own published text.

A difference that no third source settles stays open: the record says so and shows every reading, and
the passage is not counted as checked.

**What the rule does not do.** It checks the words, not what the claim means. It never changes a
claim's date, its status (sourced or unsourced) or its account in `claimed`; a transcript that shows a
quoted passage saying something materially different is reported and the record is left as it is for a
person to rule on. Two machines can be wrong in the same way, and the rule does not claim they cannot:
it claims only that the quoted words are what two independent programs heard. It does not apply to a
recording that cannot be fetched, or to one with no automatic captions; those keep the wording they had.

**How a record carries it.** `checked_how` opens with one of three set sentences, and the rest of it
says what was compared, when, and which Whisper model:

| `transcript_check.result` | `checked_how` opens with |
|---|---|
| `"agree"` | `Two automatic transcripts agree.` |
| `"settled"` | `Two automatic transcripts differ on a word; settled by a third source.` |
| `"open"` | `Two automatic transcripts differ on a word; not settled.` |

`transcript_check` fields: `result`; `checked_on` (date); `whisper_model` (the model that made the
second transcript, for example `"mlx-community/whisper-large-v3-turbo"`); for `"settled"`,
`settled_by` (`"larger-model"`, `"official-transcript"` or `"speaker-text"`) and `settled_with` (the
model, document or text, in plain words); for `"settled"` and `"open"`, `readings`, a list of
`{ passage, captions, whisper, third }` items, each a plain string (`third` is empty when open).
The first transcript is always the platform's captions of the same recording. When a passage is settled
or open, `checked_how` also writes the readings out, so a reader of the page sees them.

The check is made by `scripts/check_quotes.py` (how to run it: `docs/check-quotes.md`), which prints
a table and never writes to the record; a person applies the result by hand.

## The bandwidth series (`data/bandwidth.toml`, added 2026-10-16)

The project's second number: the best demonstrated rate at which information has passed from a
brain to a machine, over time, against the rates a reader already has (typing, speech). One file,
not a list on the link branch's upgrades: a point is a measurement, an upgrade is a capability,
and most points come from papers that also settle an upgrade's stage, so a point names the upgrade
it belongs with rather than living inside it. High confidence; the charter said "its own data
file". Alternative: a `bandwidth_points` list on each link-branch upgrade, which would scatter one
series over several records and leave the baselines nowhere to live.

Three kinds of table:

**`[[measure]]`**, one per kind of thing measured, since a rate of text and a rate of pointing
cannot share an axis without an assumption the source did not make:

| Field | Required | Meaning |
|---|---|---|
| `key` | yes | `text` (words or characters produced per minute) or `cursor` (bits per second of pointing at targets, the field's grid task). More may be added. |
| `name` | yes | Plain name for the chart. |
| `unit` | yes | The unit the chart's axis uses. |
| `conversion` | no | How a point in another unit is shown on this axis, stated once ("characters a minute are shown as words at five characters a word, the convention typing speed is measured by"). |
| `meaning` | yes | A sentence on what the measure is and is not. |

**`[[point]]`**, one per demonstrated figure:

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Lowercase slug, unique. |
| `added_on` | yes | The day the entry was first written into the record (`2026-10-16`). The About page's day-by-day list is built from it. Added 2026-12-13. |
| `date` | yes | Publication date of the paper or release, as the charter dates milestones. |
| `measure` | yes | A `measure` key. |
| `value` | unless `no_figure` | The figure, as the source gave it. |
| `unit` | unless `no_figure` | The unit the source used: `words a minute`, `characters a minute`, `correct characters a minute`, `bits a second`. |
| `plot_value` | computed | Written by the export script: `value` converted to the measure's axis unit (characters ÷ 5 for words), or absent when `no_figure`. Not written in the file. |
| `no_figure` | no | `true` when the source states no rate; the point appears in the table and not on the chart. Needs `note`. |
| `what` | yes | What was measured, in a sentence, with vocabulary and error rate where the source gives them. |
| `who` | yes | Who measured it: institution and named people. |
| `in_whom` | yes | The participant as the source describes them. |
| `repeated` | yes | Plain sentence: repeated in how many people and sessions, or a single participant, as far as the source shows. |
| `peer_reviewed` | yes | `true` for a paper; `false` for a maker's own release. |
| `source` | yes | Web address of the paper or release. |
| `source_note` | no | Where in the source the figure is, and anything a reader needs to read it right. |
| `upgrade` | no | The id of the upgrade this point belongs with. Must exist. |
| `verify` | no | Claims written from memory and not yet checked. |
| `note` | no | Anything else. |

**`[[baseline]]`**, one per reference line:

| Field | Required | Meaning |
|---|---|---|
| `id`, `measure`, `value`, `unit`, `source` | yes | As for a point. |
| `label` | yes | Short label drawn beside the line. |
| `who` | yes | Who measured it and in what. |
| `source_note` | no | Where in the source. |

**Rules the export script enforces:** every required field; every `measure` named exists; a
point has `value` and `unit` unless `no_figure`; units are from the list above and a point's unit
converts to its measure's axis; `source` is a web address; `upgrade` exists; ids unique. The
script also works out `best` per measure: the highest `plot_value` and its point.

## The headline file (`data/headline.json`, added 2026-10-17)

The one small file another site, or a person with a script, reads for the project's number
without rebuilding the project or scraping a page. It adopts lesson 1 of the family's lessons
ledger (`sentient-horizons/design/lessons.md`, "A published headline file"), which the
cross-project lessons review of 2026-10-17 (`design/reviews/2026-10-17-lessons-review.md`,
section 6) ranked as this site's first adoption; John ruled on 2026-10-17 that each project takes
its first adoption and that every tracker also serves the file from its own site. The family's
Projects page read the whole of `site/src/data/tree.json` from the repository until this file
existed.

Written by `scripts/export.py` on every run, from the same records as everything else, and never
by hand. Two copies: the committed one at `data/headline.json`, which other sites read from the
repository, and the one the build writes to `site/public/data/headline.json` (not committed) so
the site serves it at https://theupgradetree.com/data/headline.json. The two are byte for byte
the same.

| Field | Meaning |
|---|---|
| `computed_on` | The day the export ran (YYYY-MM-DD). |
| `commit` | The short commit the export ran from, or null when it cannot be read. |
| `last_reading` | The date of the latest weekly reading on record, or null before the first. |
| `method` | `document` (this file), `headline_stage` and its label, `status` (one line: the ruling the count rests on), and `to_verify`, the number of claims written from memory and not yet checked, across upgrades, bandwidth points and claims; there are no estimates here to grade, so this count is the nearest thing to how settled the number is. |
| `headline` | `count` (upgrades at the headline rung or above), `total` (upgrades not superseded), `stage` and `words`, the count in the sentence the home page prints under it. |
| `by_stage` | The five rungs in order, each with `key`, `label` and `count`. |
| `second_number` | The bandwidth series: `latest`, the point with the latest date (its id, date, measure, value, unit, the value on the chart's axis, whether peer reviewed, and the upgrade it belongs with), `best`, the best figure so far on each measure, and `points`, how many there are. |
| `counts` | Branches, upgrades, long shots, claims, readings on record, flagged items waiting on John, entries linked to Outrunning Ageing. |
| `site` | The site's address and the path the file is served at. |

**The check.** Rule 12 above: `python3 scripts/export.py --check` refuses to pass while the
committed file is missing or stale, comparing everything but `computed_on` and `commit`, which
change with every run and every commit. So a reading that moved a stage, or a session that
edited the record, and forgot to run the export is caught before the deploy, which runs the
check first. The weekly reading's publish step runs the export before the check for this
reason. `scripts/test_headline.py` tests the check: the committed file is current; a missing
file is named; writing it twice changes nothing; a newer reading or a moved stage makes it
stale; doctored numbers are caught when the dates agree; the day and the commit may differ.

## Decisions (2026-10-16 and 2026-10-17)

Every row is ruled or was accepted with the first list. Five rows (the quoted-recordings check
and the cross-links) were proposed on 2026-10-17 and John ruled them as proposed the same day
("yes to all"). The last three rows are the adoptions from the cross-project lessons review of
2026-10-17, ruled by John the same day.

| choice | confidence | standard or judgment | alternative |
|---|---|---|---|
| A stage ladder of five rungs instead of a probability | high: John ruled it | John's ruling | a probability per upgrade, as The Belt Equation does; rejected because this project reports what has happened |
| The stage never moves down; withdrawal is a status | moderate | judgment call (Claude, while building) | let the stage fall when a device is withdrawn; costs the record its "furthest reached" meaning, which the headline count depends on |
| `first-human` counts whether or not it was allowed | moderate | judgment call (Claude, while building), consistent with the charter's "what has happened" framing | require approval for the rung; would push the 2018 gene-edited births off the ladder, which would misstate the record |
| One file per branch, TOML | high | standard in this family of sites | one file for everything; diffs worse |
| `earlier_stages` as an optional list rather than one field per rung | moderate | judgment call | five fixed date fields; simpler to validate, but most records will only ever know one or two dates |
| A fourth horizon value, `top`, for entries already in wide use (added 2026-10-16) | moderate | judgment call (Claude, while writing the first list) | force `root` on them and let the page say "longer than 20 years, if ever" about a thing that is finished; misleading |
| The stage date for an event the record itself dates (a birth, an operation) is the event's date; for a trial or study it is the publication date (2026-10-16) | moderate | judgment call, following the charter's "dated by the event, not by the coverage" | always the publication date; simpler, but puts the first pig heart in June instead of January |
| One file per claim under `data/claims/`, named by date then slug (added 2026-10-16) | moderate to high | judgment call (Claude) | one file per speaker; fewer files, worse ordering and diffs |
| The bandwidth series as one file with measures, points and baselines, not a list on upgrades (added 2026-10-16) | high: the charter said its own file | the charter | points on each link-branch upgrade; scatters one series |
| Two measures (text and pointing) on separate axes rather than one axis in bits per second (added 2026-10-16) | moderate | judgment call (Claude) | convert everything to bits a second; needs assumptions about vocabulary and error rate the sources did not make, which the record refuses to add |
| Characters a minute shown as words at five characters a word (added 2026-10-16) | high | standard practice (how typing speed is measured) | plot characters and words as separate measures; three charts for five points |
| An optional `watch` list of search terms on the upgrade, which the weekly reading may add to (2026-10-16) | moderate | judgment call (Claude, while building the reading); The Belt Equation has the field but its scanner may not add to it | watch terms are John's alone; costs a flagged item for every missing product or trial name |
| The reading record as its own folder of dated TOML files, one per run, never edited (2026-10-16) | high | standard in this family (The Belt Equation's `data/scans/`) | a single growing file; worse diffs, and an edit to an old run would be invisible |
| Four verdicts, with `stage-change` in place of The Belt Equation's `moved` and `resolved` (2026-10-16) | high | judgment call; this tree has a rung, not a number and a yes | keep `resolved` for the top rung; the badge would say nothing the rung does not |
| The claims page keeps the name "The claims" (/claims/), with "Claims" as its short handle in the top bar (question raised 2026-10-16; John ruled it 2026-10-17: "yes to all") | high: John ruled it | John's ruling | a name that describes the page more (for example "What people have said"); clearer to a new reader, but longer in the bar and unlike the sibling sites' pages, which the tracker pattern names by the same plain noun |
| The 2006 BrainGate paper stays on the bandwidth series as its starting mark with `no_figure = true`: it shows in the table and not on the chart (question raised 2026-10-16; John ruled it 2026-10-17) | high: John ruled it | John's ruling | drop the point until a later paper gives a rate; keeps every dot on the chart a measured figure, but loses the series' first mark and the 2006 date it descends from |
| Neuralink's maker-reported 8.0 bits a second (2024-05-08) belongs on the pointing chart, drawn as a hollow dot, labelled "the maker's own release" in the legend and in the table, and counted in the best-so-far line, with the best peer-reviewed figure (4.16, Stanford, 2017) named beside it (question raised 2026-10-16; John ruled it 2026-10-17) | high: John ruled it | John's ruling | leave it in the table only and let the chart show peer-reviewed figures; keeps the chart to checked papers, but hides the highest figure anyone has claimed |
| A quoted recording counts as checked when the platform's automatic captions and a local Whisper transcription agree on the quoted words; a difference is settled by a larger local model, then an official transcript, then the speaker's own text, else stays open (proposed 2026-10-17; John approved the idea that day and ruled the wording as proposed the same day: "yes to all") | moderate: the idea is John's, the wording was Claude's proposal | John's ruling on a judgment call (Claude); the two-independent-sources shape is standard in transcription checking, the order of the third sources is not | listening by ear (John ruled against it on 2026-10-17); or captions alone, which cannot catch a word that the captions get wrong |
| Filler sounds (uh, um, er) are not compared, and a hyphen counts as a space (2026-10-17) | high | judgment call (Claude, while building the check) | compare them as written; the two transcripts write fillers differently and the check would flag differences nobody cares about |
| `transcript_check` as a small table in the claim record, with `checked_how` opening with a set sentence (2026-10-17) | moderate | judgment call (Claude) | prose in `checked_how` alone; simpler, but then nothing can check that a record that says "agree" has a date and a model named |
| An optional `sibling` field on the upgrade, holding the id of the matching Outrunning Ageing leaf, by the same name that site uses for the field pointing back here; set on the five lifespan-and-repair entries; checked for shape only; the upgrade page links across and the weekly reading compares the stages (proposed 2026-10-17; John ruled it as proposed the same day: "yes to all") | high that the field belongs here: the Outrunning Ageing kickoff's item 7 (ruled by John 2026-10-16) says each entry carries the other's id, and that site's five leaves already carry ours. Moderate on the name: `sibling` is what the other site chose, and one name on both sides is simpler than two | following the kickoff's ruling; the name and the shape check are judgment calls (Claude) | a web address instead of an id (`sibling_url`), which needs no knowledge of the other site's page layout but breaks silently if that site moves its pages, and cannot be compared with its records; or checking that the leaf exists by reading the sibling repository, rejected for the reason in rule 11 |
| Unknown fields on an upgrade are refused (proposed 2026-10-17; John ruled it as proposed the same day: "yes to all") | high | standard practice for a strict validator; both sibling sites do it, and this one did not until now | leave unknown fields ignored, as before; costs nothing today and lets a misspelt `sibling` or `watch` vanish without a word |
| A headline file, `data/headline.json`, written by the export from the records and never by hand, with the count and its words, the five-rung totals, the bandwidth series' latest point, the day computed, the last reading's date and a method status line; `--check` refuses a missing or stale copy (lesson 1 of the family's lessons ledger; the lessons review of 2026-10-17 ranked it this site's first adoption; ruled by John 2026-10-17) | high that the file belongs here: John ruled it, and the three sibling trackers already publish one. Moderate on the shape: the field names follow The Quiet Galaxy's and The Belt Equation's (`computed_on`, `last_reading`, `method.status`) so one reader can read all four, and the check ignores the day and the commit because both change with every run | John's ruling; the shape and the check are judgment calls (Claude), with the check copied from The Belt Equation's `scripts/test_headline.py` | let the parent keep reading the whole `tree.json` (35 kilobytes for one number, and no last-reading date in a stable place); or a check that also compares `computed_on`, which would fail every build on a day no export ran |
| The headline file is also served from the site, at `/data/headline.json`, as a copy the build writes to `site/public/data/` from the committed file (ruled by John 2026-10-17 for every tracker, from the lessons review's section 9) | high: John ruled it; a reader who knows only the site can find the number | John's ruling; the copy being generated and not committed is a judgment call (Claude) | commit the public copy as well, so the repository holds the file twice and the two can drift; or serve it with a redirect to the repository's raw address, which depends on GitHub |
| A subject notice, one line in every page's footer between the attribution line and the parent line, in the place and register of Outrunning Ageing's medical notice: "This site records what has been shown and what has been promised about changing a human being on purpose. It recommends nothing, and nothing on it is medical advice." (lesson 23; the review left it to John; ruled by John 2026-10-17); "on purpose" became "with technology" on 2026-10-21, site wide, by John's decision | high: John ruled it, and the site lists gene therapies, implants, drugs and psychedelics a reader might act on | John's ruling; the wording is a judgment call (Claude), Outrunning Ageing's sentence with the subject named | no notice, as before, since the site reports a count and not a treatment; or the sentence repeated on the home, method and disagree pages as Outrunning Ageing does, which can follow if John wants it |
