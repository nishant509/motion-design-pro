/**
 * Scene Map Workflow
 *
 * What it makes: one animated scene per script line, played in order
 * with Sequence, under locked constraints. The workflow analyzes the
 * full script first, then generates the video scene by scene, one
 * script line at a time
 * [T: 03-claude-remotion-premium-motion-graphics.txt]. Every scene
 * prompt locks palette, reference style, frame rate, motion blur,
 * and aspect ratio [T: 03-claude-remotion-premium-motion-graphics.txt].
 *
 * Values to change: everything in CONFIG below (scene lines with
 * visual notes and lengths, palette, fps, aspect ratio, total
 * duration). Keep CONFIG.durationInFrames equal to the sum of the
 * scene lengths [G].
 *
 * Reference: ../references/ai-assisted-workflow.md
 * Transcript values: 24 fps with motion blur, exact aspect ratio
 * with 16:9 example frames, locked palette and reference style
 * [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Translated values: scene text, visual notes, hex colors, scene
 * lengths, layout sizes [G]. Composition size 1920x1080 [G], which
 * matches the 16:9 example [T: 03-claude-remotion-premium-motion-graphics.txt].
 */
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from 'remotion';

type SceneLine = {
  line: string;
  visual: string;
  durationInFrames: number; // [G] scene length; exact duration per scene [T: 03-claude-remotion-premium-motion-graphics.txt]
};

const CONFIG = {
  sceneLines: [
    {
      line: 'Scene one: find the weak spot.',
      visual: 'Search frame over a simple grid',
      durationInFrames: 60, // [G]
    },
    {
      line: 'Scene two: rebuild it with locked style.',
      visual: 'Shape assembles inside a frame',
      durationInFrames: 60, // [G]
    },
    {
      line: 'Scene three: send the proof.',
      visual: 'Card slides out of frame',
      durationInFrames: 60, // [G]
    },
    {
      line: 'Scene four: cross the finish line.',
      visual: 'Flag and progress bar complete',
      durationInFrames: 60, // [G]
    },
  ] as SceneLine[],
  palette: {
    background: '#10141F', // [G] example hex, locked palette [T: 03-claude-remotion-premium-motion-graphics.txt]
    surface: '#1B2233', // [G] example hex
    text: '#F5F2EA', // [G] example hex
    action: '#FF7A1A', // [G] example hex
    supporting: '#2E7FA8', // [G] example hex
  },
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
  aspectRatio: '16:9', // example frames [T: 03-claude-remotion-premium-motion-graphics.txt]
  durationInFrames: 240, // [G] sum of scene lengths above
};

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"; // [G]

const Scene: React.FC<{
  scene: SceneLine;
  index: number;
  total: number;
}> = ({scene, index, total}) => {
  const frame = useCurrentFrame();

  const textY = interpolate(frame, [0, 18], [50, 0], {
    easing: Easing.out(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shapeX = interpolate(frame, [0, scene.durationInFrames], [240, 1500], {
    easing: Easing.inOut(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const progress = interpolate(frame, [0, scene.durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.palette.background,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 150,
          color: CONFIG.palette.action,
          fontSize: 36, // [G]
          fontWeight: 800, // [G]
          letterSpacing: 3, // [G]
          opacity: textOpacity,
        }}
      >
        SCENE {index + 1} / {total}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 300,
          width: 1400,
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
        }}
      >
        <div
          style={{
            color: CONFIG.palette.text,
            fontSize: 92, // [G]
            fontWeight: 800, // [G]
            lineHeight: 1.08, // [G]
          }}
        >
          {scene.line}
        </div>
        <div
          style={{
            marginTop: 30,
            color: CONFIG.palette.text,
            fontSize: 40, // [G]
            fontWeight: 500, // [G]
            opacity: 0.8, // [G]
          }}
        >
          Visual: {scene.visual}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: shapeX,
          top: 720,
          width: 150, // [G]
          height: 150, // [G]
          borderRadius: 26, // [G]
          backgroundColor: index % 2 === 0 ? CONFIG.palette.action : CONFIG.palette.supporting,
        }}
      />
      {/* Scene progress bar [G] */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          bottom: 90,
          width: 1600,
          height: 12, // [G]
          borderRadius: 6,
          backgroundColor: CONFIG.palette.surface,
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            borderRadius: 6,
            backgroundColor: CONFIG.palette.action,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const SceneMapWorkflow: React.FC = () => {
  let startFrame = 0;
  const starts = CONFIG.sceneLines.map((scene) => {
    const start = startFrame;
    startFrame += scene.durationInFrames;
    return start;
  });

  return (
    <AbsoluteFill style={{backgroundColor: CONFIG.palette.background}}>
      {CONFIG.sceneLines.map((scene, index) => (
        <Sequence
          key={scene.line}
          from={starts[index]}
          durationInFrames={scene.durationInFrames}
        >
          <Scene scene={scene} index={index} total={CONFIG.sceneLines.length} />
        </Sequence>
      ))}
      {/* Locked constraints stay visible on every scene [G] display of
          the locked-constraints rule
          [T: 03-claude-remotion-premium-motion-graphics.txt] */}
      <div
        style={{
          position: 'absolute',
          right: 70,
          top: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 14, // [G]
          fontFamily: FONT_STACK,
          color: CONFIG.palette.text,
          fontSize: 30, // [G]
          fontWeight: 700, // [G]
        }}
      >
        {Object.values(CONFIG.palette).map((color) => (
          <div
            key={color}
            style={{
              width: 34, // [G]
              height: 34, // [G]
              borderRadius: 9, // [G]
              backgroundColor: color,
              border: '2px solid rgba(255,255,255,0.35)', // [G]
            }}
          />
        ))}
        <span>
          {CONFIG.fps} fps · {CONFIG.aspectRatio}
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'SceneMapWorkflow',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default SceneMapWorkflow;
