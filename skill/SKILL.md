---
name: motion-design-pro
description: Use this skill when creating motion design or motion graphics in Remotion + React, including animated titles, kinetic typography, easing, logo reveals, lower thirds, transitions, keyframes, color palettes, composition, and PAGE briefs for client or content videos. It teaches design-first frame building, hierarchy, color harmony, animation fundamentals, camera and parallax depth, effects and texture finishing, sound design, and AI-assisted scene workflows from labelled tutorial techniques. Do not use it for live-action editing only, 3D character animation, or copying another creator's style.
---

# Motion Design Pro

## What this skill does

This skill helps an AI plan and build professional motion graphics in Remotion + React. It puts design before motion, so the frame works before anything moves [T: 01-design-principles-and-composition.txt]. It covers brief and story, composition, color, typography, animation, camera depth, effects, sound, and AI-assisted scene work. Every technique traces back to a labelled tutorial transcript, or is marked [G] as general knowledge. Where transcripts disagree, both sides are kept in [conflicts](references/conflicts.md); no winner is picked silently.

Typical outputs from this skill:

- A PAGE brief and scene plan for a client or content video [T: 05-viral-project-breakdown-page-framework.txt].
- A Remotion + React composition for a title, logo reveal, lower third, or kinetic typography piece [G].
- A color palette with clear color jobs and a contrast check [T: 02-color-theory.txt].
- A finishing pass plan: easing, texture, posterize, glow, and sound cues [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 05-viral-project-breakdown-page-framework.txt].
- A learning order and feedback plan for a beginner [T: 04-complete-guide-learning-motion-design.txt].

## Target stack

- Output stack: Remotion + React.
- Remotion version: no value given. React version: no value given.
- Some techniques were taught in After Effects, such as Posterize Time and Deep Glow [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 05-viral-project-breakdown-page-framework.txt].
- In the reference files, those steps are translated to Remotion + React. Every translated step is labelled [G].
- Values taken from a transcript keep their [T: filename] label. Chosen values with no transcript source are labelled [G].

Code conventions for this stack:

- Put adjustable values at the top of each template file, in one block [G].
- Use clear variable names for text, colors, duration, and frame rate [G].
- Drive animation from the current frame, so every frame renders the same way every time [G].
- Keep one scene per script line when the piece has a script [T: 03-claude-remotion-premium-motion-graphics.txt].
- Decide the palette, exact duration, and frame rate before generating scenes [T: 03-claude-remotion-premium-motion-graphics.txt].

## How to use this skill

1. Understand the request. If information is missing, ask these exact questions: What is the duration? What is the aspect ratio? What is the frame rate? What style or mood should it have? What are the brand colors? Which fonts should be used? Is there music or voiceover, yes or no?
   - Also ask the PAGE questions before opening any tool: What is the Problem? Who is the Audience? What is the Goal? What Emotion should the viewer feel at the end? [T: 05-viral-project-breakdown-page-framework.txt]
2. Pick the matching category from the category map below.
3. Open only the reference file or files for that category. Do not load every reference.
4. Start from a template in `templates/` if one fits. Change the adjustable values at the top of the template first.
5. Apply the Golden Rules below.
6. Run the Quality Checklist below. Fix every failed item before delivering.
7. Deliver the result. Explain the choices made. Label every value used with [T: filename] or [G].

### PAGE questions in detail

- Problem: What exact problem is this video trying to fix? Sometimes the honest answer is that a video is not the fix [T: 05-viral-project-breakdown-page-framework.txt].
- Audience: Who will watch, and where will they watch? A scrolling social viewer and an executive on LinkedIn need different approaches [T: 05-viral-project-breakdown-page-framework.txt].
- Audience: The audience decides tone, pace, complexity, and language [T: 05-viral-project-breakdown-page-framework.txt].
- Goal: After watching, what should the viewer do? Name one goal: awareness, conversion, education, or retention [T: 05-viral-project-breakdown-page-framework.txt].
- Emotion: How should the viewer feel at the end, not only what should they think? [T: 05-viral-project-breakdown-page-framework.txt]
- Also name what the brand deserves, the story structure, and what not to do [T: 05-viral-project-breakdown-page-framework.txt].
- Lock emotion, story, frames, direction, and copy before opening the tool [T: 05-viral-project-breakdown-page-framework.txt].

### Choosing between categories

- If the request is vague, start with brief-and-strategy. A website link and references are raw material, not a brief [T: 05-viral-project-breakdown-page-framework.txt].
- If the frame itself is weak, fix design-principles-and-composition before adding animation [T: 01-design-principles-and-composition.txt].
- If text cannot be read, check color-and-style contrast before changing fonts or sizes [T: 02-color-theory.txt].
- If motion feels robotic or flat, check animation-fundamentals and effects-and-texture [T: 03-claude-remotion-premium-motion-graphics.txt] [T: 04-complete-guide-learning-motion-design.txt].
- If the piece feels stale with the sound off, check sound-design [T: 05-viral-project-breakdown-page-framework.txt].
- If several categories apply, work in this order: brief, frame, color and type, animation, camera, effects, sound [G].
- If two references disagree, open [conflicts](references/conflicts.md). Show both sides. Do not hide the disagreement.
- If a needed value is missing, write "no value given" for the transcript side. Label any chosen working value [G].

### When to ask and when to proceed

- Ask when duration, aspect ratio, frame rate, brand colors, or fonts are missing and the choice changes the result [G].
- Ask when the PAGE answers are missing for client work [T: 05-viral-project-breakdown-page-framework.txt].
- Proceed when the user gave a clear request and only small working values are missing. Label those values [G].
- Proceed with a template default only when the default is visible at the top of the template file [G].
- Never invent a transcript value. Missing transcript values stay "no value given".
- Never promise a result or technique that has not been done before [T: 05-viral-project-breakdown-page-framework.txt].

## Category map

| User wants... | Open this file | Template to use |
|---|---|---|
| A client brief, story plan, hook, or payoff | [brief-and-strategy](references/brief-and-strategy.md) | [page-brief.tsx](templates/page-brief.tsx) |
| A strong frame, layout, hierarchy, or composition | [design-principles-and-composition](references/design-principles-and-composition.md) | [rule-of-thirds-title.tsx](templates/rule-of-thirds-title.tsx), [logo-reveal.tsx](templates/logo-reveal.tsx) |
| A color palette, harmony, or readable title colors | [color-and-style](references/color-and-style.md) | [color-harmony-title-card.tsx](templates/color-harmony-title-card.tsx) |
| Animated text, kinetic typography, or a lower third | [typography-and-text-animation](references/typography-and-text-animation.md) | [kinetic-typography.tsx](templates/kinetic-typography.tsx), [lower-third.tsx](templates/lower-third.tsx) |
| Keyframes, easing, masks, match cuts, or proximity motion | [animation-fundamentals](references/animation-fundamentals.md) | [easing-keyframes-demo.tsx](templates/easing-keyframes-demo.tsx) |
| Camera movement, parallax, or depth | [camera-parallax-and-depth](references/camera-parallax-and-depth.md) | [parallax-depth-scene.tsx](templates/parallax-depth-scene.tsx) |
| Glow, blend modes, posterize, or texture finishing | [effects-and-texture](references/effects-and-texture.md) | [posterize-texture-finish.tsx](templates/posterize-texture-finish.tsx) |
| Sound layers, cues, or anticipation | [sound-design](references/sound-design.md) | [sound-cue-markers.tsx](templates/sound-cue-markers.tsx) |
| An AI-assisted, scene-by-scene Remotion workflow | [ai-assisted-workflow](references/ai-assisted-workflow.md) | [scene-map-workflow.tsx](templates/scene-map-workflow.tsx) |
| A learning order, feedback loop, or portfolio plan | [learning-and-career](references/learning-and-career.md) | none — this category teaches learning order and makes no motion graphic |
| The core principles in short form | [principles](references/principles.md) | none — read it with the category file above |
| The meaning of a special word | [vocabulary](references/vocabulary.md) | none — glossary only |
| A point where tutorials disagree | [conflicts](references/conflicts.md) | none — both sides are listed, no silent winner |

Category notes:

- Brightness contrast lives in color-and-style. Design-principles-and-composition cross-references it [T: 01-design-principles-and-composition.txt] [T: 02-color-theory.txt].
- Purpose-first palette lives in color-and-style. Ai-assisted-workflow cross-references it [T: 02-color-theory.txt] [T: 03-claude-remotion-premium-motion-graphics.txt].
- Music-first pacing is a brief-and-strategy trap. Sound-design cross-references it [T: 05-viral-project-breakdown-page-framework.txt].
- Null layer control lives in camera-parallax-and-depth. Animation-fundamentals cross-references it [T: 05-viral-project-breakdown-page-framework.txt].
- Logo reveals and lower thirds are built from hierarchy, negative space, and frame within a frame [T: 01-design-principles-and-composition.txt]. Their layout values are [G].

## Golden Rules

1. Design comes first. Motion comes second [T: 01-design-principles-and-composition.txt].
2. Build a strong frame before animating. Smooth animation on a weak frame only makes a weak design move smoothly [T: 01-design-principles-and-composition.txt].
3. Answer PAGE — Problem, Audience, Goal, Emotion — before opening the tool [T: 05-viral-project-breakdown-page-framework.txt].
4. Decide the story and the ending emotion before starting motion [T: 05-viral-project-breakdown-page-framework.txt].
5. Use hierarchy to control the order the eye sees things. If everything is important, nothing looks important [T: 01-design-principles-and-composition.txt].
6. Check brightness contrast, not only color difference. Use the grayscale check for text on a background [T: 02-color-theory.txt].
7. Treat negative space as a decision, not as leftover space [T: 01-design-principles-and-composition.txt].
8. Give each color a clear job. Use roughly 60% dominant, 30% supporting, and 10% action color [T: 02-color-theory.txt].
9. Keep one grid and consistent margins across shots, so separate frames feel like one visual system [T: 01-design-principles-and-composition.txt].
10. Ease movement. Linear keyframe motion looks plain, and always 60 FPS ultra-smooth motion can feel robotic [T: 04-complete-guide-learning-motion-design.txt] [T: 03-claude-remotion-premium-motion-graphics.txt].
11. The title is a promise and the video is the delivery. Close the payoff gap, and overdeliver [T: 05-viral-project-breakdown-page-framework.txt].
12. Stack sound design in layers. Sound creates anticipation, for example ticking or a heartbeat [T: 05-viral-project-breakdown-page-framework.txt].
13. Finish the picture with texture when the style needs it. Posterize Time at a frame rate between 12 and 18 is one taught finish [T: 03-claude-remotion-premium-motion-graphics.txt].
14. Keep the plan human and let AI handle execution. Do not copy another creator's style with minor changes [T: 03-claude-remotion-premium-motion-graphics.txt].

## Quality checklist

- [ ] PAGE is answered: Problem, Audience, Goal, Emotion [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] The frame works as a still image before motion is added [T: 01-design-principles-and-composition.txt].
- [ ] Hierarchy is clear. The most important element is seen first [T: 01-design-principles-and-composition.txt].
- [ ] Text passes the grayscale contrast check against its background [T: 02-color-theory.txt].
- [ ] Negative space is used on purpose around the main element [T: 01-design-principles-and-composition.txt].
- [ ] Colors have clear jobs, roughly 60-30-10 [T: 02-color-theory.txt].
- [ ] Easing is applied. Nothing moves linearly unless that is intended [T: 04-complete-guide-learning-motion-design.txt].
- [ ] Text stays readable long enough to be read [G].
- [ ] Nothing overlaps in a wrong or confusing way [G].
- [ ] Grid and margins stay consistent across shots [T: 01-design-principles-and-composition.txt].
- [ ] Sound cues support the action and build anticipation where needed [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Texture or posterize finishing helps the style and does not distract [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] If the piece loops, the loop point is clean [G].
- [ ] Export frame rate and aspect ratio match the request [G].
- [ ] No copied style. References inform the work; they are not traced [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] The piece speaks to one specific audience, the right room [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] The title promise is delivered. The payoff gap is closed [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Typography and letter spacing are checked, not ignored [T: 04-complete-guide-learning-motion-design.txt].
- [ ] Exact duration is measured with in and out points before generation [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Locked constraints are followed: palette, frame rate, aspect ratio, reference style [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Each script line maps to a clear visual scene [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Foreground and background layers create depth where the scene needs it [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Failing shots are iterated, fixed, or cancelled. They are not kept by default [T: 03-claude-remotion-premium-motion-graphics.txt].
- [ ] Every value used is labelled [T: filename] or [G].

## Common mistakes

- Adding smooth animation to a weak frame [T: 01-design-principles-and-composition.txt].
- Making everything important, so nothing looks important [T: 01-design-principles-and-composition.txt].
- Putting an element or icon in every empty space [T: 01-design-principles-and-composition.txt].
- Placing subject and text randomly, with no composition reason [T: 01-design-principles-and-composition.txt].
- Believing every color has one fixed mood, ignoring context [T: 02-color-theory.txt].
- Using both complementary colors at full saturation [T: 02-color-theory.txt].
- Copying another creator's style and calling it inspiration [T: 03-claude-remotion-premium-motion-graphics.txt].
- Learning only how a technique is done, never why [T: 04-complete-guide-learning-motion-design.txt].
- Opening the software and starting motion before the brief, story, and direction are locked [T: 05-viral-project-breakdown-page-framework.txt].
- Adding a trending effect that does not solve the problem [T: 05-viral-project-breakdown-page-framework.txt].
- Setting pacing from the music track until the viewer cannot follow the product [T: 05-viral-project-breakdown-page-framework.txt].
- Treating the client's reference as a blueprint to copy [T: 05-viral-project-breakdown-page-framework.txt].
- Asking AI for the whole video in one prompt, as a shortcut [T: 03-claude-remotion-premium-motion-graphics.txt].
- Letting AI defaults choose the color, frame rate, and flat textureless finish [T: 03-claude-remotion-premium-motion-graphics.txt].
- Generating scenes without knowing the exact duration first [T: 03-claude-remotion-premium-motion-graphics.txt].
- Keeping a shot that looks wrong only because it was already generated [T: 03-claude-remotion-premium-motion-graphics.txt].
- Leaving motion linear, with no easing [T: 04-complete-guide-learning-motion-design.txt].
- Ignoring typography and letter spacing [T: 04-complete-guide-learning-motion-design.txt].
- Skipping theory and principles, then only watching more tutorials [T: 04-complete-guide-learning-motion-design.txt].
- Putting popular tutorial work in a showreel or portfolio [T: 04-complete-guide-learning-motion-design.txt].
- Speaking to everyone instead of one specific audience [T: 05-viral-project-breakdown-page-framework.txt].
- Making a flashy awareness piece when the goal is simple education [T: 05-viral-project-breakdown-page-framework.txt].
- Shipping the edit with no sound design, or judging sound only from the full mix [T: 05-viral-project-breakdown-page-framework.txt].
- Promising a client work that has never been done before [T: 05-viral-project-breakdown-page-framework.txt].

## Working defaults and recipes [G]

Use these only when the user says "just make it" or a value is missing.
Every value in this section is [G], except frame rate.
Frame rate 24 fps is a taught example [T: 03-claude-remotion-premium-motion-graphics.txt].
Label every default you use as [G] in your reply.

Defaults [G]:

- Size: 1920x1080 for landscape, 1080x1920 for vertical, 1080x1080 for square [G].
- Frame rate: 24 fps [T: 03-claude-remotion-premium-motion-graphics.txt].
- Logo reveal: 5 seconds [G]. Lower third: 4 seconds [G].
- Kinetic typography: about 1 second per word, plus a readable hold [G].
- Easing: `Easing.out(Easing.cubic)` for entrances [G].
- Safe margin: keep text at least 96px from every edge [G].
- Over video footage, put lower-third text on a dark panel [G].
  Check contrast against the brightest frame, not the average frame [G].

Beat maps [G]:

- Logo reveal: frame in frames 0-20, logo in 12-44, tagline in 44-70, hold to the end [G].
- Lower third: bar in 0-14, name in 8-28, title in 20-40, hold, out in the last 16 frames [G].
- Kinetic sentence: words stagger 6 frames apart, each fades over 10 frames, hold the full sentence, fade out in the last 12 frames [G].

Text fitting [G]:

- Stagger by word for short sentences. Stagger by line for long text [G].
- Break lines by meaning, not by equal length [G].
- Shrink font size until the longest line fits inside the safe margin [G].
- Emphasize one word with the action color. Do not emphasize every word [G].

Delivery [G]:

- Load brand fonts in the Remotion project before rendering [G].
  If no font is given, use a system font stack and say so [G].
- Render a still first. Check the frame. Then render the video [G].
- Example: `npx remotion still src/index.ts <Id> out/still.png --frame=60` [G].
- For overlays like lower thirds, ask if a transparent background is needed [G].
  The transcripts do not cover alpha export: no value given.
- Word-to-voiceover sync is not covered by the transcripts: no value given.
  Ask the user for word timings instead of guessing [G].

## Files in this skill

```text
skill/
├── SKILL.md — this file; start here
├── references/
│   ├── brief-and-strategy.md — PAGE, story, hooks, payoff, client traps
│   ├── design-principles-and-composition.md — frame building, hierarchy, grid
│   ├── color-and-style.md — color wheel, harmonies, 60-30-10, contrast
│   ├── typography-and-text-animation.md — readable text, animated text
│   ├── animation-fundamentals.md — keyframes, easing, masks, match cuts
│   ├── camera-parallax-and-depth.md — camera, null control, parallax depth
│   ├── effects-and-texture.md — glow, blend modes, posterize, texture
│   ├── sound-design.md — stacked sound layers and anticipation
│   ├── ai-assisted-workflow.md — human plan, AI execution, scene workflow
│   ├── learning-and-career.md — learning order, feedback, portfolio
│   ├── principles.md — core principles in short form
│   ├── vocabulary.md — glossary in simple English
│   └── conflicts.md — disagreements, both sides labelled
├── templates/
│   ├── page-brief.tsx — title card driven by a PAGE brief object
│   ├── rule-of-thirds-title.tsx — title on a thirds intersection
│   ├── logo-reveal.tsx — logo reveal in a frame within a frame
│   ├── color-harmony-title-card.tsx — title card with 60-30-10 color roles
│   ├── kinetic-typography.tsx — sentence animated word by word
│   ├── lower-third.tsx — name and title lower third
│   ├── easing-keyframes-demo.tsx — keyframed shape with easing
│   ├── parallax-depth-scene.tsx — layers moving at different speeds
│   ├── posterize-texture-finish.tsx — choppy finish with texture overlay
│   ├── sound-cue-markers.tsx — visual markers for sound layers
│   └── scene-map-workflow.tsx — one scene per script line, locked settings
├── examples/
│   ├── 01-logo-reveal-5s/ — worked example: 5-second logo reveal
│   ├── 02-lower-third-name-title/ — worked example: lower third
│   ├── 03-kinetic-typography-sentence/ — worked example: kinetic type
│   ├── 04-color-palette-title-card/ — worked example: palette title card
│   └── 05-page-brief-client-video/ — worked example: PAGE client brief
└── scripts/
    └── validate-skill.py — checks structure, labels, links, and line limits
```

How the folders fit together:

- `references/` holds the detailed techniques. Open only the files the category map points to.
- `templates/` holds runnable Remotion + React starters. Adjustable values sit at the top of each file [G].
- `examples/` holds worked requests. Each example folder has `request.md`, `approach.md`, and output code.
- `scripts/validate-skill.py` checks this skill's structure, labels, links, and line limits.
- Read `principles.md` for the short rules. Read the category file for the full steps.
- Read `vocabulary.md` when a word is unclear. Read `conflicts.md` when two tutorials disagree.
