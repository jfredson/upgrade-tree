# One flagship picture for The Upgrade Tree: concepts and a first draft

Written 2026-12-22 for the picture dated 2026-12-23. This is a draft for John to look at. Nothing here is published, and no stage, count or test on the tree was changed.

- The picture: `docs/drafts/flagship-picture-2026-12-23.png` (2160 by 2700)
- The script that draws it: `scripts/flagship-picture.mjs` (run `npm ci` in `site/` once, then `node scripts/flagship-picture.mjs`)

## What the site already has

The home page has a simple figure made of blocks, with seven parts, one for each branch. Each part is shaded by the furthest stage that any upgrade in that branch has reached. It works as a menu: you click a part to open its branch. It names no upgrade, and because most branches have reached at least clinical use, most of it is a similar green. A stranger can't learn from it what has been done to anyone.

## What other publishers do

Pages opened on 2026-12-22:

- **[The Wound Man](https://en.wikipedia.org/wiki/Wound_Man)**, a surgeon's diagram from the 1400s and 1500s. One standing figure carries every injury in the place it happens, and early versions put words around him that send the reader to the right cure. This is the closest ancestor of what we want: one body used as a table of contents.
- **Fritz Kahn's [Man as Industrial Palace](https://www.nlm.nih.gov/exhibition/dream-anatomy/index.html?assetPath=section3_slide2)** (1926), in the National Library of Medicine's exhibition on anatomical art. I read the entry in the page's text; the image did not load for me, so I took nothing from how it is drawn.
- **[National Geographic's bionics feature](https://www.nationalgeographic.com/magazine/article/bionics-robotics-medical-technology)** (January 2010). The page now shows photographs of single devices, and the article is behind a paywall. An "interactive bionic body" that went with it is mentioned [elsewhere](https://www.therobotreport.com/a-better-life-with-bionics/), but I did not find it.
- **[IEEE Spectrum on living with a brain implant](https://spectrum.ieee.org/bci-user-experience)** (the magazine of an engineers' society). It has a diagram comparing three implants. Only its title loaded for me, so I know its subject, not its layout.
- **[An introduction to the bionic body](https://www.electronicspecifier.com/news/analysis/an-introduction-to-the-bionic-body)**, Electronic Specifier. The page mixes what exists with what "could" happen, and does not say clearly which is which. Marking that difference on every item is what our picture can add.

## The three concepts

### 1. The body map (drafted)

Every one of the 35 upgrades sits where it acts on a person, and its mark shows its stage. The head is magnified, because more than half of the list is there.

- **In five seconds a stranger learns:** 28 of these 35 changes have already been tried in a living person, and most of the work is in the head.
- **How it differs from the figure on the site:** it shows 35 named upgrades instead of seven shaded parts. It shows what has not worked in people as plainly as what has.
- **Weakness:** some upgrades have no single place. Three act through the whole body, four happen before birth, and two are outside the body. They get their own treatment in the picture.

### 2. Seventy years of firsts

A line of dates from 1957 (the first cochlear implant in the record) to 2026, with a mark for the day each upgrade was first tried in a person.

- **In five seconds a stranger learns:** this has been going on far longer than the news suggests.
- **How it differs:** the site's figure has no dates at all.
- **Weakness:** the record can't fill it yet. Several upgrades, such as the powered suit for walking, record the date of approval but not the date of the first person. Each missing date would have to be researched first.

### 3. The ladder

Five shelves, one for each stage, with all 35 names standing on the shelf they have reached.

- **In five seconds a stranger learns:** the crowd is on the middle shelf. 17 of 35 have been tried in someone and have not reached ordinary use.
- **How it differs:** it shows the distribution, which the figure hides by showing only each branch's best.
- **Weakness:** it is a table with a drawing around it. Nobody would stop scrolling for it.

## The pick, and why

The body map. I am fairly confident, about as sure as one can be before a stranger has seen it. It is the only one of the three where the picture itself carries information, since a reader already knows their own body. It also has the solar system map's structure: a place everyone recognizes, real things put where they are, and a magnifier over the crowded part. Labeled body maps are standard practice; magnifying the head is a judgment call.

The strongest alternative is the seventy years of firsts. Its cost is the research described above. It would make a good second picture.

Choices made in the draft that John may want to change:

- **Two entries are in brown because they moved up a stage in 2026:** the wireless brain chip and the gene therapy for inherited deafness. The AI assistant also carries a 2026 date, but that is the date of the survey that supports its stage, not of a change, so it reads "in wide use by 2026" and is not marked as new.
- **Marks are easier to tell apart than the site's shading.** The site uses five strengths of one green. At this size those blur together, so the first two stages are hollow and wide use has a ring. The colors are the site's light theme, plus light tints of its data green.
- **Short names.** The full names on the tree are too long for labels. Each short name was written from the entry, and two carry a warning from it: the eye implant was withdrawn from sale, and the learning result is disputed.
- **"The upgraded human"** could sound as if one person has all of this. The line under the title is there to correct that.

## Would an interactive version add something?

Yes, but less than the picture itself does. It could replace the home page figure: tap a mark to see the entry, its source and its test, and filter by stage. A slider over the years would be the best part, but it needs the missing first dates from concept 2. I would publish the still picture first and build the interactive one only if people respond to it.

## Where the facts come from

- **Stages, years, counts and the sentence under the title** are read by the script from `site/src/data/tree.json` and `data/headline.json`. Every stage above "idea only" has a public source on its entry's page.
- **The third line on the body labels** is taken from the entry's own description or notes.
- **"18 of the 35 act in the head"** is my count from where I placed each upgrade. It is not a figure the site publishes. It includes four upgrades of the eyes and ears, and counts drugs and therapies that act on the brain.
- The script stops if the tree gains or loses an upgrade that the picture does not place.

## Not verified

- **Places inside the head are approximate, and the picture says so.** The entries say in words where some implants go (the areas for movement, speech, touch and sight). For the depression and mood implants, the fear memory treatment, the thinking pill and the two "idea only" marks, the exact spot is my drawing choice, not checked against the papers.
- **The bladder, heart and spinal implant** are simple signs in roughly the right place, not anatomy.
- **I did not reopen the sources behind the 35 entries.** The picture relies on the record as it stood on `main` on 2026-12-22.
- **The last news reading, on 2026-12-19, covered 33 of the 35 upgrades.** The last to cover all 35 was on 2026-12-05. If the picture is published later, run the script again after the newest reading.
- **No one outside the project has seen it.** The five-second claims are my expectation, not a test.
