# Color and Style
## When to read this file
Read this file when choosing colors, building a palette, balancing color roles, or checking that text stays readable on a background [T: 02-color-theory.txt]. Read it before animating, because design comes before motion [T: 02-color-theory.txt].
## Quick summary
- Color guides attention, creates mood, and communicates without words [T: 02-color-theory.txt].
- Context matters more than the color itself [T: 02-color-theory.txt].
- Harmony is a starting point, not a strict rule [T: 02-color-theory.txt].
- Give each color a clear job, roughly 60-30-10 [T: 02-color-theory.txt].
- Check brightness contrast in grayscale before delivery [T: 02-color-theory.txt].
## Techniques
### Brightness contrast and grayscale check
- Purpose: Keep text and important elements readable. Eyes catch brightness difference more than color difference [T: 01-design-principles-and-composition.txt]. Different hues with similar brightness can make a title disappear [T: 02-color-theory.txt].
- Steps:
  1. Compare the brightness of the element and the background.
  2. View the frame in temporary grayscale [T: 02-color-theory.txt].
  3. Check if text and background appear the same gray.
  4. If they match, improve contrast using value and saturation [T: 02-color-theory.txt].
  5. Recheck until important information is readable [T: 02-color-theory.txt].
- Exact values: Example of failure: bright red text on a bright blue background [T: 02-color-theory.txt]; neon green text on a neon blue background cannot be read [T: 01-design-principles-and-composition.txt]. Contrast ratio: no value given.
- Code/setting example: [G] Remotion translation of the grayscale check; hex colors are [G] examples.
  ```tsx
  const CHECK_GRAYSCALE = false; // [G] toggle while designing
  export const Title = () => (
    <AbsoluteFill style={{backgroundColor: '#12275A', // [G] example hex
      filter: CHECK_GRAYSCALE ? 'grayscale(1)' : 'none'}}>
      <h1 style={{color: '#F5F2EA'}}>Readable title</h1>{/* [G] example hex */}
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Check brightness before checking color [T: 01-design-principles-and-composition.txt].
  - Do: Treat readability as a requirement, not only beauty [T: 02-color-theory.txt].
  - Don't: Rely on hue difference alone [T: 01-design-principles-and-composition.txt].
  - Don't: Assume a good-looking palette means text will be visible [T: 02-color-theory.txt].
- Source: [T: 01-design-principles-and-composition.txt] [T: 02-color-theory.txt]
### Color with context
- Purpose: Use color to guide attention, create mood, and communicate an idea without words [T: 02-color-theory.txt]. Color does not work alone; typography, imagery, composition, and context decide the final mood [T: 02-color-theory.txt].
- Steps:
  1. Decide the color's job: guide attention, create mood, or communicate an idea.
  2. Check context and culture before trusting a fixed color meaning.
  3. Check typography, imagery, and composition together with the color.
  4. Judge the mood of the whole frame, not the color alone.
- Exact values: The same red in three different frames is said to create intense/aggressive, playful/fun, and premium moods [T: 02-color-theory.txt]. No hex values given.
- Code/setting example: [G] Keep mood decisions in one config object; hex colors are [G] examples.
  ```tsx
  const mood = {name: 'premium', accent: '#C8102E', // [G] example hex
    background: '#101014', type: 'serif'}; // [G] example choices
  export const Card = () => (
    <AbsoluteFill style={{backgroundColor: mood.background}}>
      <h1 style={{color: mood.accent, fontFamily: mood.type}}>Title</h1>
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Remember context matters more than the color itself [T: 02-color-theory.txt].
  - Do: Test the color inside the real frame with real type and imagery [T: 02-color-theory.txt].
  - Don't: Believe every color has one fixed mood, such as red always meaning danger [T: 02-color-theory.txt].
  - Don't: Copy oversimplified color-mood posts without checking context [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Primary colors and the color wheel
- Purpose: Traditional painting uses three primary colors: red, yellow, and blue [T: 02-color-theory.txt]. Combining them gives secondary colors, then more colors, arranged as the color wheel [T: 02-color-theory.txt].
- Steps:
  1. Start with red, yellow, and blue as primary colors.
  2. Combine primaries to get secondary colors.
  3. Arrange the resulting colors on a color wheel.
  4. Read neighbor and opposite relationships from the wheel.
- Exact values: 3 primary colors: red, yellow, blue [T: 02-color-theory.txt].
- Code/setting example: [G] Represent wheel positions as hue angles in code; angle values are [G].
  ```tsx
  const wheel = {red: 0, yellow: 60, blue: 240}; // [G] hue angles
  const opposite = (hue: number) => (hue + 180) % 360; // [G]
  const neighbor = (hue: number) => (hue + 30) % 360; // [G]
  export const swatch = (hue: number) => `hsl(${hue} 80% 55%)`; // [G]
  ```
- Do this / Don't do this:
  - Do: Use the wheel to find neighbors and opposites [T: 02-color-theory.txt].
  - Do: Treat the wheel as a starting point for combinations [T: 02-color-theory.txt].
  - Don't: Treat the traditional painting model as the only color system [T: 02-color-theory.txt].
  - Don't: Treat harmony suggestions as a strict rule [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### RGB for digital, CMYK for print
- Purpose: RGB combines light and is used in digital graphics [T: 02-color-theory.txt]. CMYK reproduces color with ink on paper and is used in printing [T: 02-color-theory.txt]. Remotion output is digital, so author colors in RGB [G].
- Steps:
  1. Use RGB for digital graphics, including Remotion renders [T: 02-color-theory.txt] [G].
  2. Use CMYK only when the deliverable is print [T: 02-color-theory.txt].
  3. Expect vibrant screen colors to possibly look different in print [T: 02-color-theory.txt].
- Exact values: RGB at full intensity of all three colors creates white; no light creates black [T: 02-color-theory.txt]. CMYK parts: cyan, magenta, yellow, key black [T: 02-color-theory.txt].
- Code/setting example: [G] RGB hex authoring for screen output; hex colors are [G] examples.
  ```tsx
  const palette = { // [G] example hex values, RGB for screen
    dominant: '#12275A', supporting: '#F5F2EA', action: '#FF7A1A',
  };
  export const Scene = () => (
    <AbsoluteFill style={{backgroundColor: palette.dominant}} />
  );
  ```
- Do this / Don't do this:
  - Do: Author Remotion colors as RGB values [G].
  - Do: Warn the client if a screen color must also print [T: 02-color-theory.txt].
  - Don't: Expect screen colors to look exactly the same in print [T: 02-color-theory.txt].
  - Don't: Send CMYK values into a Remotion composition [G].
- Source: [T: 02-color-theory.txt]
### Adjust hue, saturation, and value
- Purpose: Hue means which color it is, saturation means how vivid or muted it is, and value means how light or dark it is [T: 02-color-theory.txt]. Adjusting saturation or value often fixes a color without replacing it [T: 02-color-theory.txt].
- Steps:
  1. Check whether the hue is wrong.
  2. If the hue is right, raise saturation for intensity or lower it for a muted look.
  3. Adjust value to make the color lighter or darker.
  4. Change the whole color only if saturation and value fixes do not work.
- Exact values: 3 basic properties: hue, saturation, value [T: 02-color-theory.txt]. Numeric ranges: no value given.
- Code/setting example: [G] HSL in CSS maps closely to hue/saturation/value thinking; numbers are [G] examples.
  ```tsx
  const base = {h: 222, s: 65, l: 21}; // [G] example values
  const muted = `hsl(${base.h} ${base.s - 25}% ${base.l}%)`; // [G]
  const lighter = `hsl(${base.h} ${base.s}% ${base.l + 18}%)`; // [G]
  export const Swatches = () => <div style={{background: lighter}} />;
  ```
- Do this / Don't do this:
  - Do: Try saturation and value fixes before replacing a color [T: 02-color-theory.txt].
  - Do: Use value changes to fix brightness contrast [T: 02-color-theory.txt].
  - Don't: Completely change a color when a small adjustment would do [T: 02-color-theory.txt].
  - Don't: Change hue, saturation, and value all at once without checking each [G].
- Source: [T: 02-color-theory.txt]
### Monochromatic harmony
- Purpose: Use different versions of the same hue by varying saturation and value: shades and tints of one color family [T: 02-color-theory.txt]. It gives a clean, minimal, consistent style and depth without extra colorfulness [T: 02-color-theory.txt].
- Steps:
  1. Choose one hue.
  2. Create versions by changing saturation.
  3. Create versions by changing value.
  4. Assign shades and tints to background, type, and accents.
- Exact values: 1 hue family [T: 02-color-theory.txt]. Count of shades: no value given.
- Code/setting example: [G] One hue, several lightness steps; numbers are [G] examples.
  ```tsx
  const HUE = 222; // [G] example hue
  const mono = [14, 28, 48, 78, 94].map( // [G] example steps
    (l) => `hsl(${HUE} 60% ${l}%)`);
  export const Title = () => (
    <AbsoluteFill style={{backgroundColor: mono[0]}}>
      <h1 style={{color: mono[4]}}>One family</h1>
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Use it as a safe starting point [T: 02-color-theory.txt].
  - Do: Build depth with shades and tints in a title sequence [T: 02-color-theory.txt].
  - Don't: Add unrelated hues and still call it monochromatic [G].
  - Don't: Skip the grayscale contrast check between shades [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Analogous harmony
- Purpose: Use colors adjacent on the color wheel, such as yellow, orange, and red-orange [T: 02-color-theory.txt]. It creates smooth visual flow and natural blending without strong contrast [T: 02-color-theory.txt].
- Steps:
  1. Choose one color on the wheel.
  2. Add the colors next to it on the wheel.
  3. Blend them so the flow stays smooth.
  4. Add a neutral or value change if text needs separation [G].
- Exact values: Example given: yellow, orange, red-orange [T: 02-color-theory.txt]. Fixed count: no value given.
- Code/setting example: [G] Neighboring hues; angles and percentages are [G] examples.
  ```tsx
  const analogous = [45, 30, 15].map( // [G] example hues
    (h) => `hsl(${h} 85% 55%)`);
  export const Sunset = () => (
    <AbsoluteFill style={{background:
      `linear-gradient(${analogous.join(',')})`}} />
  );
  ```
- Do this / Don't do this:
  - Do: Use it for sunset themes and warm cinematic backgrounds [T: 02-color-theory.txt].
  - Do: Let the colors blend naturally [T: 02-color-theory.txt].
  - Don't: Expect strong contrast from analogous colors [T: 02-color-theory.txt].
  - Don't: Put same-brightness analogous text on an analogous background [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Complementary harmony
- Purpose: Use colors opposite on the color wheel, such as blue and orange, for strong contrast [T: 02-color-theory.txt]. It separates subject and background, highlights text, and creates a focal point [T: 02-color-theory.txt].
- Steps:
  1. Choose one color.
  2. Find its opposite on the color wheel.
  3. Put the important element in one color and the background in the opposite.
  4. Do not use both colors at full saturation [T: 02-color-theory.txt].
- Exact values: Example given: orange title on a dark blue background [T: 02-color-theory.txt]. Saturation value: no value given.
- Code/setting example: [G] Opposite hue calculation; hex colors are [G] examples.
  ```tsx
  const palette = {background: '#12275A', // [G] example dark blue
    title: '#FF7A1A'}; // [G] example orange, not full saturation clash
  export const Title = () => (
    <AbsoluteFill style={{backgroundColor: palette.background}}>
      <h1 style={{color: palette.title}}>Focal point</h1>
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Let the complementary accent draw attention to the title [T: 02-color-theory.txt].
  - Do: Darken or mute one side to control the clash [G].
  - Don't: Use both colors at full saturation; it looks like a Holi poster, not a design [T: 02-color-theory.txt].
  - Don't: Split the frame evenly between both colors without a hierarchy [G].
- Source: [T: 02-color-theory.txt]
### Split-complementary harmony
- Purpose: Use a main color plus the two neighbors of its opposite color [T: 02-color-theory.txt]. It keeps complementary contrast and adds a supporting color [T: 02-color-theory.txt].
- Steps:
  1. Choose a main color.
  2. Find the opposite color on the wheel.
  3. Take the two neighbors of that opposite color.
  4. Use the main color as lead and the two neighbors as support.
- Exact values: 1 main color + 2 neighbors of the opposite color [T: 02-color-theory.txt].
- Code/setting example: [G] Hue offsets for the split; angles are [G] examples.
  ```tsx
  const main = 222; // [G] example hue
  const split = [main, main + 150, main + 210] // [G] offsets
    .map((h) => `hsl(${h % 360} 70% 55%)`);
  export const Card = () => (
    <AbsoluteFill style={{backgroundColor: split[0]}} />
  );
  ```
- Do this / Don't do this:
  - Do: Use it when complementary contrast needs a supporting color [T: 02-color-theory.txt].
  - Do: Give the main color the biggest role [G].
  - Don't: Use the exact opposite plus its neighbors all at equal strength [G].
  - Don't: Skip the grayscale contrast check [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Triadic harmony
- Purpose: Use three colors equally spaced on the color wheel [T: 02-color-theory.txt]. It suits colorful kinetic typography and playful explainers where elements need distinct colors [T: 02-color-theory.txt].
- Steps:
  1. Choose one color on the wheel.
  2. Pick two more colors equally spaced from it.
  3. Give distinct elements distinct colors.
  4. Balance roles with the 60-30-10 rule [T: 02-color-theory.txt].
- Exact values: 3 colors, equally spaced [T: 02-color-theory.txt].
- Code/setting example: [G] Equal spacing as hue offsets; angles are [G].
  ```tsx
  const triadic = [0, 120, 240].map( // [G] equal offsets
    (o) => `hsl(${(210 + o) % 360} 75% 55%)`); // [G] base hue
  export const Words = () => (
    <AbsoluteFill>{triadic.map((c, i) => (
      <span key={i} style={{color: c}}>Word </span>))}
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Use it when several elements must stay distinct [T: 02-color-theory.txt].
  - Do: Keep one color dominant so the frame does not compete with itself [T: 02-color-theory.txt].
  - Don't: Use all three at full saturation over equal areas [G].
  - Don't: Use triadic color where a clean minimal style is the goal [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Tetradic harmony
- Purpose: Use two complementary pairs [T: 02-color-theory.txt]. It suits complex explainer graphics where multiple categories need distinct colors [T: 02-color-theory.txt].
- Steps:
  1. Choose one complementary pair.
  2. Choose a second complementary pair.
  3. Assign one color per category.
  4. Keep a neutral base so categories stay readable [G].
- Exact values: 2 complementary pairs [T: 02-color-theory.txt].
- Code/setting example: [G] Two opposite pairs as hue offsets; angles are [G] examples.
  ```tsx
  const tetradic = [210, 30, 150, 330].map( // [G] example hues
    (h) => `hsl(${h} 65% 55%)`);
  export const Legend = () => (
    <AbsoluteFill>{tetradic.map((c, i) => (
      <div key={i} style={{backgroundColor: c}} />))}
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Use it for category color-coding in complex explainers [T: 02-color-theory.txt].
  - Do: Reuse the same category color in every scene [G].
  - Don't: Add a fifth unrelated color without a job [T: 02-color-theory.txt].
  - Don't: Let category colors match in brightness where they touch [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Square harmony
- Purpose: Use four colors equally spaced on the color wheel [T: 02-color-theory.txt]. It suits vibrant multicolored visuals such as energetic title graphics [T: 02-color-theory.txt]. Balancing it is a little tricky [T: 02-color-theory.txt].
- Steps:
  1. Choose one color on the wheel.
  2. Pick three more colors equally spaced from it.
  3. Assign unequal roles so one color leads [G].
  4. Balance the four colors and recheck in grayscale [T: 02-color-theory.txt].
- Exact values: 4 colors, equally spaced [T: 02-color-theory.txt].
- Code/setting example: [G] Equal spacing as hue offsets; angles are [G].
  ```tsx
  const square = [0, 90, 180, 270].map( // [G] equal offsets
    (o) => `hsl(${(200 + o) % 360} 70% 55%)`); // [G] base hue
  export const Title = () => (
    <AbsoluteFill style={{backgroundColor: square[0]}}>
      <h1 style={{color: square[2]}}>Energetic</h1>
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Let the wheel suggest, then decide from your design [T: 02-color-theory.txt].
  - Do: Mute or darken some of the four colors [G].
  - Don't: Give all four colors equal area and saturation [G].
  - Don't: Use square harmony for a quiet premium frame [G].
- Source: [T: 02-color-theory.txt]
### Purpose-first palette, duration, frame rate, references
- Purpose: Decide purpose and overall feel first, then a base color, then a harmony [T: 02-color-theory.txt]. Before generation, also create the palette, decide exact duration and frame rate, and use your own work as references [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Decide the purpose: dramatic title, clean animation, or playful graphics [T: 02-color-theory.txt].
  2. Get clear on the overall feel of the frame [T: 02-color-theory.txt].
  3. Choose a base color from the wheel, or from your reference or background [T: 02-color-theory.txt].
  4. Try complementary, monochromatic, or analogous colors from that base [T: 02-color-theory.txt].
  5. Decide the exact animation duration and frame rate [T: 03-claude-remotion-premium-motion-graphics.txt].
  6. Prepare your own work as references, not others' [T: 03-claude-remotion-premium-motion-graphics.txt].
  7. Lock palette, duration, and frame rate in one config before building [G].
- Exact values: Example frame rate in the workflow: 24 fps with motion blur [T: 03-claude-remotion-premium-motion-graphics.txt]. Exact duration must be decided; example duration number: no value given.
- Code/setting example: [G] Locked config object; hex colors and duration are [G] examples, fps follows the transcript example.
  ```tsx
  export const CONFIG = {
    fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
    durationInFrames: 120, // [G] example duration
    palette: ['#12275A', '#F5F2EA', '#FF7A1A'], // [G] example hex
    purpose: 'dramatic title', // [T: 02-color-theory.txt]
  };
  ```
- Do this / Don't do this:
  - Do: Put the palette in place before designing to avoid wandering [T: 02-color-theory.txt].
  - Do: Use only your provided palette in generation prompts [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: Choose colors at random and wonder why the design looks weird [T: 02-color-theory.txt].
  - Don't: Use someone else's work as reference with minor changes and call it inspired [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 02-color-theory.txt] [T: 03-claude-remotion-premium-motion-graphics.txt]
### 60-30-10 rule
- Purpose: Balance color roles: roughly 60% dominant, 30% supporting, 10% action [T: 02-color-theory.txt]. Dominant sets the overall look, supporting creates variation, action draws attention to an important word, object, or moment [T: 02-color-theory.txt].
- Steps:
  1. Create the background with the dominant color.
  2. Add typography or elements with the supporting color.
  3. Use the action color only to highlight important elements.
  4. Give each color a clear job.
  5. Check the frame does not compete with itself for attention.
- Exact values: Roughly 60% dominant, 30% supporting, 10% action [T: 02-color-theory.txt]. Percentages are not exact pixel counts [T: 02-color-theory.txt].
- Code/setting example: [G] Named roles in code; hex colors are [G] examples.
  ```tsx
  const roles = { // [G] example hex values
    dominant: '#12275A',   // roughly 60% [T: 02-color-theory.txt]
    supporting: '#F5F2EA', // roughly 30% [T: 02-color-theory.txt]
    action: '#FF7A1A',     // roughly 10% [T: 02-color-theory.txt]
  };
  export const Card = () => (
    <AbsoluteFill style={{backgroundColor: roles.dominant}} />
  );
  ```
- Do this / Don't do this:
  - Do: Remember even a small amount of action color can grab attention in motion [T: 02-color-theory.txt].
  - Do: Allow more than one color per role if they are similar [T: 02-color-theory.txt].
  - Don't: Use the action color everywhere [T: 02-color-theory.txt].
  - Don't: Count exact pixels to hit the percentages [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Neutral colors
- Purpose: Neutral colors such as off-white, gray, and black support primary colors and blend into the background without drawing attention [T: 02-color-theory.txt]. They work like negative space and keep attention on primary colors [T: 02-color-theory.txt].
- Steps:
  1. Use off-white, gray, or black for supporting areas.
  2. Keep only typography or important elements clearly visible.
  3. Add only colors that improve the design.
  4. Check neutral text against its background in grayscale [T: 02-color-theory.txt].
- Exact values: Example neutrals: off-white, gray, black [T: 02-color-theory.txt]. Count limit: no value given.
- Code/setting example: [G] Neutral base with one action color; hex colors are [G] examples.
  ```tsx
  const neutrals = {paper: '#F5F2EA', gray: '#8A8A8A', // [G] hex
    ink: '#101014', action: '#FF7A1A'}; // [G] example hex
  export const Explainer = () => (
    <AbsoluteFill style={{backgroundColor: neutrals.paper}}>
      <h1 style={{color: neutrals.ink}}>Clear <span
        style={{color: neutrals.action}}>point</span></h1>
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Use neutrals for title cards and explainers focused on information [T: 02-color-theory.txt].
  - Do: Let neutrals stay unnoticeable [T: 02-color-theory.txt].
  - Don't: Add multiple colors unnecessarily; more colors are harder to balance [T: 02-color-theory.txt].
  - Don't: Use mid-gray text on a similar gray background [T: 02-color-theory.txt].
- Source: [T: 02-color-theory.txt]
### Build a palette with color squares in Photoshop
- Purpose: Fill squares with color in Photoshop to build your own palette, using color theory knowledge [T: 03-claude-remotion-premium-motion-graphics.txt]. The palette then drives image generation and animation instead of AI defaults [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Open Photoshop, or a swatch board in code [G].
  2. Fill squares with your chosen colors.
  3. Use color theory to choose the colors.
  4. Put the palette into the image generator with your idea [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Tell generation to use only the provided palette [T: 03-claude-remotion-premium-motion-graphics.txt].
  6. Copy the same palette values into the Remotion config [G].
- Exact values: Palette colors and square count: no value given [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example: [G] Swatch board as a Remotion still; hex colors are [G] examples.
  ```tsx
  const swatches = ['#12275A', '#F5F2EA', '#FF7A1A', '#2E7D6B']; // [G]
  export const PaletteBoard = () => (
    <AbsoluteFill style={{flexDirection: 'row'}}>
      {swatches.map((c) => <div key={c} style={{flex: 1,
        backgroundColor: c}} />)}
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Build the palette yourself before generation [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: Keep one palette source for images and animation [G].
  - Don't: Let the AI choose default colors such as cheap orange [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: Change palette colors scene by scene without a reason [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]
## Mini checklist for this category
- [ ] Purpose and feel decided before colors [T: 02-color-theory.txt].
- [ ] Base color and harmony chosen from the wheel [T: 02-color-theory.txt].
- [ ] Each color has a job, roughly 60-30-10 [T: 02-color-theory.txt].
- [ ] Grayscale check passed for text and background [T: 02-color-theory.txt].
- [ ] No complementary pair at full saturation on both sides [T: 02-color-theory.txt].
- [ ] Neutrals support; action color stays rare [T: 02-color-theory.txt].
- [ ] Palette, duration, and frame rate locked before building [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Example hex values in code are marked [G], never presented as transcript values [G].
