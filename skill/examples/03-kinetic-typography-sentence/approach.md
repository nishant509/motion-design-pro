# Approach: kinetic typography for one sentence

## Categories and references used

- typography-and-text-animation: `references/typography-and-text-animation.md`
- color-and-style: `references/color-and-style.md`
- animation-fundamentals: `references/animation-fundamentals.md`

## Steps and decisions

1. Split the sentence into words. Animate one word at a time, in reading order. This follows the range selector text animation idea, where a selector animates part of a text layer [T: 05-viral-project-breakdown-page-framework.txt]. The transcript spelling is "rain selector"; range selector is the likely intended term, not certain.
2. Rebuild the selector as a per-word stagger in Remotion. That translation is [G]. Stagger of 7 frames per word is [G]; no stagger value is given in the transcripts.
3. Give each word a spring rise and fade. Easing makes motion slow to fast or fast to slow instead of linear [T: 04-complete-guide-learning-motion-design.txt]. Spring values and rise distance are [G]; no easing curve is given in the transcripts.
4. Highlight only two words, "Design" and "Motion", with the action color. Flashing a key figure directs viewer attention to it [T: 05-viral-project-breakdown-page-framework.txt]. The same attention idea is applied to key words here [G]. Colors have clear jobs, roughly 60-30-10 [T: 02-color-theory.txt]. Exact hex colors are [G].
5. Check letter spacing and line breaks. Typography and letter spacing change how type looks [T: 04-complete-guide-learning-motion-design.txt]. Font size 92px, spacing, and line width are [G].
6. Hold the full sentence readable at the end. Text must stay readable long enough to be read [G]. Duration 4 seconds at 24 fps is [G] for length and [T: 03-claude-remotion-premium-motion-graphics.txt] for frame rate.
7. Check grayscale contrast. If text and background become the same gray, contrast is not enough [T: 02-color-theory.txt]. Off-white and orange on near-black pass by brightness difference [G].

## Quality checklist result

- [x] PAGE is answered [T: 05-viral-project-breakdown-page-framework.txt].
- [x] Hierarchy is clear: highlighted words are seen first [T: 01-design-principles-and-composition.txt].
- [x] Grayscale contrast check passes [T: 02-color-theory.txt].
- [x] Colors have clear jobs, roughly 60-30-10 [T: 02-color-theory.txt].
- [x] Easing is applied; nothing moves linearly [T: 04-complete-guide-learning-motion-design.txt].
- [x] Typography and letter spacing are checked [T: 04-complete-guide-learning-motion-design.txt].
- [x] Full sentence stays readable during the final hold [G].
- [x] Every value is labelled [T: filename] or [G].
