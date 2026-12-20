# AI-Assisted Workflow

## When to read this file
Read this file when an AI tool helps generate motion graphics scene by scene [T: 03-claude-remotion-premium-motion-graphics.txt].
Read it before prompting, so the human plan stays in charge [T: 03-claude-remotion-premium-motion-graphics.txt].
For copying-versus-inspiration and tool-route disagreements, also read [conflicts](conflicts.md); both sides are kept there and no winner is picked silently [G].

## Quick summary
- Human makes the plan. AI handles execution and variations [T: 03-claude-remotion-premium-motion-graphics.txt].
- Lock palette, duration, frame rate, aspect ratio, and references before generating [T: 03-claude-remotion-premium-motion-graphics.txt].
- Analyze the full script first, then generate one script line at a time [T: 03-claude-remotion-premium-motion-graphics.txt].
- Break cheap AI patterns: default orange, robotic smoothness, flat textureless design [T: 03-claude-remotion-premium-motion-graphics.txt].

## Techniques

### Identify and break cheap AI patterns
- Purpose: Spot the cheap patterns AI motion design leaves, then fix each one [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Check for a default orange color in chart animation [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Check for ultra-smooth robotic motion [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Check for completely flat design with no textures [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Check for limited repeated formats, such as paper cut-outs and stick men [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Fix each pattern you find before delivery [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: 60 FPS is named as the robotic default [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```ts
  // Pattern check list structure [G]
  const cheapPatterns = ["default-orange", "robotic-60fps", "flat-no-texture", "limited-format"]; // 60 FPS default [T: 03-claude-remotion-premium-motion-graphics.txt]
  ```
- Do this / Don't do this:
  - Do: check every generated scene against the pattern list [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: add a finishing treatment after generation to break patterns [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: ship default orange chart color [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: leave flat, textureless design as the final look [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Human plan, AI execution
- Purpose: Keep creative decisions human while AI customizes and creates variations [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Make the creative plan yourself [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Decide palette, duration, frame rate, and references before generation [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Give execution work to the AI [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Judge every output against your plan [G].
- Exact values: no value given [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```ts
  // Plan object structure [G]
  const plan = { palette: ["#111111"], durationInFrames: 120, fps: 24, references: ["frame-01.png"] }; // 24 fps example [T: 03-claude-remotion-premium-motion-graphics.txt]; other values [G]
  ```
- Do this / Don't do this:
  - Do: build personal taste and style for the long run [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: use AI for variations of your own idea [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: give one prompt to edit an entire video as a shortcut [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: let the AI make the creative decisions [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Connect Remotion with Claude
- Purpose: Set up the Claude and Remotion connection before generation work [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Get a basic Claude subscription [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Connect Remotion with Claude [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Follow a connection tutorial if you do not know how [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Test the connection on a small scene before a full job [G].
- Exact values: Basic subscription; no price given [T: 03-claude-remotion-premium-motion-graphics.txt]. Connection steps are not explained in the transcript [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```text
  setup check [G]: subscription active -> Remotion connected -> test scene renders
  ```
- Do this / Don't do this:
  - Do: finish setup before starting scene generation [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: note the tool-route conflict in [conflicts](conflicts.md): Remotion with Claude here [T: 03-claude-remotion-premium-motion-graphics.txt], Adobe and 3D routes elsewhere [T: 04-complete-guide-learning-motion-design.txt].
  - Don't: invent connection steps the transcript does not give [G].
  - Don't: present one tool route as the only correct route [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Measure exact duration with in and out points
- Purpose: Know the exact duration of the part that needs animation before generating it [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Watch the full video once [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Select the in point of the part that needs animation [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Select the out point [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Check the duration [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Note the duration down and enter it in the prompt [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: Exact duration is required; no example duration number is given [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```ts
  // Duration conversion structure [G]
  const durationInFrames = Math.round((outSeconds - inSeconds) * fps); // fps from your locked plan [G]
  ```
- Do this / Don't do this:
  - Do: enter the exact duration for each line or scene [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: measure before generating, not after [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: generate without knowing the exact duration [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: guess a duration value and label it as transcript value [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Map each script line to a visual scene
- Purpose: Turn each script idea into a visual action that represents it [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Take one script line or idea [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Choose a visual action that represents that idea [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Repeat for each scene in order [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Check that the final scene shows the goal achieved [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: 4 scenes in the example: discover broken car, fix car, car drives out for "send an email", car crosses finishing line [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```ts
  // Scene map structure [G]
  const scenes = [{ line: "...", visual: "magnifying glass finds broken car" }]; // example visual [T: 03-claude-remotion-premium-motion-graphics.txt]
  ```
- Do this / Don't do this:
  - Do: let a visual metaphor carry meaning [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: keep scene order matched to script order [G].
  - Don't: animate a line with a visual that means something else [G].
  - Don't: skip the goal-achieved final beat when the script has one [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Combine inspiration elements
- Purpose: Combine a liked subject and a liked texture or detail into your own frame [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Search Pinterest for the subject [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Save an image you like, such as a red F1 car [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Save a second image for a texture you like, such as halftone from a chess piece [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Combine subject and texture in your own design [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Check the result is your own work, not a copy [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: no value given [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```text
  inspiration note [G]: subject = red F1 car [T: 03-claude-remotion-premium-motion-graphics.txt]; texture = halftone [T: 03-claude-remotion-premium-motion-graphics.txt]
  ```
- Do this / Don't do this:
  - Do: take a texture from an unrelated object as your style detail [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: read both sides in [conflicts](conflicts.md): minor changes to others' work are called copying or theft [T: 03-claude-remotion-premium-motion-graphics.txt], while taking bits from several people's work is taught elsewhere [T: 04-complete-guide-learning-motion-design.txt].
  - Don't: use someone else's work as reference, change two or three minor things, and call it inspired [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: pick a silent winner in the copying-versus-inspiration conflict [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Generate reference frames with constraints
- Purpose: Generate still reference frames locked to your palette, view, aspect ratio, and texture before animation [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Put your color palette into the image generator [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Describe the subject and view, such as a red broken F1 car in side view [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. State the aspect ratio [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. State the texture and where it sits, such as subtle halftone inside the car [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Check the result against your need [T: 03-claude-remotion-premium-motion-graphics.txt].
  6. Ask for changes and repeat until exact [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: Aspect ratio 16:9 in the example [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```text
  prompt parts [G]: palette + "red broken F1 car, side view" + 16:9 + "subtle halftone inside the car" [T: 03-claude-remotion-premium-motion-graphics.txt]
  ```
- Do this / Don't do this:
  - Do: request changes until the frame is exact [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: state view, aspect ratio, and texture placement in the prompt [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: accept a too-three-dimensional subject when a proper side view is needed [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: accept texture in the background when it belongs inside the subject [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Generate asset variants for transformation
- Purpose: Generate the same asset in other states, locations, and poses as transformation references [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Generate the first state of the asset [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Ask for the exact same asset in the second state, such as brand new [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Generate the same asset in other needed locations and poses [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Keep all variants as references for animation [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: no value given [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```ts
  // Variant list structure [G]
  const variants = ["broken", "brand-new", "driving-out", "finish-line"]; // states from the example [T: 03-claude-remotion-premium-motion-graphics.txt]
  ```
- Do this / Don't do this:
  - Do: upload variant images as reference when animation output is wrong [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: keep the asset identical across states [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: forget reference images you already generated [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: regenerate a different-looking asset for the second state [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Generate a consistent frame set
- Purpose: Generate matching frames for different scene moments in one palette and texture style [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Describe the first frame with palette and texture style [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Describe the next frames in a similar way [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Remove text you do not need [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Keep the set consistent across frames [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: 3 frames in the example: clean UI, broken car, magnifying glass [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```ts
  // Frame set structure [G]
  const frameSet = ["clean-ui", "broken-car", "magnifying-glass"]; // example set [T: 03-claude-remotion-premium-motion-graphics.txt]
  ```
- Do this / Don't do this:
  - Do: describe each frame in a similar way to hold the style [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: reuse the same palette and texture wording [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: keep a lot of unneeded text in a generated UI frame [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: change style wording between frames in one set [G].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Script analysis before scene generation
- Purpose: Let the AI analyze the full script first, then generate scene by scene with provided resources [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Paste the entire script [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Ask for analysis only [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. State that generation will be scene by scene with provided resources [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Read the analysis report [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Paste the single line you want animated next [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: One line at a time after full-script analysis [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```text
  prompt order [G]: full script -> "analyze only" -> one line -> constraints -> frames [T: 03-claude-remotion-premium-motion-graphics.txt]
  ```
- Do this / Don't do this:
  - Do: merge two scenes in one prompt when they belong together [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: provide your resources with the scene prompt [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: ask for the whole video in one prompt [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: skip the analysis step and jump to generation [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Prompt with locked constraints
- Purpose: Lock palette, reference style, frame rate, motion blur, and aspect ratio in every scene prompt [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Paste the script line [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Enter the exact duration [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. State: use only the provided color palette [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. State: follow the reference image visual style [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. State frame rate and motion blur [T: 03-claude-remotion-premium-motion-graphics.txt].
  6. State the exact aspect ratio [T: 03-claude-remotion-premium-motion-graphics.txt].
  7. Attach the generated frames [T: 03-claude-remotion-premium-motion-graphics.txt].
  8. Describe the kind of motion you want [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: 24 fps with motion blur [T: 03-claude-remotion-premium-motion-graphics.txt]. Exact aspect ratio required; example frames are 16:9 [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```tsx
  // Remotion composition settings structure [G]
  <Composition fps={24} width={1920} height={1080} /> // 24 fps and 16:9 from transcript example [T: 03-claude-remotion-premium-motion-graphics.txt]; pixel size [G]
  ```
- Do this / Don't do this:
  - Do: use 24 fps with motion blur to avoid robotic motion [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: repeat locked constraints in every scene prompt [G].
  - Don't: let the AI use default color or flat textureless design [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: leave frame rate or aspect ratio unstated [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

### Iterate, upscale, and cancel failing shots
- Purpose: Fix low-quality or wrong output, and cancel shots that keep failing [T: 03-claude-remotion-premium-motion-graphics.txt].
- Steps:
  1. Check the generated scene [T: 03-claude-remotion-premium-motion-graphics.txt].
  2. Ask for upscale if quality is low [T: 03-claude-remotion-premium-motion-graphics.txt].
  3. Upload correct reference images if parts are wrong [T: 03-claude-remotion-premium-motion-graphics.txt].
  4. Ask for specific style fixes, such as more stylized smoke [T: 03-claude-remotion-premium-motion-graphics.txt].
  5. Refine the prompt a few times if needed [T: 03-claude-remotion-premium-motion-graphics.txt].
  6. Cancel the shot if results stay poor [T: 03-claude-remotion-premium-motion-graphics.txt].
  7. Download the scene when it is right [T: 03-claude-remotion-premium-motion-graphics.txt].
- Exact values: "A few times" of prompt refinement; no exact count given [T: 03-claude-remotion-premium-motion-graphics.txt].
- Code/setting example:
  ```text
  shot log [G]: scene -> verdict (keep / upscale / fix / cancel) -> reason
  ```
- Do this / Don't do this:
  - Do: generate a replacement shot by following the same process [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Do: name the exact wrong part when asking for a fix [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: keep a weird shot or a cartoon-like ending that does not fit [T: 03-claude-remotion-premium-motion-graphics.txt].
  - Don't: refine forever instead of cancelling a failing shot [T: 03-claude-remotion-premium-motion-graphics.txt].
- Source: [T: 03-claude-remotion-premium-motion-graphics.txt]

## Mini checklist for this category
- [ ] Human plan is written before generation [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Palette, exact duration, frame rate, and aspect ratio are locked [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Full script was analyzed before scene generation [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Each scene prompt carries locked constraints and reference frames [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Cheap AI patterns were checked and fixed [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Failing shots were fixed, replaced, or cancelled [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Copying-versus-inspiration conflict was checked in [conflicts](conflicts.md) [G].
