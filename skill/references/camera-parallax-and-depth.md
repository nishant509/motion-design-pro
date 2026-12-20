# Camera, Parallax, and Depth

## When to read this file

Read this file when a scene feels flat and needs depth, a camera move, or layered movement [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 05-viral-project-breakdown-page-framework.txt]. Read it before building foreground and background layers [G].

## Quick summary

Foreground plus background elements create depth and parallax [T: 03-claude-remotion-premium-motion-graphics.txt].
Animated blur with Y movement sells a camera going out [T: 05-viral-project-breakdown-page-framework.txt].
A null layer controls a camera or many layers at once [T: 05-viral-project-breakdown-page-framework.txt].
Low-opacity shapes let a moving background react through them [T: 05-viral-project-breakdown-page-framework.txt].
Change the control, not every layer [T: 05-viral-project-breakdown-page-framework.txt].

## Techniques

### Foreground and background parallax depth

- Purpose: Add foreground and background elements so a flat scene gains depth and parallax [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Paste or write the script line for the scene [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Enter the exact duration for the scene [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Add background elements [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Add foreground elements [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Move the layers at different speeds [G].
  6. Describe and check the animation you want [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: no value given [T: 03-claude-remotion-premium-motion-graphics.txt]. Layer speeds and distances in code: [G].
- Code/setting example: Two-speed parallax in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const bgX = interpolate(frame, [0, 60], [0, -60]); // [G] frames and distance
  const fgX = interpolate(frame, [0, 60], [0, -240]); // [G] frames and distance
  return (
    <AbsoluteFill> {/* [G] */}
      <div style={{transform: `translateX(${bgX}px)`}}><Background /></div> {/* [G] */}
      <div style={{transform: `translateX(${fgX}px)`}}><Foreground /></div> {/* [G] */}
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Ask for foreground and background elements to create depth [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: Keep the main subject on the clearest layer [G].
  - Don't: Ship completely flat design with no texture or depth [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: Move every layer at the same speed and call it parallax [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Animated blur and Y position on a 3D layer

- Purpose: Animate blur while moving Y position so the shot feels like a camera going out [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Make the unit a 3D layer or a single component [T: 05-viral-project-breakdown-page-framework.txt].
  2. Animate blur radius from 12 to zero [T: 05-viral-project-breakdown-page-framework.txt].
  3. Move the Y position at the same time [T: 05-viral-project-breakdown-page-framework.txt].
  4. Check that it feels like the camera is going out [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: Blur radius from 12 to zero [T: 05-viral-project-breakdown-page-framework.txt]. No Y distance or duration given [T: 05-viral-project-breakdown-page-framework.txt]. Y distance and frames in code: [G].
- Code/setting example: Blur and Y reveal in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const blur = interpolate(frame, [0, 24], [12, 0], { // 12 to zero [T: 05-viral-project-breakdown-page-framework.txt], frames [G]
    extrapolateRight: "clamp", // [G]
  });
  const y = interpolate(frame, [0, 24], [60, 0]); // [G] frames and distance
  return <div style={{filter: `blur(${blur}px)`, transform: `translateY(${y}px)`}} />; // [G]
  ```
- Do this / Don't do this:
  - Do: Pair blur with Y movement to sell the camera move [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: End at blur zero so the reveal lands sharp [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Leave residual blur on text the viewer must read [G].
  - Don't: Invent a Y distance and label it as a transcript value [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Null layer as control for camera and many layers

- Purpose: Use an empty control layer so one change moves a camera or many parented layers together [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Create a control wrapper or shared transform value [G].
  2. Parent the camera or layers to the control [T: 05-viral-project-breakdown-page-framework.txt].
  3. Animate the control position or rotation [T: 05-viral-project-breakdown-page-framework.txt].
  4. Adjust the control later instead of every layer [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: 2 camera nulls in the example, one moves left to right and one rotates [T: 05-viral-project-breakdown-page-framework.txt]. 3 cards parented to the card rotator [T: 05-viral-project-breakdown-page-framework.txt]. Angles and distances in code: [G].
- Code/setting example: Shared control transform in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const rotate = interpolate(frame, [0, 40], [-6, 0]); // [G] frames and degrees
  const x = interpolate(frame, [0, 40], [-120, 0]); // [G] frames and distance
  return (
    <div style={{transform: `translateX(${x}px) rotate(${rotate}deg)`}}> {/* [G] */}
      <Card /><Card /><Card /> {/* parented group [G] */}
    </div>
  );
  ```
- Do this / Don't do this:
  - Do: Control the camera through the null, not inside the camera itself [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Use one control when a late change is likely [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Go into each layer individually to rotate or change properties after animation is complete [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Give every layer its own copy of the same transform math [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Low-opacity shape over moving background

- Purpose: Place a rounded shape at low opacity over a moving gradient background so the background reacts through it [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Create a moving gradient background [T: 05-viral-project-breakdown-page-framework.txt].
  2. Create a rounded shape layer above it [T: 05-viral-project-breakdown-page-framework.txt].
  3. Set the shape opacity to maximum 20 [T: 05-viral-project-breakdown-page-framework.txt].
  4. Check that the background shows and reacts through the shape [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: Opacity maximum 20, not more than that [T: 05-viral-project-breakdown-page-framework.txt]. The unit is not stated in the transcript [T: 05-viral-project-breakdown-page-framework.txt]. CSS opacity conversion in code: [G].
- Code/setting example: Low-opacity panel over an animated gradient in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const hue = interpolate(frame, [0, 90], [220, 280]); // [G] frames and hue
  return (
    <AbsoluteFill style={{background: `linear-gradient(135deg, hsl(${hue},80%,55%), hsl(${hue + 40},80%,45%))`}}> {/* [G] */}
      <div style={{background: "#ffffff", opacity: 0.2, borderRadius: 24}} /> {/* maximum 20 [T: 05-viral-project-breakdown-page-framework.txt], CSS form [G] */}
    </AbsoluteFill>
  );
  ```
- Do this / Don't do this:
  - Do: Keep opacity at maximum 20 so foreground and background stay connected [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Put text on a separate, fully readable layer [G].
  - Don't: Use full opacity so the background cannot react [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: State the unit of 20 as fact; the transcript does not state it [T: 05-viral-project-breakdown-page-framework.txt].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

## Mini checklist for this category

- [ ] Foreground and background layers exist and move at different speeds [T: 03-claude-remotion-premium-motion-graphics.txt] [G].
- [ ] Blur reveal runs from 12 to zero with Y movement [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] One control drives the camera or layer group [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Panel opacity stays at maximum 20 over the moving background [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Speeds, distances, and angles not in a transcript are labelled [G].
- [ ] Text stays sharp and readable after every camera move [G].
