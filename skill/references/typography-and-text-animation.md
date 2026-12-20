# Typography and Text Animation
## When to read this file
Read this file for animated titles, kinetic typography, lower thirds, and any text that must stay readable while it moves [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt]. Lower-third layout values are [G], because no transcript teaches lower thirds directly [G]. For hierarchy and negative space, also open design-principles-and-composition.md [T: 01-design-principles-and-composition.txt].
## Quick summary
Typography details, including letter spacing, change how work looks [T: 04-complete-guide-learning-motion-design.txt].
Simple text layers can carry layered intros [T: 05-viral-project-breakdown-page-framework.txt].
Text can sit behind a cutout subject [T: 05-viral-project-breakdown-page-framework.txt].
Flash or recolor text to direct attention [T: 05-viral-project-breakdown-page-framework.txt].
Code timing and size values in this file are [G] unless labelled [T:].
## Techniques
### Typography and letter spacing
- Purpose: Set type carefully, including spacing between each letter, because small typography details really change how work looks [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Set the type in a shared text style [G].
  2. Adjust letter spacing for the font size [G].
  3. Check the type looks better and stays readable.
  4. Reuse the same type style across scenes [G].
- Exact values: No letter-spacing value given [T: 04-complete-guide-learning-motion-design.txt].
- Code/setting example: title and lower-third type styles [G].
```tsx
const title = {fontSize: 96, letterSpacing: '-0.02em', // [G]
  lineHeight: 1.05, fontWeight: 800}; // [G]
const lowerName = {fontSize: 44, letterSpacing: '0.01em', fontWeight: 700}; // [G]
const lowerRole = {fontSize: 30, letterSpacing: '0.04em', opacity: 0.8}; // [G]
```
- Do this:
  - Adjust spacing between letters on purpose [T: 04-complete-guide-learning-motion-design.txt].
  - Keep name larger than role in a lower third [G].
- Don't do this:
  - Ignore letter spacing [T: 04-complete-guide-learning-motion-design.txt].
  - Shrink text until readability is lost [G].
- Source: [T: 04-complete-guide-learning-motion-design.txt]
### Range selector text animation
- Purpose: Animate a simple text layer in with a range selector effect, as part of a layered intro [T: 05-viral-project-breakdown-page-framework.txt]. Transcript spelling is "rain selector"; intended term is range selector [T: 05-viral-project-breakdown-page-framework.txt]. In Remotion, rebuild it as per-letter or per-word stagger [G].
- Steps:
  1. Split the sentence into words or letters in code [G].
  2. Give each unit a start frame offset [G].
  3. Animate opacity and position per unit [G].
  4. Hold the full sentence readable at the end [G].
- Exact values: No selector values given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: word-by-word kinetic typography [G].
```tsx
const frame = useCurrentFrame(); // [G]
const words = sentence.split(' '); // [G]
{words.map((word, i) => {
  const start = i * 6; // frames per word [G]
  const opacity = interpolate(frame, [start, start + 10], [0, 1], // [G]
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); // [G]
  return <span key={i} style={{opacity, marginRight: 18}}>{word}</span>; // [G]
})}
```
- Do this:
  - Nail fundamentals before assuming an effect is complex [T: 05-viral-project-breakdown-page-framework.txt].
  - Keep the final sentence fully readable [G].
- Don't do this:
  - Assume a text effect needs a complex build [T: 05-viral-project-breakdown-page-framework.txt].
  - Stagger so slowly the sentence never lands [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Rotoscope cutout with text behind subject
- Purpose: Rotoscope the person in the raw video, crop them out, keep the cutout as a layer, and put text behind it [T: 05-viral-project-breakdown-page-framework.txt]. In Remotion, use a pre-cut transparent subject image or video layer [G].
- Steps:
  1. Prepare a transparent subject cutout asset [G].
  2. Place the background layer first [G].
  3. Place the text layer above the background [G].
  4. Place the cutout above the text [G].
- Exact values: 2 layers in the described effect: text behind cutout plus duplicated outline layer [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: layer order in Remotion [G].
```tsx
<AbsoluteFill style={{backgroundColor: '#14141A'}}> // color [G]
  <h1 style={{position: 'absolute', top: 180, fontSize: 160}}>TEXT</h1> // [G]
  <Img src={staticFile('subject-cutout.png')} // asset [G]
    style={{position: 'absolute', bottom: 0, height: '85%'}} /> // [G]
</AbsoluteFill>
```
- Do this:
  - Keep the build to simple stacked layers [T: 05-viral-project-breakdown-page-framework.txt].
  - Check text edges hide cleanly behind the subject [G].
- Don't do this:
  - Put text above the subject when behind-subject depth is the effect [G].
  - Use a cutout with rough edges at full size [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Duplicate text as stroke-only outline
- Purpose: Duplicate the text layer, remove the fill, and add a stroke, making the stroke slimmer if needed [T: 05-viral-project-breakdown-page-framework.txt]. Transcript also mentions a gradient ramp for a translucent text hack in the same breakdown [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Render the filled text layer [G].
  2. Duplicate the same text with transparent fill [G].
  3. Add a text stroke to the duplicate [G].
  4. Offset or layer the outline for depth [G].
- Exact values: No stroke width given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: filled text plus outline copy [G].
```tsx
const word = {fontSize: 160, fontWeight: 900, margin: 0}; // [G]
<h1 style={{...word, color: '#F5F7FA'}}>TEXT</h1> // color [G]
<h1 style={{...word, color: 'transparent', // [G]
  WebkitTextStroke: '3px #FFD400'}}>TEXT</h1> // stroke [G]
```
- Do this:
  - Remove fill and keep only stroke on the duplicate [T: 05-viral-project-breakdown-page-framework.txt].
  - Make the stroke slimmer when it looks heavy [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Leave fill on both copies, which kills the outline effect [G].
  - Use a stroke so thick letters close up [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Visual progress indicator
- Purpose: Move a white glowing line along a timeline; when it touches a point, the point glows and flips color, giving a sense something has been accomplished, like a timeline checkbox [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Draw a timeline line with points [G].
  2. Move a glowing line along it with frame progress [G].
  3. When the line reaches a point, make that point glow [G].
  4. Flip the point color to show accomplishment.
- Exact values: No timing or color values given for the flip [T: 05-viral-project-breakdown-page-framework.txt]. Line color is described as white and glowing [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: progress line with checkpoint dots [G].
```tsx
const frame = useCurrentFrame(); // [G]
const progress = interpolate(frame, [0, 90], [0, 1], // frames [G]
  {extrapolateRight: 'clamp'}); // [G]
const points = [0.25, 0.5, 0.75, 1]; // positions [G]
<div style={{width: `${progress * 100}%`, height: 6, // [G]
  backgroundColor: '#FFFFFF', boxShadow: '0 0 18px #FFFFFF'}} /> // [G]
{points.map((p) => <div key={p} style={{width: 22, height: 22, // px [G]
  borderRadius: '50%', backgroundColor: progress >= p ? '#FF3B30' : '#555555'}} />)} // [G]
```
- Do this:
  - Flip point color at the touch moment [T: 05-viral-project-breakdown-page-framework.txt].
  - Use checkbox-like completion feedback [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Flip points before the line touches them [G].
  - Hide progress state behind decoration [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Flash the key figure to direct attention
- Purpose: Flash the important figure so the viewer is directed to that figure [T: 05-viral-project-breakdown-page-framework.txt]. Flashing is a psychological attention director [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Choose the one key figure.
  2. Flash that part only [G].
  3. Return it to normal readable state [G].
  4. Check the eye goes there first.
- Exact values: Example figure is 100k, in an "8 figure job" context [T: 05-viral-project-breakdown-page-framework.txt]. No flash timing given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: brief scale and color flash [G].
```tsx
const frame = useCurrentFrame(); // [G]
const flash = interpolate(frame, [30, 36, 48], [1, 1.18, 1], // frames [G]
  {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); // [G]
<span style={{display: 'inline-block', transform: `scale(${flash})`, // [G]
  color: frame >= 30 && frame < 48 ? '#FFD400' : '#FFFFFF'}}>100k</span> // [G]
```
- Do this:
  - Flash only the figure that must be noticed [T: 05-viral-project-breakdown-page-framework.txt].
  - Land the flash when the figure is spoken or shown [G].
- Don't do this:
  - Flash the whole sentence [G].
  - Flash repeatedly until it distracts [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Animated text color reaction
- Purpose: Animate text color from white to red to white so it reacts when a star or element drops on it [T: 05-viral-project-breakdown-page-framework.txt]. Color change sells the reaction [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Set text color to white.
  2. Pick the impact frame [G].
  3. Animate color to red at impact [G].
  4. Animate color back to white.
- Exact values: Color sequence is white to red to white [T: 05-viral-project-breakdown-page-framework.txt]. No timing given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: impact-frame color reaction [G].
```tsx
const frame = useCurrentFrame(); // [G]
const color = interpolateColors(frame, [44, 50, 68], // frames [G]
  ['#FFFFFF', '#FF3B30', '#FFFFFF']); // hex values [G]
<h1 style={{color, fontSize: 96}}>Graphics</h1> // px [G]
```
- Do this:
  - Sync the color change to the landing moment [T: 05-viral-project-breakdown-page-framework.txt].
  - Return to white so text stays readable [G].
- Don't do this:
  - Change color with no impact or reason [G].
  - Leave text red after the reaction ends [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
## Mini checklist for this category
- [ ] Letter spacing is set on purpose [T: 04-complete-guide-learning-motion-design.txt]
- [ ] Text stays readable at final hold [G]
- [ ] Stagger rebuild is marked [G], range selector source is [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Layer order is background, text, cutout for behind-subject text [G]
- [ ] Outline copy has no fill [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Progress points flip only when touched [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Only the key figure flashes [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Color reaction returns to white [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Lower-third sizes and positions are marked [G]
- [ ] No timing or size value is presented as a transcript fact without [T:] [G]
