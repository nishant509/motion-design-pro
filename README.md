# motion-design-pro

A motion design and motion graphics skill for AI tools, built for Remotion + React.

## What is this skill?

This skill teaches an AI tool how to make professional motion graphics.
It covers animated titles, kinetic typography, logo reveals, lower thirds,
easing, color palettes, composition, camera depth, texture finishing,
sound design, and PAGE briefs for client or content videos.

The skill was learned from 5 tutorial transcripts.
It holds 120 distinct techniques.
Every technique carries a label.
`[T: filename]` means the technique came from that transcript.
`[G]` means general knowledge or a code translation.
No numbers are invented.
If a transcript gives no value, the skill says "no value given".
If transcripts disagree, both versions are kept in `references/conflicts.md`.

## What is inside

```text
motion-design-pro/
├── README.md
├── CHANGELOG.md
├── skill/
│   ├── SKILL.md                  Start here. Workflow, category map, golden rules.
│   ├── references/               13 reference files, 120 techniques.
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
│   ├── templates/                11 runnable Remotion starters.
│   ├── examples/                 5 worked examples.
│   └── scripts/
│       └── validate-skill.py     Checks the skill structure.
├── docs/
│   ├── PLAN.md
│   ├── PROGRESS.md
│   └── HOW-IT-WAS-BUILT.md
├── transcripts/
│   └── notes/                    Technique notes taken from each transcript.
├── demo/                         A 5-second phone ad made with this skill.
├── LICENSE
└── .gitignore
```

The raw transcripts are not in this public repo.
`transcripts/raw/` is listed in `.gitignore`.
Raw transcripts may be copyrighted, so they stay local only.
The notes in `transcripts/notes/` show where every technique came from.

## How to install and use

1. Clone this repo.
2. Copy the contents of the `skill/` folder into your AI tool's skills folder.
3. For Claude Code, the result should look like this:
   `~/.claude/skills/motion-design-pro/SKILL.md`
   The `SKILL.md` file must sit at the root of that folder.
4. Start or open a Remotion + React project.
5. Ask your AI tool for a motion graphic.
   Use one of the example prompts below.
6. Check the skill structure at any time.
   Run this command from the repo root folder:
   `python3 skill/scripts/validate-skill.py`

### How to use a template directly

1. Pick a file in `skill/templates/`.
2. Copy the `.tsx` file into your Remotion project's `src/` folder.
3. Import the component and its exported `composition` config.
4. Register a Remotion `Composition` with that config.
   Use its `id`, `durationInFrames`, `fps`, `width`, and `height`.
5. Edit the `CONFIG` object at the top of the file.
   Change text, colors, sizes, and timing there.
6. Make sure your entry file calls `registerRoot` with your root component.
7. Render a still first, for example:
   `npx remotion still src/index.ts <CompositionId> out/still.png --frame=60`
   Check the frame before you render the full video.

## Example prompts

1. "Make a 5-second animated logo reveal for a coffee brand. Use negative space and a clear hierarchy."
2. "Animate a lower third with a name and title. The name must be read first."
3. "Make kinetic typography for this sentence: Design first, then motion brings it to life."
4. "Write a PAGE brief for a client launch video. Ask me the Problem, Audience, Goal, and Emotion questions first."
5. "Make a title card from a complementary color palette. Use the 60-30-10 color jobs and run the grayscale check."
6. "Show me easing and keyframes. Compare linear motion with eased motion side by side."
7. "Make a parallax depth scene. Near layers move faster. Far layers move slower."
8. "Give this title a posterize texture finish. Make the motion choppy at 12 fps and add an animated texture."
9. "Plan the sound design for this reveal. Stack the layers and mark the cue times."
10. "I am new to motion design. Give me a learning path from the skill, in order."

## Supported stack and requirements

- Target stack: Remotion + React.
- Templates and examples were test-rendered as stills with Remotion 4 and React 18.
  All 11 templates and all 5 example outputs rendered correctly.
- No external assets are needed.
  Templates use no image files, no font files, and no audio files.
  They use a system font stack.
- The validator needs Python 3.
  It uses only the Python standard library.

## Credits

This skill was learned from 5 tutorials on these topics:

1. Design principles and composition.
2. Color theory.
3. Claude and Remotion premium motion graphics.
4. A complete guide to learning motion design.
5. A viral project breakdown and the PAGE framework.

This is a public learning repo. Creator names and links are not listed.

## Contributing

1. Keep the labels.
   Every technique, number, and rule needs `[T: filename]` or `[G]`.
2. Do not invent numbers.
   Copy transcript values exactly, or write "no value given".
3. Do not resolve conflicts silently.
   Record both sides in `skill/references/conflicts.md`.
4. Run the validator before you commit:
   `python3 skill/scripts/validate-skill.py`
5. Templates must render.
   Test-render a still from every template you change.
6. Keep sentences short and simple.
   Write steps as numbered lists, one action per step.

## License

MIT. See LICENSE.
