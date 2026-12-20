# Brief and Strategy

## When to read this file
Read this before scripting or animating any client or content video. Read it when a client gives only links and references, when planning a hook, or when choosing an idea. Where teachers disagree, see [conflicts](conflicts.md); do not pick a silent winner.

## Quick summary
- Client files are raw material, not a brief [T: 05-viral-project-breakdown-page-framework.txt].
- Ask PAGE first: Problem, Audience, Goal, Emotion [T: 05-viral-project-breakdown-page-framework.txt].
- Editing is the least important virality layer [T: 05-viral-project-breakdown-page-framework.txt].
- The title is a promise; always overdeliver the payoff [T: 05-viral-project-breakdown-page-framework.txt].
- Lock story, frames, direction, and copy before opening software [T: 05-viral-project-breakdown-page-framework.txt].

## Techniques

### Visibility stack and inverted pyramid of virality
- Purpose: Judge why a video worked by all five layers, not the edit alone [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Check the editing. 2. Check the scripting. 3. Check the turn. 4. Check the payoff. 5. Check the right room.
- Exact values: 5 dimensions [T: 05-viral-project-breakdown-page-framework.txt]; counter-examples: a collaboration at 27,000 views, title score 81 and thumbnail 99 out of 100, and 98 and 82, still not performing [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const review = {editing: "", scripting: "", turn: "", payoff: "", rightRoom: ""};
```
- Do this:
  - Score every layer before crediting success.
  - Treat title and thumbnail as only half the truth [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Credit a great edit alone.
  - Credit a big collaboration or perfect packaging alone.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### First 30 seconds alignment
- Purpose: Make script, delivery, pacing, and editing work as one unit in the opening [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Write the opening script. 2. Match delivery to pacing. 3. Match editing to script and pacing. 4. Check the opening as one unit.
- Exact values: first 30 seconds is the most important segment [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const opening = {script: "", delivery: "", pacing: "", editing: ""};
```
- Do this:
  - Plan the opening before the rest.
  - Use script psychology to explain why it works [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Treat editing as the only layer.
  - Let delivery fight the pacing.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Audience filter opening
- Purpose: Name the audience early so the right viewer feels the video is for them [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Name the target audience trait in the opening line. 2. Let the right viewer self-select. 3. Keep speaking to that filtered room.
- Exact values: example trait "in your 20s" filters the room in 3 seconds [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const hook = {audienceTrait: "in your 20s", promise: ""};
```
- Do this:
  - Shrink the audience to raise relevance.
  - Filter without saying it out loud [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Speak to everyone.
  - Hide who the video is for.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Expertise bridge
- Purpose: Step back to where viewers stand so the path feels reachable [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. State the starting point from zero. 2. Put yourself back where the audience stands. 3. Show the path from there to your level.
- Exact values: example line "if I had to begin from zero today"; contrast is 3-4 years ahead versus starting out [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const bridge = {startPoint: "from zero today", path: []};
```
- Do this:
  - Remove the "too advanced" friction.
  - Make viewers feel they can also start from zero.
- Don't do this:
  - Sound too advanced for beginners.
  - Skip the starting point.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Kill excuses with shared starting point
- Purpose: Say your zero start out loud so audience excuses die [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. State your zero starting point. 2. Name the assumptions viewers may have. 3. Show that you started where they are.
- Exact values: no value given; example start is zero skills, no connections, no idea what editing was [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const start = {skills: "zero", connections: "none", knowledge: "none"};
```
- Do this:
  - Say it vocally in the script.
  - Name assumptions like rich parents or a MacBook from day zero [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Leave excuses alive in the viewer's mind.
  - Imply a head start you did not have.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Credibility stack with "but today"
- Purpose: Shift from the audience's place to yours today, with proof [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Use a shift phrase such as "but today". 2. Stack proof of demand for your skill. 3. Stack proof that people care about your work.
- Exact values: example claims are 8 figure job offers and billion-dollar companies; these are speaker claims, not verified values [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const proof = {shift: "but today", demand: "", care: ""};
```
- Do this:
  - Prove demand and care.
  - Place proof after the shared starting point.
- Don't do this:
  - Claim skill without proof.
  - Present speaker claims as verified facts.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Curiosity hook and story mirror
- Purpose: Build curiosity, then put the viewer inside the story now [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Add a curiosity line before the reveal. 2. Plug a story into the opening. 3. Tell it in present tense. 4. Put the viewer inside the story.
- Exact values: no value given; example curiosity line is "and the craziest part" [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const story = {curiosityLine: "", tense: "present", viewerInside: true};
```
- Do this:
  - Ask what comes next, then delay the answer.
  - Mirror the viewer in present tense.
- Don't do this:
  - Tell the story only in the past.
  - Reveal everything at once.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Objective certainty with numbered steps
- Purpose: Replace vague workflows with a definite, countable path [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Break the method into numbered steps. 2. Name the steps in order. 3. Promise a definite outcome path.
- Exact values: seven-step roadmap, steps A-G, in the example [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const roadmap = {steps: ["A", "B", "C"], outcome: ""};
```
- Do this:
  - Give certainty, not only information.
  - Keep steps objective and ordered.
- Don't do this:
  - Promise a vague workflow.
  - Add subjective, uncountable stages.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Right room framework
- Purpose: Judge an idea for its specific room, not in general [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask if it is the right idea. 2. Ask if it is the right audience. 3. Ask if it is the right time. 4. Reject ideas outside your audience bucket.
- Exact values: 3 checks: idea, audience, time [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const room = {rightIdea: false, rightAudience: false, rightTime: false};
```
- Do this:
  - Fit the idea to your audience bucket.
  - Remember nothing matters more than the idea, judged for its room [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Copy another channel's format and expect virality.
  - Call an idea good or bad without its room.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Title promise, payoff gap, and overdelivery
- Purpose: Keep the title's promise and deliver more than expected [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Make a clear title promise. 2. Deliver the promised point early. 3. Add extra value beyond expectation. 4. Close the payoff gap.
- Exact values: bad example promises teaching in 5 minutes, still not at the point after 20 minutes; overdelivery example is expected X, received 5X or 10X [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const payoff = {promise: "", deliveredAt: "", extraValue: ""};
```
- Do this:
  - Treat the click as an invisible handshake of time and energy [T: 05-viral-project-breakdown-page-framework.txt].
  - Overdeliver on every video.
- Don't do this:
  - Waste the viewer's time before the point.
  - Promise more than the video delivers.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Emotional delta
- Purpose: Meet viewers where they are and move them somewhere else [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Identify where users are emotionally now. 2. Decide the emotional place to take them. 3. Build the shift through the video. 4. End at the new emotional place.
- Exact values: no numeric delta given; example shift is depressed to inspired and happy [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const delta = {fromFeeling: "", toFeeling: ""};
```
- Do this:
  - Make the end shift as large as honest work allows.
  - Use the named Dunning Kruger narrative graph as a guide [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Try to manufacture emotion from nothing.
  - Ignore the viewer's starting feeling.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Comment sentiment analysis
- Purpose: Measure the emotional outcome a video actually generated [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Collect comments. 2. Classify sentiment and themes. 3. Count excitement, gratitude, and requests. 4. Use the outcome as the target for future work.
- Exact values: example results are 35% really excited, 187 comments "really fire", and one person ready to pay 75,000 with currency not stated [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const sentiment = {excited: "", gratitude: "", requests: ""};
```
- Do this:
  - Read outcome from real comments.
  - Aim to move viewers to action [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Judge success by views alone.
  - Treat example figures as your expected results.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Google Trends search volume window
- Purpose: Publish into a rising search window for your term [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Check Google Trends for your term. 2. Look for a rising search volume window. 3. Publish into that window.
- Exact values: example term is "video writing"; no search volume number given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const trend = {term: "", window: "rising", publishWhen: ""};
```
- Do this:
  - Check trends before choosing timing.
  - Use the window while the term ranks.
- Don't do this:
  - Invent search volume numbers.
  - Assume a past window is still open.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### GEO: ranking inside LLMs
- Purpose: Become a reference that LLMs cite for a clear query [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Create content that answers a clear query. 2. Check whether LLMs cite it as a reference. 3. Keep building reference-worthy content.
- Exact values: GEO means generative engine optimization; example query as transcribed is "I want to learn video rating and give me a road map" [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const geo = {targetQuery: "", citedByLLM: false};
```
- Do this:
  - Answer one clear query completely.
  - Check citations in tools like Claude and ChatGPT [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Assume ranking lasts; the example later stopped ranking [T: 05-viral-project-breakdown-page-framework.txt].
  - Chase LLM ranking instead of viewer value.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Client raw material is not a brief
- Purpose: Turn client files into a real brief by asking questions [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Collect the client's raw material. 2. Do not treat it as a brief. 3. Meet the founder or client. 4. Ask the four non-negotiable PAGE questions.
- Exact values: 4 non-negotiable things to ask; raw material example is a website link, a Figma file, and video references with "make something cool" [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const intake = {rawMaterial: [], brief: null};
```
- Do this:
  - Build the brief by asking, not by receiving files.
  - Treat that context as not enough [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Start from links and references alone.
  - Call raw material a brief.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### PAGE framework overview
- Purpose: Remember the four client questions before any project [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask the Problem question. 2. Ask the Audience question. 3. Ask the Goal question. 4. Ask the Emotion question. 5. Only then open the tool.
- Exact values: 4 letters: P, A, G, E for Problem, Audience, Goal, Emotion [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const page = {problem: "", audience: "", goal: "", emotion: ""};
```
- Do this:
  - Use the word PAGE to recall the questions.
  - Answer all four before animating.
- Don't do this:
  - Open software before the PAGE problem is solved.
  - Skip a letter because the client seems sure.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### PAGE: Problem
- Purpose: Find what the video must fix, even if the answer is no video [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask what problem the video must solve. 2. Separate flashy wants from the real problem. 3. Check whether a video is even the answer. 4. Say honestly if making it would waste money.
- Exact values: no value given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const problem = {fixWhat: "", videoIsAnswer: true};
```
- Do this:
  - Remember you get paid to solve a problem, not to do an edit [T: 05-viral-project-breakdown-page-framework.txt].
  - Accept a stupidly simple solution when it works [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Make something flashy that solves nothing.
  - Sell a video the client does not need.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### PAGE: Audience
- Purpose: Set tone, pace, complexity, and language for the real viewer [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask who will watch. 2. Ask where they will watch. 3. Set tone, pace, and complexity for that audience. 4. Set language difficulty for that audience.
- Exact values: example contrast is Gen Z short attention span versus someone 35-40 years old; contexts named are scrolling Instagram and a VC executive on LinkedIn [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const audience = {who: "", where: "", pace: "", language: ""};
```
- Do this:
  - Match difficulty to the room.
  - Treat scrolling and executive viewers differently.
- Don't do this:
  - Use terms like proximity animation for a huge viral audience [T: 05-viral-project-breakdown-page-framework.txt].
  - Use loose language for an investor audience.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### PAGE: Goal
- Purpose: Decide what the viewer must do after watching [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask what the viewer must do after watching. 2. Classify the goal. 3. Design for that goal only.
- Exact values: 4 goal types named: awareness, conversion, education, retention; Goal is called the most important in the transcript, and Emotion is also said to inform everything, so see [conflicts](conflicts.md) [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const goal = {type: "education", viewerAction: ""};
```
- Do this:
  - Teach step by step when the goal is education.
  - Change the design when the goal variable changes.
- Don't do this:
  - Make a flashy awareness video for an education goal.
  - Chase clicks when the goal is teaching.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### PAGE: Emotion
- Purpose: Choose how viewers should feel at the end [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask how the audience should feel at the end. 2. Choose one target feeling. 3. Let that answer inform pace, music, and motion weight.
- Exact values: example feelings are confident, relieved, excited, curious [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const emotion = {targetFeeling: "confident", pace: "", music: ""};
```
- Do this:
  - Ask about feeling, not only thinking.
  - Let one answer inform every motion choice.
- Don't do this:
  - Ask only what viewers should think.
  - Pick pace and music before the feeling.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Brand, story structure, and what not to do
- Purpose: Constrain the work before building the full frame [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask what the brand deserves. 2. Decide the story structure. 3. List what not to do. 4. Constrain the work inside those limits.
- Exact values: 3 specific questions are mentioned, but the transcript wording is partly garbled [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const direction = {brandDeserves: "", story: "", notToDo: []};
```
- Do this:
  - Put story structure before the full frame.
  - Treat constraining as harder than adding [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - List only do-this items.
  - Build frames before the story is decided.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Trap: trending effects
- Purpose: Refuse effects added only because they trend [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask whether the effect solves the problem. 2. Remove effects added only because they trend. 3. Keep the simple solution if it solves the problem.
- Exact values: 5 traps are announced in total, but only four are clearly named; the fifth is not invented here [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const effect = {name: "3D camera", solvesProblem: false};
```
- Do this:
  - Keep a boring shoot with a couple of text elements if it solves the problem [T: 05-viral-project-breakdown-page-framework.txt].
  - Judge every effect against the PAGE problem.
- Don't do this:
  - Force a flashy trending effect into the project.
  - Add effects to look advanced.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Trap: music-first pacing too fast
- Purpose: Stop the track from making the product incomprehensible [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Check pacing against product clarity. 2. Slow down if the viewer cannot understand the product. 3. Let the problem, not only the track, set flow.
- Exact values: the teacher reports making this mistake for 7 years [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const pacing = {trackFirst: false, productClear: true};
```
- Do this:
  - Test whether a viewer can name the product after watching.
  - Screenshot the traps list as a reminder [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Set the whole flow from beats alone.
  - Trade clarity for nice song selection.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Trap: client reference as blueprint
- Purpose: Separate the client's taste problem from the audience's problem [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Ask whether the video must solve the client's taste problem. 2. Ask whether it must solve the audience's problem. 3. Agree the answer with the owner before building.
- Exact values: no value given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const reference = {use: "inspiration", blueprint: false};
```
- Do this:
  - Have the taste-versus-audience conversation with the owner.
  - Use references as input, not as a copy plan. Copying rules differ across transcripts; see [conflicts](conflicts.md).
- Don't do this:
  - Copy the reference as a blueprint.
  - Solve taste when the audience has the problem.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Trap: opening software before locking direction
- Purpose: Lock everything on paper before animating anything [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Answer the PAGE questions. 2. Lock the story. 3. Lock the frames. 4. Lock inspiration and direction. 5. Lock the copy or script. 6. Open the tool and animate.
- Exact values: failure example is animating 30-40 seconds, about 24 hours of work in 12-hour days, then finding it does not fit [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const locked = {story: true, frames: true, direction: true, copy: true};
```
- Do this:
  - Practice until these phases can run mentally [T: 05-viral-project-breakdown-page-framework.txt].
  - Keep After Effects, Premiere Pro, and DaVinci closed until locking is done [T: 05-viral-project-breakdown-page-framework.txt].
- Don't do this:
  - Rush to proximity animation, glow, and stacking first.
  - Animate before the problem is solved.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Mental storyboard
- Purpose: Know what moves where before animating [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Visualize each frame mentally. 2. Decide what moves where. 3. Animate from that mental board.
- Exact values: no value given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const board = [{frame: "", movesWhere: ""}];
```
- Do this:
  - Build the visual storyboard in your head after locking direction.
  - Use it when time is limited.
- Don't do this:
  - Start moving elements with no frame plan.
  - Skip the locking phases to save time.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Never promise work you have not done
- Purpose: Protect the client relationship with conservative promises [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Check whether you have done this exact work before. 2. If not, do not promise it. 3. Be conservative in commitments.
- Exact values: examples are 25,000 offered for a simple 10-second hero-section animation with Lottie files, currency not stated, and a lost $10,000 project [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const promise = {doneBefore: false, commit: false};
```
- Do this:
  - Remember simple-looking work can be almost impossible to recreate [T: 05-viral-project-breakdown-page-framework.txt].
  - Decline or re-scope unproven work.
- Don't do this:
  - Think "I can somehow make this happen" without proof.
  - Promise first and learn under deadline.
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Figma mood board and style guide
- Purpose: Save time under short deadlines with a shared style guide [T: 05-viral-project-breakdown-page-framework.txt].
- Steps: 1. Collect inspiration screenshots in Figma. 2. Build a style guide from them. 3. State the PAGE problem. 4. Pick a frame or animation that solves that problem. 5. Show the team the approach from the board.
- Exact values: delivery example is 3 days, 4 days [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example [G]:
```tsx
const moodBoard = {screenshots: [], styleGuide: "", problem: ""};
```
- Do this:
  - Combine inspiration boards with PAGE.
  - Pick frames by problem fit, not by looks alone.
- Don't do this:
  - Start from scratch under a short deadline.
  - Copy a board item without solving the problem; see [conflicts](conflicts.md).
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

## Mini checklist for this category
- [ ] Raw material collected, brief built by asking [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] PAGE answered: Problem, Audience, Goal, Emotion [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Right idea, right audience, right time checked [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Title promise clear and payoff overdelivered [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Opening filters the audience and bridges expertise [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Emotional delta planned from start feeling to end feeling [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Four named traps checked; fifth trap not invented [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Story, frames, direction, and copy locked before software opens [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] No promise made for work not done before [T: 05-viral-project-breakdown-page-framework.txt]
- [ ] Every value in the deliverable labelled [T: 05-viral-project-breakdown-page-framework.txt] or [G]
