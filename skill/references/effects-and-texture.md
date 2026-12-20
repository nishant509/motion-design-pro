# Effects and Texture
## When to read this file
Read this file when a render looks flat, robotic, or like cheap AI output, and needs a finishing treatment [T: 03-claude-remotion-premium-motion-graphics.txt]. Read it also for glow, blend modes, stacked effects, and fake translucency [T: 05-viral-project-breakdown-page-framework.txt].
## Quick summary
- Posterize finishing breaks always-60-FPS robotic smoothness [T: 03-claude-remotion-premium-motion-graphics.txt].
- Animated paper or fabric texture breaks flat, textureless design [T: 03-claude-remotion-premium-motion-graphics.txt].
- Deep Glow stays subtle and gives a professional look [T: 05-viral-project-breakdown-page-framework.txt].
- Stacking simple effects builds the finished look [T: 05-viral-project-breakdown-page-framework.txt].
- Blend modes are a fundamental to master [T: 05-viral-project-breakdown-page-framework.txt].
## Techniques
### Posterize Time finishing
- Purpose: Apply Posterize Time at a frame rate between 12 and 18 so motion looks slightly choppy in a good-looking way [T: 03-claude-remotion-premium-motion-graphics.txt]. It is a finishing treatment after generating video, to remove the AI slop look [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Generate or render the scene first.
  2. In After Effects, import the video and apply Posterize Time [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Set the frame rate between 12 and 18 [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. In Remotion, hold each drawn frame for several composition frames instead [G].
  5. Check that motion looks slightly choppy but good [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: Posterize frame rate between 12 and 18 [T: 03-claude-remotion-premium-motion-graphics.txt]. Generation example: 24 fps with motion blur [T: 03-claude-remotion-premium-motion-graphics.txt]. Robotic default to avoid: always 60 FPS ultra-smooth [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example: [G] Remotion translation of Posterize Time by holding frames; hold math is [G].
  ```tsx
  const POSTERIZE_FPS = 12; // within 12-18 [T: 03-claude-remotion-premium-motion-graphics.txt]
  export const Scene = () => {
    const frame = useCurrentFrame();
    const {fps} = useVideoConfig();
    const held = frame - (frame % Math.round(fps / POSTERIZE_FPS)); // [G]
    return <AbsoluteFill>{/* animate from held, not frame [G] */}</AbsoluteFill>;
  };
  ```
- Do this / Don't do this:
  - Do: Use slight choppiness as a deliberate finish [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: Keep the composition frame rate locked and posterize inside it [G].
  - Don't: Leave always-60-FPS ultra-smooth robotic animation [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: Posterize so hard that text becomes unreadable [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]
### Animated texture overlay
- Purpose: Place a paper or fabric texture over the video and animate it, so flat AI-generated video gains texture [T: 03-claude-remotion-premium-motion-graphics.txt]. A halftone texture can also become a style detail inside subjects and frames [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Place a paper or fabric texture on top of the video [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Add the Offset effect to the texture [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Hold Alt and click the stopwatch to add an expression to Shift Center [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Type wiggle with the composition frame rate and movement amount [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Add Motion Tile, set Output Width and Height, and check Mirror Edges [T: 03-claude-remotion-premium-motion-graphics.txt].
  6. Apply Posterize Time to the texture again [T: 03-claude-remotion-premium-motion-graphics.txt].
  7. Change the texture blend mode to Multiply [T: 03-claude-remotion-premium-motion-graphics.txt].
  8. Brighten with Curves if it looks too dark [T: 03-claude-remotion-premium-motion-graphics.txt].
  9. Lower the opacity slightly so the effect is not distracting [T: 03-claude-remotion-premium-motion-graphics.txt].
  10. In Remotion, move a tiled texture layer in held steps with multiply blending [G].
- Exact values: Wiggle: composition frame rate 24 and movement amount 5000 [T: 03-claude-remotion-premium-motion-graphics.txt]. Motion Tile Output Width and Height: 200, Mirror Edges checked [T: 03-claude-remotion-premium-motion-graphics.txt]. Texture Posterize Time frame rate: five or eight [T: 03-claude-remotion-premium-motion-graphics.txt]. Opacity: lowered slightly, no value given [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example: [G] Remotion translation; CSS multiply, tiling, and halftone dots are [G].
  ```tsx
  const TEXTURE_FPS = 8; // five or eight [T: 03-claude-remotion-premium-motion-graphics.txt]
  export const Texture = () => {
    const frame = useCurrentFrame();
    const step = Math.floor(frame / (24 / TEXTURE_FPS)); // [G] held steps
    return <AbsoluteFill style={{mixBlendMode: 'multiply', // [G]
      opacity: 0.18, // [G] example; transcript says slightly
      backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', // [G] halftone
      backgroundSize: '6px 6px', // [G] example tile size
      backgroundPosition: `${step * 37}px ${step * 53}px`}} />; // [G]
  };
  ```
- Do this / Don't do this:
  - Do: Animate the texture; a still overlay reads as dirt on the lens [G].
  - Do: Fix rough borders before judging the look [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: Leave the texture too dark; brighten with Curves [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: Leave opacity high enough to distract [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]
### Deep Glow for subtle professional glow
- Purpose: Add Deep Glow for a subtle glow that gives a professional look [T: 05-viral-project-breakdown-page-framework.txt]. The glow is the cherry on top of the element [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Finish the element design first [G].
  2. Add Deep Glow to the element [T: 05-viral-project-breakdown-page-framework.txt].
  3. Keep the glow subtle [T: 05-viral-project-breakdown-page-framework.txt].
  4. Zoom in to check the glow [T: 05-viral-project-breakdown-page-framework.txt].
  5. In Remotion, use a soft text shadow or drop shadow filter instead [G].
- Exact values: Glow radius and intensity: no value given; described as subtle [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: [G] Remotion translation of Deep Glow; shadow values and hex color are [G] examples.
  ```tsx
  export const GlowingTitle = () => (
    <h1 style={{color: '#FFFFFF', // [G] example hex
      textShadow: '0 0 18px rgba(255,255,255,0.55), ' + // [G]
        '0 0 42px rgba(255,255,255,0.25)'}}> {/* [G] subtle glow */}
      Title
    </h1>
  );
  ```
- Do this / Don't do this:
  - Do: Keep the glow subtle [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Check the glow zoomed in and at final size [T: 05-viral-project-breakdown-page-framework.txt] [G].
  - Don't: Let glow blur the letterforms into unreadability [G].
  - Don't: Add glow to every element; the focal element should lead [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Stacking effects
- Purpose: Combine simple PNG layers with stacked effects such as Deep Glow and tint [T: 05-viral-project-breakdown-page-framework.txt]. Stacking simple effects creates the finished look [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Start with simple PNG or graphic layers [T: 05-viral-project-breakdown-page-framework.txt].
  2. Stack Deep Glow on top [T: 05-viral-project-breakdown-page-framework.txt].
  3. Animate glow from zero to subtle [T: 05-viral-project-breakdown-page-framework.txt].
  4. Animate tint from yellow to red [T: 05-viral-project-breakdown-page-framework.txt].
  5. In Remotion, drive tint and glow from the same progress value [G].
- Exact values: Tint changes from yellow to red [T: 05-viral-project-breakdown-page-framework.txt]. Glow end value is unclear in transcription and no clean value is given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: [G] Remotion translation; interpolation ranges and hex colors are [G] examples.
  ```tsx
  export const Stacked = () => {
    const frame = useCurrentFrame();
    const p = interpolate(frame, [0, 30], [0, 1], // [G] timing
      {extrapolateRight: 'clamp'});
    const tint = interpolateColors(p, [0, 1],
      ['#FFD23F', '#E63946']); // [G] hex for yellow to red
    return <div style={{backgroundColor: tint, // [G]
      boxShadow: `0 0 ${p * 32}px ${tint}`}} />; // [G] glow growth
  };
  ```
- Do this / Don't do this:
  - Do: Build richness from simple layers plus stacked effects [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Animate effect strength, not only position [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Stack effects until the base graphic is hidden [G].
  - Don't: Invent a glow value and present it as a transcript value [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Blend mode Add
- Purpose: A simple PNG layer uses blend mode Add instead of Normal [T: 05-viral-project-breakdown-page-framework.txt]. Playing with blend modes is a fundamental concept to master [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Place the PNG or graphic layer [T: 05-viral-project-breakdown-page-framework.txt].
  2. Change blend mode from Normal to Add [T: 05-viral-project-breakdown-page-framework.txt].
  3. Check the result; it can go a little weird [T: 05-viral-project-breakdown-page-framework.txt].
  4. Adjust until it sits correctly [T: 05-viral-project-breakdown-page-framework.txt].
  5. In Remotion, use CSS plus-lighter or screen as the Add translation [G].
- Exact values: Blend mode named: Add [T: 05-viral-project-breakdown-page-framework.txt]. Opacity for this layer: no value given.
- Code/setting example: [G] Remotion translation of Add; CSS blend names and hex color are [G].
  ```tsx
  export const GlowLayer = () => (
    <AbsoluteFill style={{mixBlendMode: 'plus-lighter', // [G] Add-like
      background: 'radial-gradient(circle, #FF7A1A, transparent)'}} /> // [G]
  );
  // Fallback if plus-lighter is unsupported: 'screen' [G]
  ```
- Do this / Don't do this:
  - Do: Master blend modes as a fundamental [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Compare Normal, Add, and Multiply on the same layer before choosing [G].
  - Don't: Ignore blend modes; things fall apart [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Use Add over bright backgrounds without checking for blowout [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
### Gradient ramp fake translucency
- Purpose: A text layer with a gradient ramp hacks a translucent look [T: 05-viral-project-breakdown-page-framework.txt]. Against almost-black contrast, it looks like it is there [T: 05-viral-project-breakdown-page-framework.txt]. Contrast can fake translucency [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Create the text layer [T: 05-viral-project-breakdown-page-framework.txt].
  2. Apply a gradient ramp [T: 05-viral-project-breakdown-page-framework.txt].
  3. Use near-black contrast so it reads as translucent [T: 05-viral-project-breakdown-page-framework.txt].
  4. In Remotion, clip a CSS gradient to the text instead [G].
  5. Check the text still reads at final size [G].
- Exact values: Gradient values: no value given [T: 05-viral-project-breakdown-page-framework.txt]. Background described as almost black [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: [G] Remotion translation; gradient stops and hex colors are [G] examples.
  ```tsx
  export const GhostText = () => (
    <AbsoluteFill style={{backgroundColor: '#0A0A0C'}}> {/* [G] near-black */}
      <h1 style={{backgroundImage: // [G] gradient ramp
        'linear-gradient(180deg, #3A3A42, #141418)', // [G] stops
        WebkitBackgroundClip: 'text', color: 'transparent'}}> {/* [G] */}
        Ghost
      </h1>
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Use contrast to fake translucency when true transparency is not needed [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Keep the effect for background or oversized text [G].
  - Don't: Assume the element is truly translucent [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Put important readable information in ghost text [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]
## Mini checklist for this category
- [ ] Motion is not always-60-FPS robotic; posterize finish is 12-18 if used [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Texture is animated, borders fixed, blend mode Multiply, opacity not distracting [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Texture posterize is five or eight if the transcript recipe is followed [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Glow is subtle and checked zoomed in [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Stacked effects animate, such as tint yellow to red [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Blend mode choice was tested, not left on Normal by habit [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Ghost text is decorative, never the only carrier of information [G].
- [ ] Every After Effects to Remotion translation in code is marked [G] [G].
