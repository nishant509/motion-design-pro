# Approach: lower third with a name and title

## Categories and references used

- typography-and-text-animation: `references/typography-and-text-animation.md`
- design-principles-and-composition: `references/design-principles-and-composition.md`

## Steps and decisions

1. State the gap first: no transcript teaches lower thirds directly. Every layout value in this example is [G]. The design rules below still come from transcripts.
2. Set hierarchy: name first, title second. Hierarchy is the order the viewer sees things [T: 01-design-principles-and-composition.txt]. Name size 56px and title size 30px are [G]; no hierarchy size value is given in the transcripts.
3. Check letter spacing instead of ignoring it. Typography and letter spacing change how type looks [T: 04-complete-guide-learning-motion-design.txt]. Exact spacing values are [G]; no letter-spacing value is given in the transcripts.
4. Place the block low and left, with clear margin from the frame edge. A grid keeps elements aligned and frames consistent [T: 01-design-principles-and-composition.txt]. Margin, padding, and bar sizes are [G].
5. Animate in order: accent bar grows, name slides in, title fades in after the name. Easing makes motion slow to fast or fast to slow instead of linear [T: 04-complete-guide-learning-motion-design.txt]. Frame timings and easing curves are [G].
6. Hold the text readable, then slide out at the end. Text must stay readable long enough to be read [G]. Hold and exit lengths are [G].
7. Keep brightness contrast strong. The eyes catch brightness difference more than color difference [T: 01-design-principles-and-composition.txt]. Check in grayscale: if text and background become the same gray, contrast is not enough [T: 02-color-theory.txt]. Off-white text on a dark panel passes by brightness [G]. Hex colors are [G].

## Quality checklist result

- [x] PAGE is answered [T: 05-viral-project-breakdown-page-framework.txt].
- [x] Hierarchy is clear: name first, title second [T: 01-design-principles-and-composition.txt].
- [x] Grayscale contrast check passes [T: 02-color-theory.txt].
- [x] Typography and letter spacing are checked [T: 04-complete-guide-learning-motion-design.txt].
- [x] Easing is applied; nothing moves linearly [T: 04-complete-guide-learning-motion-design.txt].
- [x] Text stays readable during the hold [G].
- [x] Nothing overlaps in a confusing way [G].
- [x] Layout values are stated as [G], because no transcript teaches lower thirds.
- [x] Every value is labelled [T: filename] or [G].
