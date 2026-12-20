# Approach: title card from a complementary palette

## Categories and references used

- color-and-style: `references/color-and-style.md`
- design-principles-and-composition: `references/design-principles-and-composition.md`

## Steps and decisions

1. Decide purpose and feel first. Purpose and overall feel come before choosing a palette [T: 02-color-theory.txt].
2. Pick a complementary pair. Complementary colors sit opposite on the color wheel, such as blue and orange, with strong contrast between them [T: 02-color-theory.txt]. The worked example is an orange title on a dark blue background drawing attention to the title [T: 02-color-theory.txt]. This example follows that example.
3. Assign color jobs with 60-30-10. Roughly 60% dominant color, 30% supporting color, and 10% action color [T: 02-color-theory.txt]. Here dark blue is dominant, a lighter blue panel supports, and orange is the action color on the title and one bar [G] for the exact split in code. Percentages are rough, not exact pixel counts [T: 02-color-theory.txt], so the code does not claim a measured pixel ratio.
4. Do not use both colors at full saturation everywhere. Full saturation on both complementary colors can look like a Holi poster instead of a design [T: 02-color-theory.txt]. The blues are deep and muted, and orange is kept to the title and bar [G] for exact saturation values.
5. Exact hex colors are [G]. Transcripts give color names and roles, not hex codes. Adjust hue, saturation, and value before replacing a color completely [T: 02-color-theory.txt].
6. Grayscale check step: view the finished frame in temporary grayscale. If the title and background become the same gray, contrast is not enough [T: 02-color-theory.txt]. Bright orange on dark blue differs in brightness, so the title stays separate in grayscale [G]. Bright red text on bright blue is the failure case to avoid, because similar brightness can make a title disappear [T: 02-color-theory.txt].
7. Keep hierarchy simple: title first, subtitle second. Hierarchy is the order the viewer sees things [T: 01-design-principles-and-composition.txt]. Font sizes are [G].
8. Animate the panel in, then the title rises, then the bar grows. Easing is applied instead of linear motion [T: 04-complete-guide-learning-motion-design.txt]. Timings and curves are [G].

## Quality checklist result

- [x] PAGE is answered [T: 05-viral-project-breakdown-page-framework.txt].
- [x] Purpose and feel decided before palette [T: 02-color-theory.txt].
- [x] Complementary pair used with clear roles [T: 02-color-theory.txt].
- [x] Colors have clear jobs, roughly 60-30-10, not pixel-exact [T: 02-color-theory.txt].
- [x] Grayscale check step done in approach step 6 [T: 02-color-theory.txt].
- [x] Hierarchy is clear: title first [T: 01-design-principles-and-composition.txt].
- [x] Easing is applied [T: 04-complete-guide-learning-motion-design.txt].
- [x] Every value is labelled [T: filename] or [G].
