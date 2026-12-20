# How this skill was built

This skill was built in 9 phases.
Each phase finished fully before the next one started.
After each phase, a report was written.
Work waited for the owner's "continue" before moving on.

## The 9 phases

### Phase 1: Workspace and transcripts

Folders were created for transcripts, the skill, and docs.
The owner supplied 5 tutorial transcripts.
They were saved in `transcripts/raw/`.
That folder is gitignored and stays local only.
Raw transcripts may be copyrighted.

The 5 transcripts cover:

1. Design principles and composition.
2. Color theory.
3. Claude and Remotion premium motion graphics.
4. A complete guide to learning motion design.
5. A viral project breakdown and the PAGE framework.

### Phase 2: Transcript notes

Every transcript was read fully, one at a time.
Nothing was skimmed.
Each transcript got a notes file in `transcripts/notes/`.
The notes hold 131 technique entries.
After merging duplicates, 120 distinct techniques remained.
A master index lists all 120.
Sponsor and promo segments were excluded from the notes.
They stayed untouched in the raw files.

### Phase 3: Skill plan

`docs/PLAN.md` mapped every technique to one category.
Coverage was checked by script.
Result: 120 of 120 techniques mapped.
None missing. None duplicated.
The plan also fixed the templates, examples, and script to build.

### Phase 4: SKILL.md

`skill/SKILL.md` was written in 222 lines.
It holds the workflow, intake questions, category map, and 14 golden rules.
Every golden rule is labelled with its transcript source.

### Phase 5: Reference files

13 reference files were written in `skill/references/`.
Total: 3,115 lines.
Each file stays under 500 lines.
The 10 category files hold all 120 techniques.
Each technique has a purpose, numbered steps, exact values, a Remotion
code example, do and don't lists, and a source label.
`principles.md`, `vocabulary.md`, and `conflicts.md` complete the set.

### Phase 6: Templates, examples, and script

11 templates were written in `skill/templates/`.
5 worked examples were written in `skill/examples/`.
Each example has a request, an approach, and output code.
`skill/scripts/validate-skill.py` was written to check the skill.
All 11 templates and all 5 example outputs were still-rendered in
Remotion and visually checked.
One bug was found and fixed before delivery.
The validator passed 14 of 14 checks.

### Phase 7: GitHub repo files

This phase adds the public repo files.
README, license, gitignore, changelog, and this document.
Creator credits and license details come from the repo owner.
They are never invented.

### Phase 8: Self-check

The whole skill is checked against a pass and fail list.
Structure, labels, numbers, links, and placeholders are verified.
Three test requests are walked through using only the skill files.
Any hole found is fixed and checked again.

### Phase 9: Prepare for GitHub

Git is initialized and the first commit is made.
`git status` is checked to prove `transcripts/raw/` is not included.
Nothing is pushed until the owner gives the repo URL.

## Labelling rules

Every technique, number, and rule carries a label.

- `[T: filename]` means it came from that transcript.
- `[G]` means general knowledge, or a translation into Remotion code.

Numbers are never invented.
Transcript values are copied exactly.
If a transcript gives no value, the skill writes "no value given".
After Effects techniques were translated to Remotion + React.
Every translation is labelled `[G]`.

## Conflicts are kept, not hidden

The transcripts disagree in places.
No winner was picked silently.
Both versions are recorded in `skill/references/conflicts.md`.
Examples: copying versus inspiration, tool routes, and paid courses.
The skill tells the AI to present both sides or ask the user.

## Honest limits

- Two transcripts end mid-sentence.
  The missing endings were not invented.
- One transcript starts a few seconds in.
  The missing opening was not invented.
- Sponsor segments were excluded from technique notes.
- Some transcript words look like transcription errors.
  The likely intended term is flagged, never stated as certain.
- Money and view figures in transcripts are speaker claims.
  They are labelled as claims, not verified facts.
