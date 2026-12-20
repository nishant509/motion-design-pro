# Approach: 5-second animated logo reveal

## Categories and references used

- design-principles-and-composition: `references/design-principles-and-composition.md`
- color-and-style: `references/color-and-style.md`
- animation-fundamentals: `references/animation-fundamentals.md`
- principles: `references/principles.md`

## Steps and decisions

1. Build the still frame first. Design comes before motion [T: 01-design-principles-and-composition.txt].
2. Put the logo inside a frame within a frame. A frame inside the frame contains attention in one area [T: 01-design-principles-and-composition.txt]. The inner frame is a thin border [G].
3. Keep large negative space around the logo. Negative space is a decision, not laziness, and it can make a title card feel premium [T: 01-design-principles-and-composition.txt]. The Apple 60% empty space figure is an example, not a rule [T: 01-design-principles-and-composition.txt], so no exact empty-space percentage is claimed here.
4. Set hierarchy in this order: logo first, tagline second, border last. Hierarchy is the order the viewer sees things [T: 01-design-principles-and-composition.txt]. Logo size 150px and tagline size 34px are [G]; no hierarchy size value is given in the transcripts.
5. Give colors clear jobs. The dark background is dominant, off-white text supports, and one accent bar is the action color. The 60-30-10 rule is roughly 60% dominant, 30% supporting, 10% action [T: 02-color-theory.txt]. Exact hex colors are [G]; transcripts give no hex codes.
6. Animate the border drawing in, then the logo rising with a spring, then the tagline fading in. Keyframes tell the software what should happen at a moment in time [T: 04-complete-guide-learning-motion-design.txt]. Easing makes motion go slow to fast or fast to slow instead of linear [T: 04-complete-guide-learning-motion-design.txt]. Frame timings and spring values are [G]; no easing curve or duration value is given in the transcripts.
7. Hold the finished frame until the end. Duration is exactly 5 seconds from the request: 5 x 24 fps = 120 frames. The 24 fps choice is [T: 03-claude-remotion-premium-motion-graphics.txt]. Hold length inside the 5 seconds is [G].
8. Check contrast in grayscale. If text and background become the same gray, contrast is not enough [T: 02-color-theory.txt]. Off-white text on a near-black background passes this check by brightness difference [G].

## Quality checklist result

- [x] PAGE is answered [T: 05-viral-project-breakdown-page-framework.txt].
- [x] The frame works as a still image before motion [T: 01-design-principles-and-composition.txt].
- [x] Hierarchy is clear: logo first [T: 01-design-principles-and-composition.txt].
- [x] Grayscale contrast check passes [T: 02-color-theory.txt].
- [x] Negative space is used on purpose [T: 01-design-principles-and-composition.txt].
- [x] Colors have clear jobs, roughly 60-30-10 [T: 02-color-theory.txt].
- [x] Easing is applied; nothing moves linearly [T: 04-complete-guide-learning-motion-design.txt].
- [x] Text stays readable during the final hold [G].
- [x] Export is 5 seconds at 24 fps, matching the request duration [G].
- [x] Every value is labelled [T: filename] or [G].
