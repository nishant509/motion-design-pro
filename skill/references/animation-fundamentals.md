# Animation Fundamentals

## When to read this file

Read this file when a request needs movement itself: keyframes, easing, masks, match cuts, or reactive elements [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt]. Read it before animating a title, shape, logo, or scene transition [G].

## Quick summary

Keyframes mark key moments in time [T: 04-complete-guide-learning-motion-design.txt].
Easing stops motion from feeling linear [T: 04-complete-guide-learning-motion-design.txt].
Masks hide and show parts of layers [T: 04-complete-guide-learning-motion-design.txt].
Pre-compose messy groups so they can move as one unit [T: 05-viral-project-breakdown-page-framework.txt].
Use proximity logic when elements must react to one control [T: 05-viral-project-breakdown-page-framework.txt].

## Techniques

### Keyframes

- Purpose: Tell the software that something must happen at a specific moment in time, such as a pen moving across the screen [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Choose the property that will change, such as position [G].
  2. Set its value at the start frame [G].
  3. Set its value at the end frame [G].
  4. Read the current frame with `useCurrentFrame()` [G].
  5. Interpolate between the start and end values [G].
  6. Preview the movement before adding easing [G].
- Exact values: 2 keyframes in the pen example, one at the start moment and one at the end moment [T: 04-complete-guide-learning-motion-design.txt]. Frame numbers and distance: no value given [T: 04-complete-guide-learning-motion-design.txt].
- Code/setting example: Remotion translation of the keyframe idea [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const x = interpolate(frame, [0, 30], [0, 400], { // [G] frames and distance
    extrapolateLeft: "clamp", // [G]
    extrapolateRight: "clamp", // [G]
  });
  return <div style={{transform: `translateX(${x}px)`}} />; // [G]
  ```
- Do this / Don't do this:
  - Do: Place a clear start keyframe and end keyframe [T: 04-complete-guide-learning-motion-design.txt].
  - Do: Name frame constants so timing is easy to change [G].
  - Don't: Leave the motion linear without easing [T: 04-complete-guide-learning-motion-design.txt].
  - Don't: Scatter magic frame numbers through the component [G].
- Source: [T: 04-complete-guide-learning-motion-design.txt]

### Easing

- Purpose: Smooth keyframed motion so it goes slow to fast or fast to slow instead of linearly straight across [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Set the start and end keyframes first [T: 04-complete-guide-learning-motion-design.txt].
  2. Decide whether the move starts slow or ends slow [T: 04-complete-guide-learning-motion-design.txt].
  3. Apply an easing curve to the interpolation [G].
  4. Preview the move at full speed [G].
  5. Change the curve if the move still feels robotic [G].
- Exact values: No easing names, curves, or durations given [T: 04-complete-guide-learning-motion-design.txt]. Curve choice in code: [G].
- Code/setting example: Eased interpolation in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const x = interpolate(frame, [0, 30], [0, 400], { // [G] frames and distance
    easing: Easing.out(Easing.cubic), // [G] curve not in transcript
    extrapolateLeft: "clamp", // [G]
    extrapolateRight: "clamp", // [G]
  });
  ```
- Do this / Don't do this:
  - Do: Ease keyframed movement that should not feel linear [T: 04-complete-guide-learning-motion-design.txt].
  - Do: Try slow-to-fast and fast-to-slow versions before choosing [T: 04-complete-guide-learning-motion-design.txt].
  - Don't: Leave animation linear by default [T: 04-complete-guide-learning-motion-design.txt].
  - Don't: Present a chosen curve as a transcript value [G].
- Source: [T: 04-complete-guide-learning-motion-design.txt]

### Masks to hide and show

- Purpose: Hide and show certain parts of layers, in 2D and also in 3D [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Choose the layer part to hide or show [T: 04-complete-guide-learning-motion-design.txt].
  2. Wrap the layer in a container with hidden overflow [G].
  3. Animate the inner layer or the container edge [G].
  4. Check what is hidden and what is shown [T: 04-complete-guide-learning-motion-design.txt].
- Exact values: no value given [T: 04-complete-guide-learning-motion-design.txt]. Container size and reveal timing in code: [G].
- Code/setting example: Overflow mask reveal in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const y = interpolate(frame, [0, 20], [80, 0], { // [G] frames and distance
    extrapolateRight: "clamp", // [G]
  });
  return (
    <div style={{overflow: "hidden"}}> {/* [G] */}
      <div style={{transform: `translateY(${y}px)`}}>Title</div> {/* [G] */}
    </div>
  );
  ```
- Do this / Don't do this:
  - Do: Learn masks as a basic, not an advanced extra [T: 04-complete-guide-learning-motion-design.txt].
  - Do: Test the mask at the first and last frame [G].
  - Don't: Let masked content leak outside the container [G].
  - Don't: Hide content the viewer still needs to read [G].
- Source: [T: 04-complete-guide-learning-motion-design.txt]

### Learn built-in effects before building from scratch

- Purpose: Use effects already built into the software before building the same thing from scratch [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. List the effect the scene needs [G].
  2. Check the built-in tools of the stack first [T: 04-complete-guide-learning-motion-design.txt].
  3. Learn the basic built-in effects [T: 04-complete-guide-learning-motion-design.txt].
  4. Build from scratch only when no built-in exists [T: 04-complete-guide-learning-motion-design.txt].
- Exact values: no value given [T: 04-complete-guide-learning-motion-design.txt].
- Code/setting example: Prefer a built-in Remotion helper over hand-rolled math [G].
  ```tsx
  // Check interpolate() and spring() before writing custom easing math. [G]
  const frame = useCurrentFrame(); // [G]
  const {fps} = useVideoConfig(); // [G]
  const scale = spring({frame, fps, config: {damping: 200}}); // [G] damping
  return <div style={{transform: `scale(${scale})`}} />; // [G]
  ```
- Do this / Don't do this:
  - Do: Go through what the software already has built in [T: 04-complete-guide-learning-motion-design.txt].
  - Do: Learn what the software has to offer [T: 04-complete-guide-learning-motion-design.txt].
  - Don't: Build things from scratch without knowing they already exist [T: 04-complete-guide-learning-motion-design.txt].
  - Don't: Add a dependency before checking built-in helpers [G].
- Source: [T: 04-complete-guide-learning-motion-design.txt]

### 12 principles of animation

- Purpose: Study animation theory beyond software operation, using the book named in the transcript [T: 04-complete-guide-learning-motion-design.txt].
- Steps:
  1. Study the 12 principles of animation [T: 04-complete-guide-learning-motion-design.txt].
  2. Learn squash and stretch [T: 04-complete-guide-learning-motion-design.txt].
  3. Learn overshoot [T: 04-complete-guide-learning-motion-design.txt].
  4. Apply the principles in projects [T: 04-complete-guide-learning-motion-design.txt].
  5. Keep the other principle names out of the skill until a transcript names them [G].
- Exact values: 12 principles [T: 04-complete-guide-learning-motion-design.txt]. Only squash and stretch and overshoot are named [T: 04-complete-guide-learning-motion-design.txt]. Amounts: no value given [T: 04-complete-guide-learning-motion-design.txt].
- Code/setting example: Overshoot with a spring, translated to Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const {fps} = useVideoConfig(); // [G]
  const scale = spring({frame, fps, config: {damping: 12}}); // [G] damping
  // Low damping lets scale pass its target, then settle. [G]
  return <div style={{transform: `scale(${scale})`}} />; // [G]
  ```
- Do this / Don't do this:
  - Do: Focus on theory so the principles start to make sense [T: 04-complete-guide-learning-motion-design.txt].
  - Do: Name squash, stretch, or overshoot in the delivery note when used [G].
  - Don't: Invent values for squash or overshoot and label them as transcript values [G].
  - Don't: List principle names no transcript gave [G].
- Source: [T: 04-complete-guide-learning-motion-design.txt]

### Pre-compose to clean and isolate

- Purpose: Wrap many effects and layers into one unit so the timeline looks clean, then move and animate the unit in isolation [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Build the effects inside one component [G].
  2. Render that component as a single layer in the parent scene [G].
  3. Animate the whole component from outside [T: 05-viral-project-breakdown-page-framework.txt].
  4. Edit inside the component without breaking outside effects [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: no value given [T: 05-viral-project-breakdown-page-framework.txt]. Zoom and timing values in code: [G].
- Code/setting example: Component as a pre-composed unit in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const scale = interpolate(frame, [0, 24], [0.9, 1], { // [G] frames and scale
    extrapolateRight: "clamp", // [G]
  });
  return (
    <div style={{transform: `scale(${scale})`}}> {/* [G] */}
      <TitleCard /> {/* inner layers stay isolated [G] */}
    </div>
  );
  ```
- Do this / Don't do this:
  - Do: Group messy layers before animating them together [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Remember complex effects are often simple fundamentals combined [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Leave a messy timeline ungrouped [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Reach inside the unit from the parent scene [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Match cuts in motion

- Purpose: Cut in motion so the next content is already there when the first element drops, slides, or fades away [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Move the first element in motion [T: 05-viral-project-breakdown-page-framework.txt].
  2. Slide or fade it away [T: 05-viral-project-breakdown-page-framework.txt].
  3. Reveal the next content already in place as it drops [T: 05-viral-project-breakdown-page-framework.txt].
  4. Or morph one shape into another during movement, such as a ball becoming a square [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: No timing given [T: 05-viral-project-breakdown-page-framework.txt]. Cut frame and morph values in code: [G].
- Code/setting example: Shape swap during movement in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const x = interpolate(frame, [0, 40], [0, 500], { // [G] frames and distance
    extrapolateRight: "clamp", // [G]
  });
  const radius = frame < 20 ? "50%" : "0%"; // [G] cut frame
  return <div style={{transform: `translateX(${x}px)`, borderRadius: radius}} />; // [G]
  ```
- Do this / Don't do this:
  - Do: Treat match cuts as a fundamental animation transition [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Keep the movement continuous across the cut [G].
  - Don't: Stop the element, then cut, then restart it [G].
  - Don't: Leave a gap frame with neither content visible [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### UI metaphor for context

- Purpose: Move the camera through a familiar user interface so the audience instantly knows where they are, such as a viewer watching on YouTube [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Build a familiar UI frame [T: 05-viral-project-breakdown-page-framework.txt].
  2. Place the content inside the UI metaphor [T: 05-viral-project-breakdown-page-framework.txt].
  3. Move the camera through the UI [T: 05-viral-project-breakdown-page-framework.txt].
  4. Check that the context reads without explanation [G].
- Exact values: no value given [T: 05-viral-project-breakdown-page-framework.txt]. Camera distance and timing in code: [G].
- Code/setting example: Camera push into a UI frame in Remotion [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const scale = interpolate(frame, [0, 36], [1, 1.6], { // [G] frames and scale
    extrapolateRight: "clamp", // [G]
  });
  return (
    <div style={{transform: `scale(${scale})`}}> {/* [G] */}
      <BrowserFrame><VideoCard /></BrowserFrame> {/* [G] */}
    </div>
  );
  ```
- Do this / Don't do this:
  - Do: Use UI as a metaphor to give context [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Remember psychological decisions sit behind moving things this way [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Copy a real product UI so closely that it misleads viewers [G].
  - Don't: Add UI chrome that carries no context [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Proximity animation with expressions

- Purpose: Control how layers react to one moving control, so slabs turn red, move close, and shimmer without manual keyframes [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Create one control value, such as a Y position [T: 05-viral-project-breakdown-page-framework.txt].
  2. Compute each element's distance from the control [G].
  3. Map distance to color, position, or glow [G].
  4. Move only the control and check that elements react [T: 05-viral-project-breakdown-page-framework.txt].
  5. Change speed by changing the control, not every element [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: One Y position controls the reaction in the example [T: 05-viral-project-breakdown-page-framework.txt]. No expression code given [T: 05-viral-project-breakdown-page-framework.txt]. Distance thresholds and colors in code: [G].
- Code/setting example: Proximity reaction translated to Remotion; expression code was not shown in the transcript [G].
  ```tsx
  const frame = useCurrentFrame(); // [G]
  const controlY = interpolate(frame, [0, 60], [0, 600]); // [G] frames and distance
  const distance = Math.abs(itemY - controlY); // [G]
  const active = distance < 80; // [G] threshold
  const background = active ? "#e03131" : "#343a40"; // [G] colors
  return <div style={{background}} />; // [G]
  ```
- Do this / Don't do this:
  - Do: Drive many reactions from one control [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Keep the reaction formula in one shared function [G].
  - Don't: Keyframe every reaction manually, then redo all of them when pacing changes [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Claim the code above came from the transcript [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

## Mini checklist for this category

- [ ] Every move has a start keyframe and an end keyframe [T: 04-complete-guide-learning-motion-design.txt].
- [ ] Easing is applied; nothing is linear unless intended [T: 04-complete-guide-learning-motion-design.txt].
- [ ] Curve and duration values not in a transcript are labelled [G].
- [ ] Masks hide and show exactly the intended parts [T: 04-complete-guide-learning-motion-design.txt].
- [ ] Built-in effects were checked before building from scratch [T: 04-complete-guide-learning-motion-design.txt].
- [ ] Messy layer groups are pre-composed into one unit [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Match cuts keep movement continuous across the cut [G].
- [ ] Reactive elements follow one control, not manual keyframes [T: 05-viral-project-breakdown-page-framework.txt].
