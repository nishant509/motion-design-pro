# Plan: motion-design-pro

- Skill name: `motion-design-pro`
- Target stack: Remotion + React
- Date: 2026-12-20
- Sources: 5 transcripts, 131 technique entries, 120 distinct techniques.
- Source index: `transcripts/notes/_master-index.md`.
- This is Phase 3. This file is a plan only. No skill files are written yet.

## How categories were chosen

- Categories follow the transcripts. They are not generic filler.
- Design comes before motion in the transcripts [T: 01-design-principles-and-composition.txt] [T: 02-color-theory.txt] [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt].
- Color is its own episode [T: 02-color-theory.txt].
- The Claude and Remotion workflow is its own tutorial [T: 03-claude-remotion-premium-motion-graphics.txt].
- Learning routes and career steps fill one tutorial [T: 04-complete-guide-learning-motion-design.txt].
- Brief, story, and client work fill much of the breakdown [T: 05-viral-project-breakdown-page-framework.txt].
- Each technique has one primary home. Cross-references are listed separately.
- Each reference file must stay at 500 lines or less in Phase 5.
- The largest category has 28 techniques. It must use short entries in Phase 5. Split it if it passes 500 lines.

## Categories

| Category | Reference file | Purpose | Techniques | Feeding transcripts |
|---|---|---|---:|---|
| brief-and-strategy | references/brief-and-strategy.md | Read the brief, plan the story, avoid client traps. PAGE and payoff live here [T: 05-viral-project-breakdown-page-framework.txt]. | 28 | 05 |
| design-principles-and-composition | references/design-principles-and-composition.md | Build a strong frame before animating [T: 01-design-principles-and-composition.txt]. | 19 | 01, 02, 04, 05 |
| color-and-style | references/color-and-style.md | Choose and balance colors on purpose [T: 02-color-theory.txt]. | 16 | 01, 02, 03 |
| typography-and-text-animation | references/typography-and-text-animation.md | Make text readable, then animate it [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt]. | 7 | 04, 05 |
| animation-fundamentals | references/animation-fundamentals.md | Keyframes, easing, masks, match cuts, proximity [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt]. | 9 | 04, 05 |
| camera-parallax-and-depth | references/camera-parallax-and-depth.md | Move a camera or layers to create depth [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 05-viral-project-breakdown-page-framework.txt]. | 4 | 03, 05 |
| effects-and-texture | references/effects-and-texture.md | Glow, blend modes, posterize, texture finish [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 05-viral-project-breakdown-page-framework.txt]. | 6 | 03, 05 |
| sound-design | references/sound-design.md | Stack sound layers and build anticipation [T: 05-viral-project-breakdown-page-framework.txt]. | 3 | 05 |
| ai-assisted-workflow | references/ai-assisted-workflow.md | Human plan, AI execution, scene by scene [T: 03-claude-remotion-premium-motion-graphics.txt]. | 12 | 03, 04 |
| learning-and-career | references/learning-and-career.md | Learn in order, get feedback, build a portfolio [T: 04-complete-guide-learning-motion-design.txt]. | 16 | 01, 03, 04 |

Total assigned: 120 of 120 distinct techniques.

## Mandatory extra reference files

| Reference file | Purpose | Sources |
|---|---|---|
| references/principles.md | Short list of core principles only. Timing, easing, spacing, hierarchy, rhythm, contrast. Only what teachers said. | Design principles sections of all 5 note files [T: 01-design-principles-and-composition.txt] [T: 02-color-theory.txt] [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt] |
| references/vocabulary.md | Glossary of special words in simple English. | Vocabulary sections of all 5 note files. Same 5 sources as above. |
| references/conflicts.md | Every disagreement, both sides labelled. No silent winner. | Conflicts column of `_master-index.md`. Known groups: copying vs inspiration, tool route, paid courses, 80% design vs half sound, principle counts, PAGE Goal vs Emotion. |

## Cross-references (not primary homes)

- Brightness contrast: primary in color-and-style. Cross-reference from design-principles-and-composition [T: 01-design-principles-and-composition.txt] [T: 02-color-theory.txt].
- Purpose-first palette: primary in color-and-style. Cross-reference from ai-assisted-workflow [T: 02-color-theory.txt] [T: 03-claude-remotion-premium-motion-graphics.txt].
- Combine inspiration elements: primary in ai-assisted-workflow. Cross-reference from learning-and-career and brief-and-strategy [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 04-complete-guide-learning-motion-design.txt] [T: 05-viral-project-breakdown-page-framework.txt].
- Fundamentals and theory: primary in learning-and-career. Cross-reference from design-principles-and-composition [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 04-complete-guide-learning-motion-design.txt].
- Trap: music-first pacing: primary in brief-and-strategy. Cross-reference from sound-design [T: 05-viral-project-breakdown-page-framework.txt].
- Null layer control: primary in camera-parallax-and-depth. Cross-reference from animation-fundamentals [T: 05-viral-project-breakdown-page-framework.txt].

## Templates for Phase 6

Each template is a runnable Remotion + React starter. Adjustable values sit at the top of the file. Values from transcripts keep [T:] labels in comments. Translated values are labelled [G].

| Template file | Category | What it makes | Adjustable values at top |
|---|---|---|---|
| templates/page-brief.tsx | brief-and-strategy | A title card driven by a PAGE brief object. Problem, Audience, Goal, Emotion [T: 05-viral-project-breakdown-page-framework.txt]. | problem, audience, goal, emotion, titleText, colors, durationInFrames, fps |
| templates/rule-of-thirds-title.tsx | design-principles-and-composition | Title placed on a thirds intersection, with negative space [T: 01-design-principles-and-composition.txt]. | titleText, subtitleText, colors, fontSize, durationInFrames, fps |
| templates/logo-reveal.tsx | design-principles-and-composition | Logo reveal inside a frame-within-frame, with hierarchy [T: 01-design-principles-and-composition.txt]. | logoText, taglineText, colors, revealFrames, durationInFrames, fps |
| templates/color-harmony-title-card.tsx | color-and-style | Title card using 60-30-10 color roles [T: 02-color-theory.txt]. Grayscale check note in comments [T: 02-color-theory.txt]. | dominantColor, supportingColor, actionColor, titleText, durationInFrames, fps |
| templates/kinetic-typography.tsx | typography-and-text-animation | Sentence animated word by word, range-selector style [T: 05-viral-project-breakdown-page-framework.txt]. | sentence, colors, fontSize, letterSpacing, durationInFrames, fps |
| templates/lower-third.tsx | typography-and-text-animation | Name and title lower third, hierarchy first [T: 01-design-principles-and-composition.txt]. Layout values are [G]. No transcript teaches lower thirds directly. | nameText, titleText, colors, fontSize, durationInFrames, fps |
| templates/easing-keyframes-demo.tsx | animation-fundamentals | Shape moves with keyframes and easing [T: 04-complete-guide-learning-motion-design.txt]. Curve values are [G]. No curves are given in transcripts. | shapeColor, distance, easingName, durationInFrames, fps |
| templates/parallax-depth-scene.tsx | camera-parallax-and-depth | Foreground and background layers move at different speeds [T: 03-claude-remotion-premium-motion-graphics.txt]. | layerColors, layerSpeeds, titleText, durationInFrames, fps |
| templates/posterize-texture-finish.tsx | effects-and-texture | Choppy finish and animated texture overlay [T: 03-claude-remotion-premium-motion-graphics.txt]. After Effects steps translated to Remotion are [G]. | posterizeFps, textureOpacity, blendMode, durationInFrames, fps |
| templates/sound-cue-markers.tsx | sound-design | Visual cue markers for stacked sound layers [T: 05-viral-project-breakdown-page-framework.txt]. No audio files are bundled. Cue times are [G]. | cueList, colors, durationInFrames, fps |
| templates/scene-map-workflow.tsx | ai-assisted-workflow | One scene per script line, with locked constraints config [T: 03-claude-remotion-premium-motion-graphics.txt]. | sceneLines, palette, fps, aspectRatio, durationInFrames |

No template for learning-and-career. Reason: it teaches learning order and career steps [T: 04-complete-guide-learning-motion-design.txt]. It does not produce a motion graphic. A runnable template would invent content.

## Examples for Phase 6

Each example is a folder with `request.md`, `approach.md`, and output code. Every value follows the references. Translated values are labelled [G].

| Example folder | Sample request | Categories and references used |
|---|---|---|
| examples/01-logo-reveal-5s/ | Make a 5-second animated logo reveal. | design-principles-and-composition, color-and-style, animation-fundamentals. References: design-principles-and-composition.md, color-and-style.md, animation-fundamentals.md, principles.md. |
| examples/02-lower-third-name-title/ | Animate a lower third with a name and title. | typography-and-text-animation, design-principles-and-composition. References: typography-and-text-animation.md, design-principles-and-composition.md. |
| examples/03-kinetic-typography-sentence/ | Make kinetic typography for one sentence. | typography-and-text-animation, color-and-style, animation-fundamentals. References: typography-and-text-animation.md, color-and-style.md, animation-fundamentals.md. |
| examples/04-color-palette-title-card/ | Make a title card from a complementary palette. | color-and-style, design-principles-and-composition. References: color-and-style.md, design-principles-and-composition.md. Uses 60-30-10 and grayscale check [T: 02-color-theory.txt]. |
| examples/05-page-brief-client-video/ | Plan a client launch video from a website link and references. | brief-and-strategy, ai-assisted-workflow. References: brief-and-strategy.md, ai-assisted-workflow.md, conflicts.md. Uses PAGE [T: 05-viral-project-breakdown-page-framework.txt]. |

## Scripts decision for Phase 6

Make one script. It saves real checking work in Phase 8.

- File: `skill/scripts/validate-skill.py`
- Job: check SKILL.md frontmatter and line count. Check reference line counts. Check links in SKILL.md exist. Check technique entries carry [T:] or [G] labels. Search for placeholder text.
- Header must state: what it does, how to run it, example input, example output.
- No other scripts. Nothing else in the transcripts needs automation.

## Planned folder tree

```text
motion-design-pro/
├── README.md
├── LICENSE
├── CHANGELOG.md
├── .gitignore
├── docs/
│   ├── PLAN.md
│   ├── PROGRESS.md
│   └── HOW-IT-WAS-BUILT.md
├── skill/
│   ├── SKILL.md
│   ├── references/
│   │   ├── brief-and-strategy.md
│   │   ├── design-principles-and-composition.md
│   │   ├── color-and-style.md
│   │   ├── typography-and-text-animation.md
│   │   ├── animation-fundamentals.md
│   │   ├── camera-parallax-and-depth.md
│   │   ├── effects-and-texture.md
│   │   ├── sound-design.md
│   │   ├── ai-assisted-workflow.md
│   │   ├── learning-and-career.md
│   │   ├── principles.md
│   │   ├── vocabulary.md
│   │   └── conflicts.md
│   ├── templates/
│   │   ├── page-brief.tsx
│   │   ├── rule-of-thirds-title.tsx
│   │   ├── logo-reveal.tsx
│   │   ├── color-harmony-title-card.tsx
│   │   ├── kinetic-typography.tsx
│   │   ├── lower-third.tsx
│   │   ├── easing-keyframes-demo.tsx
│   │   ├── parallax-depth-scene.tsx
│   │   ├── posterize-texture-finish.tsx
│   │   ├── sound-cue-markers.tsx
│   │   └── scene-map-workflow.tsx
│   ├── examples/
│   │   ├── 01-logo-reveal-5s/
│   │   ├── 02-lower-third-name-title/
│   │   ├── 03-kinetic-typography-sentence/
│   │   ├── 04-color-palette-title-card/
│   │   └── 05-page-brief-client-video/
│   └── scripts/
│       └── validate-skill.py
└── transcripts/
    ├── raw/        (excluded from git in Phase 7)
    └── notes/
```

## Open questions and risks for later phases

1. Conflicts must carry into references/conflicts.md. Do not pick silent winners. Groups: copying vs inspiration, tool route, paid courses, 80% design vs half sound, principle counts, PAGE Goal vs Emotion.
2. No easing curves are given [T: 04-complete-guide-learning-motion-design.txt]. Phase 5 code values for easing must be labelled [G].
3. No durations are given for most techniques. Phase 5 and Phase 6 must write "no value given" or label chosen values [G].
4. After Effects techniques must be translated to Remotion + React in Phase 5. Every translated step is labelled [G]. Examples: Posterize Time, Deep Glow, range selector, proximity expressions [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 05-viral-project-breakdown-page-framework.txt].
5. Lower thirds and logo reveals are not taught directly. Phase 6 examples build them from hierarchy, negative space, and frame within a frame [T: 01-design-principles-and-composition.txt]. Layout values are [G].
6. Transcripts 04 and 05 end mid-sentence. Their last ideas may be incomplete.
7. Five traps are announced in 05. Only four are clearly named [T: 05-viral-project-breakdown-page-framework.txt]. Do not invent the fifth.
8. brief-and-strategy has 28 techniques. Watch the 500-line limit in Phase 5. Split into brief-and-strategy.md and story-and-hooks.md if needed. Update the SKILL.md category map if split.
9. Creator names and links for README credits are not known yet. Ask the user in Phase 7. Do not invent them.
10. License name and year are not known yet. Ask the user in Phase 7.

## Coverage appendix

Every distinct technique from `_master-index.md` appears exactly once below, in master-index order.

| Technique | Category | Reference file |
|---|---|---|
| Design before motion / design first | design-principles-and-composition | references/design-principles-and-composition.md |
| Contrast | design-principles-and-composition | references/design-principles-and-composition.md |
| Brightness contrast and grayscale check | color-and-style | references/color-and-style.md |
| Negative space | design-principles-and-composition | references/design-principles-and-composition.md |
| Repetition | design-principles-and-composition | references/design-principles-and-composition.md |
| Pattern | design-principles-and-composition | references/design-principles-and-composition.md |
| Rhythm | design-principles-and-composition | references/design-principles-and-composition.md |
| Unity | design-principles-and-composition | references/design-principles-and-composition.md |
| Harmony (elements together) | design-principles-and-composition | references/design-principles-and-composition.md |
| Balance and visual weight | design-principles-and-composition | references/design-principles-and-composition.md |
| Symmetrical balance | design-principles-and-composition | references/design-principles-and-composition.md |
| Asymmetrical balance | design-principles-and-composition | references/design-principles-and-composition.md |
| Tension | design-principles-and-composition | references/design-principles-and-composition.md |
| Hierarchy | design-principles-and-composition | references/design-principles-and-composition.md |
| Composition as placement | design-principles-and-composition | references/design-principles-and-composition.md |
| Rule of thirds | design-principles-and-composition | references/design-principles-and-composition.md |
| Leading lines | design-principles-and-composition | references/design-principles-and-composition.md |
| Frame within a frame | design-principles-and-composition | references/design-principles-and-composition.md |
| Grid and margins | design-principles-and-composition | references/design-principles-and-composition.md |
| Intentional placement | design-principles-and-composition | references/design-principles-and-composition.md |
| Color with context | color-and-style | references/color-and-style.md |
| Primary colors and the color wheel | color-and-style | references/color-and-style.md |
| RGB for digital, CMYK for print | color-and-style | references/color-and-style.md |
| Adjust hue, saturation, and value | color-and-style | references/color-and-style.md |
| Monochromatic harmony | color-and-style | references/color-and-style.md |
| Analogous harmony | color-and-style | references/color-and-style.md |
| Complementary harmony | color-and-style | references/color-and-style.md |
| Split-complementary harmony | color-and-style | references/color-and-style.md |
| Triadic harmony | color-and-style | references/color-and-style.md |
| Tetradic harmony | color-and-style | references/color-and-style.md |
| Square harmony | color-and-style | references/color-and-style.md |
| Purpose-first palette, duration, frame rate, references | color-and-style | references/color-and-style.md |
| 60-30-10 rule | color-and-style | references/color-and-style.md |
| Neutral colors | color-and-style | references/color-and-style.md |
| Identify and break cheap AI patterns | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Human plan, AI execution | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Connect Remotion with Claude | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Measure exact duration with in and out points | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Map each script line to a visual scene | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Combine inspiration elements | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Build a palette with color squares in Photoshop | color-and-style | references/color-and-style.md |
| Generate reference frames with constraints | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Generate asset variants for transformation | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Generate a consistent frame set | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Script analysis before scene generation | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Prompt with locked constraints | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Iterate, upscale, and cancel failing shots | ai-assisted-workflow | references/ai-assisted-workflow.md |
| Foreground and background parallax depth | camera-parallax-and-depth | references/camera-parallax-and-depth.md |
| Posterize Time finishing | effects-and-texture | references/effects-and-texture.md |
| Animated texture overlay | effects-and-texture | references/effects-and-texture.md |
| Freelance outreach by recreating a weak part | learning-and-career | references/learning-and-career.md |
| Fundamentals and theory before tools | learning-and-career | references/learning-and-career.md |
| Choose the 2D Adobe workflow | learning-and-career | references/learning-and-career.md |
| Choose 3D software in order: Blender, Cinema 4D, Houdini | learning-and-career | references/learning-and-career.md |
| Match hardware to the route | learning-and-career | references/learning-and-career.md |
| Learn the basics and interface first | learning-and-career | references/learning-and-career.md |
| Keyframes | animation-fundamentals | references/animation-fundamentals.md |
| Easing | animation-fundamentals | references/animation-fundamentals.md |
| Masks to hide and show | animation-fundamentals | references/animation-fundamentals.md |
| Learn built-in effects before building from scratch | animation-fundamentals | references/animation-fundamentals.md |
| Typography and letter spacing | typography-and-text-animation | references/typography-and-text-animation.md |
| 12 principles of animation | animation-fundamentals | references/animation-fundamentals.md |
| Learn from YouTube by following along | learning-and-career | references/learning-and-career.md |
| Search Google, forums, and Reddit for problems | learning-and-career | references/learning-and-career.md |
| Use a structured course to speed up learning | learning-and-career | references/learning-and-career.md |
| Use the software help manual | learning-and-career | references/learning-and-career.md |
| Learn why, not only how | learning-and-career | references/learning-and-career.md |
| Get outside and observe movement | learning-and-career | references/learning-and-career.md |
| Start with a tiny personal project | learning-and-career | references/learning-and-career.md |
| Experiment and problem-solve loop | learning-and-career | references/learning-and-career.md |
| Get feedback and iterate | learning-and-career | references/learning-and-career.md |
| Build a showreel and portfolio without tutorials | learning-and-career | references/learning-and-career.md |
| Visibility stack and inverted pyramid of virality | brief-and-strategy | references/brief-and-strategy.md |
| Pre-compose to clean and isolate | animation-fundamentals | references/animation-fundamentals.md |
| Range selector text animation | typography-and-text-animation | references/typography-and-text-animation.md |
| Rotoscope cutout with text behind subject | typography-and-text-animation | references/typography-and-text-animation.md |
| Duplicate text as stroke-only outline | typography-and-text-animation | references/typography-and-text-animation.md |
| Deep Glow for subtle professional glow | effects-and-texture | references/effects-and-texture.md |
| Animated blur and Y position on a 3D layer | camera-parallax-and-depth | references/camera-parallax-and-depth.md |
| Stacking effects | effects-and-texture | references/effects-and-texture.md |
| Visual progress indicator | typography-and-text-animation | references/typography-and-text-animation.md |
| Null layer as control for camera and many layers | camera-parallax-and-depth | references/camera-parallax-and-depth.md |
| Blend mode Add | effects-and-texture | references/effects-and-texture.md |
| Flash the key figure to direct attention | typography-and-text-animation | references/typography-and-text-animation.md |
| Match cuts in motion | animation-fundamentals | references/animation-fundamentals.md |
| Gradient ramp fake translucency | effects-and-texture | references/effects-and-texture.md |
| UI metaphor for context | animation-fundamentals | references/animation-fundamentals.md |
| Proximity animation with expressions | animation-fundamentals | references/animation-fundamentals.md |
| Low-opacity shape over moving background | camera-parallax-and-depth | references/camera-parallax-and-depth.md |
| Animated text color reaction | typography-and-text-animation | references/typography-and-text-animation.md |
| Sound design by stacking layers | sound-design | references/sound-design.md |
| Listen in isolation to learn sound design | sound-design | references/sound-design.md |
| Anticipation sounds: ticking and heartbeat | sound-design | references/sound-design.md |
| First 30 seconds alignment | brief-and-strategy | references/brief-and-strategy.md |
| Audience filter opening | brief-and-strategy | references/brief-and-strategy.md |
| Expertise bridge | brief-and-strategy | references/brief-and-strategy.md |
| Kill excuses with shared starting point | brief-and-strategy | references/brief-and-strategy.md |
| Credibility stack with "but today" | brief-and-strategy | references/brief-and-strategy.md |
| Curiosity hook and story mirror | brief-and-strategy | references/brief-and-strategy.md |
| Objective certainty with numbered steps | brief-and-strategy | references/brief-and-strategy.md |
| Right room framework | brief-and-strategy | references/brief-and-strategy.md |
| Title promise, payoff gap, and overdelivery | brief-and-strategy | references/brief-and-strategy.md |
| Emotional delta | brief-and-strategy | references/brief-and-strategy.md |
| Comment sentiment analysis | brief-and-strategy | references/brief-and-strategy.md |
| Google Trends search volume window | brief-and-strategy | references/brief-and-strategy.md |
| GEO: ranking inside LLMs | brief-and-strategy | references/brief-and-strategy.md |
| Client raw material is not a brief | brief-and-strategy | references/brief-and-strategy.md |
| PAGE framework overview | brief-and-strategy | references/brief-and-strategy.md |
| PAGE: Problem | brief-and-strategy | references/brief-and-strategy.md |
| PAGE: Audience | brief-and-strategy | references/brief-and-strategy.md |
| PAGE: Goal | brief-and-strategy | references/brief-and-strategy.md |
| PAGE: Emotion | brief-and-strategy | references/brief-and-strategy.md |
| Brand, story structure, and what not to do | brief-and-strategy | references/brief-and-strategy.md |
| Trap: trending effects | brief-and-strategy | references/brief-and-strategy.md |
| Trap: music-first pacing too fast | brief-and-strategy | references/brief-and-strategy.md |
| Trap: client reference as blueprint | brief-and-strategy | references/brief-and-strategy.md |
| Trap: opening software before locking direction | brief-and-strategy | references/brief-and-strategy.md |
| Mental storyboard | brief-and-strategy | references/brief-and-strategy.md |
| Never promise work you have not done | brief-and-strategy | references/brief-and-strategy.md |
| Figma mood board and style guide | brief-and-strategy | references/brief-and-strategy.md |
