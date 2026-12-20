# Design Principles and Composition
## When to read this file
Read this file before animating any frame, title card, logo reveal, or product shot [T: 01-design-principles-and-composition.txt]. Read it when a frame feels weak, crowded, unbalanced, or hard to read [T: 01-design-principles-and-composition.txt]. For brightness contrast details, also open color-and-style.md [T: 01-design-principles-and-composition.txt] [T: 02-color-theory.txt].
## Quick summary
Design comes first. Motion comes second [T: 01-design-principles-and-composition.txt].
All principles guide the viewer's eyes to where to look [T: 01-design-principles-and-composition.txt].
Hierarchy decides what is seen first, next, and last [T: 01-design-principles-and-composition.txt].
Composition places elements on purpose, never randomly [T: 01-design-principles-and-composition.txt].
Code values in this file are starting values [G]. Transcript values keep [T:] labels.
## Techniques
### Design before motion / design first
- Purpose: Build a strong still frame first, because animation brings a frame to life but does not fix a weak frame [T: 01-design-principles-and-composition.txt]. One teacher puts design at 80% of what makes a video look good [T: 05-viral-project-breakdown-page-framework.txt]. Note the tension: the same teacher calls sound design half of the game [T: 05-viral-project-breakdown-page-framework.txt]. Both claims are kept. See conflicts.md.
- Steps:
  1. Build the still frame in Remotion with no animation [G].
  2. Check the frame looks good as a still image.
  3. Fix weak design before adding motion.
  4. Add animation only after the frame works.
- Exact values: 80% design figure [T: 05-viral-project-breakdown-page-framework.txt]. No frame size or duration given.
- Code/setting example: still-frame check first [G].
```tsx
const frame = useCurrentFrame(); // [G]
const stillOk = true; // set after visual check [G]
const opacity = stillOk ? interpolate(frame, [0, 15], [0, 1]) : 0; // frames [G]
return <AbsoluteFill style={{opacity, backgroundColor: '#111111'}} />; // color [G]
```
- Do this:
  - Approve the still frame before animating [T: 01-design-principles-and-composition.txt].
  - Learn design itself, not only another creator's style [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Add smooth animation to a weak design [T: 01-design-principles-and-composition.txt].
  - Copy a style instead of learning the principles [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt] [T: 02-color-theory.txt] [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt]
### Contrast
- Purpose: Make one thing stand out with a difference big enough for the eye to separate it, using size, color, brightness, or another visible difference [T: 01-design-principles-and-composition.txt]. Contrast also means big versus small or dark versus light [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Choose the element that must stand out.
  2. Make it clearly different from elements around it.
  3. Check brightness difference, not color difference alone [T: 01-design-principles-and-composition.txt].
  4. Check the eye finds it first.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: one different element among similar ones [G].
```tsx
const items = ['A', 'B', 'C', 'D']; // [G]
{items.map((t, i) => (
  <div key={t} style={{fontSize: i === 2 ? 96 : 48, // px [G]
    color: i === 2 ? '#FFD400' : '#888888'}}>{t}</div>))} // colors [G]
```
- Do this:
  - Use contrast for readability on a background [T: 01-design-principles-and-composition.txt].
  - Use contrast to add energy to a monotonous design [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Make two things so similar the eye cannot separate them [T: 01-design-principles-and-composition.txt].
  - Put neon green text on a neon blue background [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt] [T: 04-complete-guide-learning-motion-design.txt]
### Negative space
- Purpose: Use empty space around an element as part of the design, so the element feels important without getting bigger [T: 01-design-principles-and-composition.txt]. Use it for title cards, quotes, product shots, premium frames, and text paragraphs [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Place the important element.
  2. Leave clear empty space around it.
  3. Do not fill space just because it is empty.
  4. Check the element reads faster and feels more important.
- Exact values: Apple design example has 60% empty space [T: 01-design-principles-and-composition.txt]. That is an example, not a rule for every frame [T: 01-design-principles-and-composition.txt].
- Code/setting example: wide padding around one title [G].
```tsx
<AbsoluteFill style={{padding: '18%', justifyContent: 'center'}}> // [G]
  <h1 style={{fontSize: 84, margin: 0}}>Title</h1> // px [G]
</AbsoluteFill>
```
- Do this:
  - Treat empty space as a decision [T: 01-design-principles-and-composition.txt].
  - Use negative space in text paragraphs so information processes faster [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Add an icon wherever empty space appears [T: 01-design-principles-and-composition.txt].
  - Fill every corner like a discount poster when premium feel is needed [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt]
### Repetition
- Purpose: Repeat the same font, corner radius, color, and spacing so elements feel connected and consistent [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Choose one font, corner radius, color, or spacing.
  2. Store the choice in one shared style object [G].
  3. Repeat the same choice across related elements.
  4. Keep the repeated choice consistent.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: one shared card style [G].
```tsx
const card = {borderRadius: 24, padding: 32, // px [G]
  backgroundColor: '#1C1C1E', fontFamily: 'Inter'}; // [G]
<div style={card}>One</div><div style={card}>Two</div>
```
- Do this:
  - Repeat shared choices across related elements [T: 01-design-principles-and-composition.txt].
  - Change the shared value in one place only [G].
- Don't do this:
  - Give every card a different radius, color, and spacing [G].
  - Repeat so exactly that the design feels robotic [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt]
### Pattern
- Purpose: Spread repetition so far that it stops being an element and becomes texture [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Choose one repeated element.
  2. Tile it across the frame in code [G].
  3. Keep tiling until it reads as texture.
  4. Keep foreground content readable above it [G].
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: dot grid texture [G].
```tsx
const dots = Array.from({length: 120}); // count [G]
<AbsoluteFill style={{flexDirection: 'row', flexWrap: 'wrap', opacity: 0.25}}> // [G]
  {dots.map((_, i) => <div key={i} style={{width: 12, height: 12, // px [G]
    borderRadius: '50%', backgroundColor: '#FFFFFF', margin: 18}} />)} // [G]
</AbsoluteFill>
```
- Do this:
  - Use pattern as background texture [T: 01-design-principles-and-composition.txt].
  - Keep the repeated unit predictable, like a solid wall of one brick [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Let texture fight the main subject [G].
  - Stop halfway, where units read as stray elements [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Rhythm
- Purpose: Repeat with small variation, such as same shape with changing size or same color with changing gaps, to create tempo, feel, and flow [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Repeat one shape, color, or element.
  2. Change one property, such as size or gap.
  3. Keep the change controlled.
  4. Check the flow does not break.
- Exact values: A drum analogy changes beat every 4 seconds [T: 01-design-principles-and-composition.txt]. That is an analogy, not a timing rule [T: 01-design-principles-and-composition.txt].
- Code/setting example: bars with changing heights [G].
```tsx
const heights = [80, 140, 100, 180, 120]; // px [G]
<div style={{display: 'flex', gap: 24, alignItems: 'flex-end'}}> // px [G]
  {heights.map((h, i) => <div key={i} style={{width: 48, height: h, // [G]
    backgroundColor: '#FFD400'}} />)} // color [G]
</div>
```
- Do this:
  - Vary size or gaps inside repetition [T: 01-design-principles-and-composition.txt].
  - Place variation where it makes the frame dynamic [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Change the beat so much the flow breaks [T: 01-design-principles-and-composition.txt].
  - Vary everything at once [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Unity
- Purpose: Make all elements support one message or one feeling, related but not identical and not random [T: 01-design-principles-and-composition.txt]. Unity matters most across scenes or templates from different places [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Decide the one message or feeling.
  2. Make every element support it.
  3. Share color, pattern, or style across elements.
  4. Allow small differences between elements.
- Exact values: 4–5 scenes are named as a case where unity is most needed [T: 01-design-principles-and-composition.txt].
- Code/setting example: one theme object for all scenes [G].
```tsx
const theme = {bg: '#101014', accent: '#FFD400', // colors [G]
  fontFamily: 'Inter', radius: 24}; // px [G]
// Pass theme into every scene component [G].
```
- Do this:
  - Keep elements related through shared style [T: 01-design-principles-and-composition.txt].
  - If clash is the style, keep the clash consistent through the whole video [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Make everything identical, which looks robotic [T: 01-design-principles-and-composition.txt].
  - Make everything different, which looks scattered [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt]
### Harmony (elements together)
- Purpose: Make elements balance well, feel comfortable together, and look pleasing, using one color palette and a similar style repeated through the design [T: 01-design-principles-and-composition.txt]. Unity comes from harmony [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Choose one color palette.
  2. Choose one similar style.
  3. Repeat palette and style through the whole design.
  4. Check elements feel comfortable together.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: palette constants reused everywhere [G].
```tsx
const palette = {bg: '#0E1420', text: '#F5F7FA', accent: '#FF8A00'}; // [G]
<AbsoluteFill style={{backgroundColor: palette.bg, color: palette.text}}> // [G]
  <h1>Title</h1><div style={{color: palette.accent}}>Accent</div>
</AbsoluteFill>
```
- Do this:
  - Repeat one palette and style [T: 01-design-principles-and-composition.txt].
  - Check the whole frame feels pleasing [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Break harmony with no consistent style reason [T: 01-design-principles-and-composition.txt].
  - Introduce a new palette mid-video [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Balance and visual weight
- Purpose: Distribute visual weight properly, where big and bright elements feel heavy and small, dull, or thin elements feel light [T: 01-design-principles-and-composition.txt]. Condensed bold text is heavy and a thin font is light [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Judge each element's weight by size, brightness, and text weight.
  2. Compare weight on each side of the frame.
  3. Move or change elements to redistribute weight.
  4. Check the frame no longer leans to one side.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: heavy block balanced by bright small block [G].
```tsx
<AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', // [G]
  justifyContent: 'space-between', padding: 80}}> // px [G]
  <div style={{width: 420, height: 300, backgroundColor: '#333333'}} /> // [G]
  <div style={{width: 140, height: 140, backgroundColor: '#FFD400'}} /> // [G]
</AbsoluteFill>
```
- Do this:
  - Judge weight by size, brightness, and text weight [T: 01-design-principles-and-composition.txt].
  - Use balance when stability is the goal [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Put too much visual weight on one side [T: 01-design-principles-and-composition.txt].
  - Judge balance by element count only [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Symmetrical balance
- Purpose: Make both sides identical so the frame gives authority and trust [T: 01-design-principles-and-composition.txt]. Use it for government logos, bank ads, and corporate intros [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Place matching elements on both sides.
  2. Keep both sides identical in code [G].
  3. Center the main subject if needed [G].
  4. Check the frame feels stable and trustworthy.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: mirrored side panels [G].
```tsx
const panel = {width: 220, height: 360, backgroundColor: '#22304A'}; // [G]
<AbsoluteFill style={{flexDirection: 'row', justifyContent: 'center', // [G]
  alignItems: 'center', gap: 64}}> // px [G]
  <div style={panel} /><h1>Logo</h1><div style={panel} />
</AbsoluteFill>
```
- Do this:
  - Choose symmetry for trust and authority [T: 01-design-principles-and-composition.txt].
  - Mirror exact sizes and positions [G].
- Don't do this:
  - Use symmetry when the design must feel exciting [T: 01-design-principles-and-composition.txt].
  - Let one side drift by a few pixels [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Asymmetrical balance
- Purpose: Place different elements on each side while keeping visual weight balanced [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Place different elements on each side.
  2. Judge the visual weight of each side.
  3. Adjust size, brightness, or position.
  4. Stop when weights feel equal.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: large dull image side, small bright text side [G].
```tsx
<AbsoluteFill style={{flexDirection: 'row', padding: 72, gap: 56}}> // px [G]
  <div style={{flex: 2, backgroundColor: '#2A2A30'}} /> // ratio [G]
  <div style={{flex: 1, color: '#FFD400', fontSize: 64}}>Key point</div> // [G]
</AbsoluteFill>
```
- Do this:
  - Match visual weight, not element shape [T: 01-design-principles-and-composition.txt].
  - Use brightness to offset smaller size [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Make sides different without checking weight [T: 01-design-principles-and-composition.txt].
  - Crowd both sides equally with content [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Tension
- Purpose: Create opposing forces in the frame to create energy and interest [T: 01-design-principles-and-composition.txt]. Use it for gaming thumbnails, sports promos, and anything that must stand out [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Decide the frame needs energy, not stability.
  2. Create opposing visual forces, such as diagonal placement [G].
  3. Push one element off balance on purpose [G].
  4. Check the frame feels energetic and interesting.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: tilted opposing blocks [G].
```tsx
<div style={{transform: 'rotate(-6deg)', backgroundColor: '#FF3B30', // [G]
  width: 520, height: 180}} /> // px [G]
<div style={{transform: 'rotate(4deg)', backgroundColor: '#FFD400', // [G]
  width: 380, height: 140, marginLeft: 240}} /> // px [G]
```
- Do this:
  - Choose tension when energy is the goal [T: 01-design-principles-and-composition.txt].
  - Decide from what you are making [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Use tension for a trust-first corporate intro [T: 01-design-principles-and-composition.txt].
  - Add opposing forces with no clear focal point [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Hierarchy
- Purpose: Decide what the eye sees first, next, and last, so the viewer receives information in the intended order [T: 01-design-principles-and-composition.txt]. Hierarchy is the order in which we see things [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Decide the viewing order: first, next, last.
  2. Make the most important thing biggest or brightest [G].
  3. Make supporting text smaller and quieter [G].
  4. Check nothing else competes to be important.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: three text levels [G].
```tsx
<h1 style={{fontSize: 110, margin: 0}}>Main point</h1> // px [G]
<p style={{fontSize: 44, opacity: 0.85}}>Supporting line</p> // [G]
<p style={{fontSize: 28, opacity: 0.55}}>Small detail</p> // [G]
```
- Do this:
  - Build hierarchy with the other principles [T: 01-design-principles-and-composition.txt].
  - Reveal elements in hierarchy order when animating [G].
- Don't do this:
  - Make everything important, so nothing looks important [T: 01-design-principles-and-composition.txt].
  - Copy the crowded news-screen layout from the example [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt] [T: 04-complete-guide-learning-motion-design.txt]
### Composition as placement
- Purpose: Use composition to place things where the principles need them, because principles say what the frame should feel like and composition says where things go [T: 01-design-principles-and-composition.txt]. Composition is how the overall frame looks [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Decide what the frame should make the viewer feel.
  2. Choose a composition tool.
  3. Place elements with that tool.
  4. Check the overall frame reads in the intended order.
- Exact values: 4 composition tools are taught: rule of thirds, leading lines, frame within a frame, and grid [T: 01-design-principles-and-composition.txt].
- Code/setting example: absolute placement from a layout plan [G].
```tsx
const layout = {title: {left: 120, top: 140}, // px [G]
  subject: {right: 120, bottom: 120}}; // px [G]
<div style={{position: 'absolute', ...layout.title}}>Title</div>
<div style={{position: 'absolute', ...layout.subject}}>Subject</div>
```
- Do this:
  - Give every element a placement reason [T: 01-design-principles-and-composition.txt].
  - Judge the whole frame before animating [T: 04-complete-guide-learning-motion-design.txt].
- Don't do this:
  - Place elements randomly [T: 01-design-principles-and-composition.txt].
  - Treat composition tools as new principles [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt] [T: 04-complete-guide-learning-motion-design.txt]
### Rule of thirds
- Purpose: Divide the frame into 3 horizontal parts and 3 vertical parts, and place important elements where lines intersect [T: 01-design-principles-and-composition.txt]. Use it for subject on one side and text on the other, with breathing space [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Draw the thirds grid over the frame [G].
  2. Shift the subject to one side instead of centering everything.
  3. Place text on the opposite side if needed.
  4. Give the opposite side breathing space.
- Exact values: 3 horizontal parts and 3 vertical parts [T: 01-design-principles-and-composition.txt].
- Code/setting example: title at a thirds intersection [G].
```tsx
const {width, height} = useVideoConfig(); // [G]
<div style={{position: 'absolute', left: width / 3, top: height / 3, // [G]
  transform: 'translate(-50%, -50%)', fontSize: 84}}>Title</div> // [G]
```
- Do this:
  - Use thirds as a starting point [T: 01-design-principles-and-composition.txt].
  - Center the subject sometimes when the frame needs it [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Place subject and text randomly [T: 01-design-principles-and-composition.txt].
  - Treat the grid as a jail [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt]
### Leading lines
- Purpose: Lead the viewer's eyes in a particular direction with a road, building, shadow, arrow, or alignment [T: 01-design-principles-and-composition.txt]. Animating the line turns a static leading line into visual movement [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Decide the direction the eye should move.
  2. Place a line element running in that direction.
  3. Animate the line drawing toward the subject [G].
  4. Check the eye lands on the subject.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: line that grows toward the subject [G].
```tsx
const frame = useCurrentFrame(); // [G]
const w = interpolate(frame, [0, 30], [0, 640], // frames and px [G]
  {extrapolateRight: 'clamp'}); // [G]
<div style={{width: w, height: 6, backgroundColor: '#FFD400'}} /> // [G]
```
- Do this:
  - Use subtle alignment when an arrow is too much [T: 01-design-principles-and-composition.txt].
  - Animate the line in motion design [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Make every line an arrow [T: 01-design-principles-and-composition.txt].
  - Point lines away from the subject [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Frame within a frame
- Purpose: Put an inner frame inside the frame, such as a rectangle, circle mask, monitor, or browser window, so attention is contained in one area [T: 01-design-principles-and-composition.txt]. Use it for product showcases, UI animation, typography, and logo reveals [T: 01-design-principles-and-composition.txt]. Logo layout values are [G].
- Steps:
  1. Make the outer screen quiet or dark [G].
  2. Create a bright inner frame.
  3. Place the logo or element inside the inner frame.
  4. Check attention goes to the inner frame first.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: logo inside a bright window [G].
```tsx
<AbsoluteFill style={{backgroundColor: '#0B0B0F', alignItems: 'center', // [G]
  justifyContent: 'center'}}>
  <div style={{padding: '64px 96px', borderRadius: 32, // px [G]
    backgroundColor: '#F5F7FA', fontSize: 72}}>LOGO</div> // [G]
</AbsoluteFill>
```
- Do this:
  - Isolate one element to make it important [T: 01-design-principles-and-composition.txt].
  - Let the viewer feel the message, not the technique [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Use frame within a frame in every shot [T: 01-design-principles-and-composition.txt].
  - Make the inner frame louder than its content [G].
- Source: [T: 01-design-principles-and-composition.txt]
### Grid and margins
- Purpose: Use an invisible grid structure to decide alignment, space, and distance, keeping consistency across a whole video [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Set one grid and one margin value [G].
  2. Align text and graphics to the grid in every shot.
  3. Keep positions consistent across frames.
  4. Break the grid only after understanding the structure.
- Exact values: Dozens, sometimes hundreds, of frames are mentioned [T: 01-design-principles-and-composition.txt]. No grid size or margin value given.
- Code/setting example: shared margin and column gap [G].
```tsx
const MARGIN = 96; const GAP = 32; // px [G]
<AbsoluteFill style={{padding: MARGIN}}>
  <div style={{display: 'flex', gap: GAP}}> // [G]
    <div style={{flex: 1}}>Left</div><div style={{flex: 1}}>Right</div>
  </div>
</AbsoluteFill>
```
- Do this:
  - Follow one grid and margins through the video [T: 01-design-principles-and-composition.txt].
  - Use the grid for structure, not restriction [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Let text change position freely in every shot [T: 01-design-principles-and-composition.txt].
  - Leave elements aligned to no invisible line [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt]
### Intentional placement
- Purpose: Make great motion design as intentional design brought to life through motion, where every element has a reason for where it is [T: 01-design-principles-and-composition.txt].
- Steps:
  1. Look at each element in the frame.
  2. Ask why it is placed there.
  3. Move any element with a weak reason.
  4. Remove any element with no reason.
- Exact values: no value given [T: 01-design-principles-and-composition.txt].
- Code/setting example: placement audit list in code comments [G].
```tsx
// title: hierarchy first [G]
// subject: rule-of-thirds side [G]
// accent bar: leading line to subject [G]
// Remove any element with no written reason [G].
```
- Do this:
  - Know where, why, and how before building style [T: 01-design-principles-and-composition.txt].
  - Run this check on every frame [T: 01-design-principles-and-composition.txt].
- Don't do this:
  - Drop a red circle or square in random places [T: 01-design-principles-and-composition.txt].
  - Copy others' placement without a reason [T: 01-design-principles-and-composition.txt].
- Source: [T: 01-design-principles-and-composition.txt]
## Mini checklist for this category
- [ ] Still frame works before animation [T: 01-design-principles-and-composition.txt]
- [ ] Eye order is first, next, last on purpose [T: 01-design-principles-and-composition.txt]
- [ ] Main element separates by brightness, not color alone [T: 01-design-principles-and-composition.txt]
- [ ] Negative space is left empty on purpose [T: 01-design-principles-and-composition.txt]
- [ ] Repetition is related, not identical and not random [T: 01-design-principles-and-composition.txt]
- [ ] Visual weight feels balanced, or tension is intended [T: 01-design-principles-and-composition.txt]
- [ ] Placement uses thirds, leading lines, inner frame, or grid [T: 01-design-principles-and-composition.txt]
- [ ] Grid and margins stay consistent across shots [T: 01-design-principles-and-composition.txt]
- [ ] Every element has a written placement reason [G]
- [ ] Code layout values are marked [G], transcript values keep [T:] labels [G]
