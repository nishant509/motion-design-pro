# Sound Design

## When to read this file

Read this file when a motion graphic needs sound: stacked effects, ambience, or anticipation before a reveal [T: 05-viral-project-breakdown-page-framework.txt]. Read it before locking the edit, not after [G].

## Quick summary

Sound design is half the game [T: 05-viral-project-breakdown-page-framework.txt].
Stack many sound layers under the edit [T: 05-viral-project-breakdown-page-framework.txt].
Without sound design, the same edit feels stale [T: 05-viral-project-breakdown-page-framework.txt].
Learn by listening to layers in isolation [T: 05-viral-project-breakdown-page-framework.txt].
Ticking and heartbeat sounds create anticipation [T: 05-viral-project-breakdown-page-framework.txt].

## Techniques

### Sound design by stacking layers

- Purpose: Stack a lot of sound layers under the edit so it stops feeling stale and starts feeling fun [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Place the voice or main audio first [G].
  2. Stack sound effect layers under the edit [T: 05-viral-project-breakdown-page-framework.txt].
  3. Play the edit without sound design [T: 05-viral-project-breakdown-page-framework.txt].
  4. Play the edit with sound design [T: 05-viral-project-breakdown-page-framework.txt].
  5. Keep adding layers until it stops feeling stale [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: "Half of the game" is the teacher's stated proportion for sound design [T: 05-viral-project-breakdown-page-framework.txt]. Layer count, volumes, and cue times: no value given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: Stacked audio layers in Remotion [G].
  ```tsx
  <Sequence from={0}> {/* [G] start frame */}
    <Audio src={staticFile("voice.wav")} /> {/* [G] file name */}
  </Sequence>
  <Sequence from={12}> {/* [G] cue frame */}
    <Audio src={staticFile("whoosh.wav")} volume={0.5} /> {/* [G] file and volume */}
  </Sequence>
  <Sequence from={30}> {/* [G] cue frame */}
    <Audio src={staticFile("impact.wav")} volume={0.8} /> {/* [G] file and volume */}
  </Sequence>
  ```
- Do this / Don't do this:
  - Do: Treat sound as a core layer on every edit, not an extra [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Compare the edit with and without sound design [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Ship an edit with no sound design [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Bury the voice under stacked effects [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Listen in isolation to learn sound design

- Purpose: Learn how sound design works by hearing the underneath layers of a project you like, one at a time [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Choose a project whose sound you like [T: 05-viral-project-breakdown-page-framework.txt].
  2. Turn off the voice layer [T: 05-viral-project-breakdown-page-framework.txt].
  3. Turn off the music layer [T: 05-viral-project-breakdown-page-framework.txt].
  4. Listen to ambience and effects in isolation [T: 05-viral-project-breakdown-page-framework.txt].
  5. Note whether the effects are tonal [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: no value given [T: 05-viral-project-breakdown-page-framework.txt].
- Code/setting example: Solo switches for layer checks in Remotion [G].
  ```tsx
  const SOLO = {voice: false, music: false, effects: true}; // [G] switch values
  return (
    <>
      {SOLO.voice && <Audio src={staticFile("voice.wav")} />} {/* [G] */}
      {SOLO.music && <Audio src={staticFile("music.wav")} />} {/* [G] */}
      {SOLO.effects && <Audio src={staticFile("effects.wav")} />} {/* [G] */}
    </>
  );
  ```
- Do this / Don't do this:
  - Do: Solo ambience and effects to reveal the stacked layers [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Write down what each isolated layer does [G].
  - Don't: Only listen to the full mix [T: 05-viral-project-breakdown-page-framework.txt].
  - Don't: Copy another project's sounds; learn the layering instead [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

### Anticipation sounds: ticking and heartbeat

- Purpose: Build anticipation before a reveal with ticking or heartbeat sounds that match the zoom or build-up [T: 05-viral-project-breakdown-page-framework.txt].
- Steps:
  1. Find the reveal or zoom moment [G].
  2. Add a ticking sound effect before it [T: 05-viral-project-breakdown-page-framework.txt].
  3. Or place a heartbeat under the scene [T: 05-viral-project-breakdown-page-framework.txt].
  4. Match the sound to the zoom or build-up [T: 05-viral-project-breakdown-page-framework.txt].
  5. Check that viewers feel something is happening [T: 05-viral-project-breakdown-page-framework.txt].
- Exact values: No volume or timing given [T: 05-viral-project-breakdown-page-framework.txt]. Cue frames and volumes in code: [G].
- Code/setting example: Anticipation cues before a reveal in Remotion [G].
  ```tsx
  <Sequence from={0} durationInFrames={45}> {/* [G] cue timing */}
    <Audio src={staticFile("ticking.wav")} volume={0.4} /> {/* [G] file and volume */}
  </Sequence>
  <Sequence from={0} durationInFrames={45}> {/* [G] cue timing */}
    <Audio src={staticFile("heartbeat.wav")} volume={0.3} /> {/* [G] file and volume */}
  </Sequence>
  <Sequence from={45}> {/* [G] reveal frame */}
    <RevealScene /> {/* [G] */}
  </Sequence>
  ```
- Do this / Don't do this:
  - Do: Use heartbeat as a cheat code for anticipation [T: 05-viral-project-breakdown-page-framework.txt].
  - Do: Land the reveal where the anticipation sound points [G].
  - Don't: Let ticking or heartbeat run past the reveal without a reason [G].
  - Don't: Present cue times or volumes as transcript values [G].
- Source: [T: 05-viral-project-breakdown-page-framework.txt]

## Mini checklist for this category

- [ ] Sound layers are stacked under the edit, not added as an afterthought [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] The edit was played with and without sound design [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Voice and music can be turned off to hear effects in isolation [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Anticipation uses ticking or heartbeat matched to the build-up [T: 05-viral-project-breakdown-page-framework.txt].
- [ ] Cue times and volumes not in a transcript are labelled [G].
- [ ] The voice stays clear above every stacked layer [G].
