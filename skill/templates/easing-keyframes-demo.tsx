/**
 * Easing Keyframes Demo
 *
 * What it makes: two shapes moving between the same start and end
 * keyframes. The top shape moves linearly. The bottom shape uses
 * easing, so it goes slow to fast or fast to slow instead of
 * linearly straight across [T: 04-complete-guide-learning-motion-design.txt].
 * Keyframes mark key moments in time, such as a pen moving across
 * the screen [T: 04-complete-guide-learning-motion-design.txt].
 *
 * Values to change: everything in CONFIG below (shape color, travel
 * distance, easing name, duration, fps). Try easingName values
 * 'easeOutCubic', 'easeInCubic', and 'easeInOutCubic'.
 *
 * Reference: ../references/animation-fundamentals.md
 * Transcript values: 2 keyframes in the pen example, one at the start
 * moment and one at the end moment
 * [T: 04-complete-guide-learning-motion-design.txt]. No easing names,
 * curves, or durations are given in the transcript
 * [T: 04-complete-guide-learning-motion-design.txt].
 * Translated values: curve choice, distance, timings, colors, fps [G].
 * Composition size 1920x1080 [G].
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

type EasingName = 'easeOutCubic' | 'easeInCubic' | 'easeInOutCubic'; // [G]

const CONFIG = {
  shapeColor: '#FF7A1A', // [G] example hex
  linearShapeColor: '#8A93A6', // [G] example hex
  backgroundColor: '#10141F', // [G] example hex
  textColor: '#F5F2EA', // [G] example hex
  distance: 1240, // [G] pixels travelled between the 2 keyframes
  easingName: 'easeOutCubic' as EasingName, // [G] curve choice
  durationInFrames: 120, // [G]
  fps: 30, // [G]
};

const EASINGS: Record<EasingName, (t: number) => number> = {
  easeOutCubic: Easing.out(Easing.cubic), // [G]
  easeInCubic: Easing.in(Easing.cubic), // [G]
  easeInOutCubic: Easing.inOut(Easing.cubic), // [G]
};

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"; // [G]

const START_X = 220; // [G] start keyframe position
const MOVE_END_FRAME = 84; // [G] end keyframe frame

export const EasingKeyframesDemo: React.FC = () => {
  const frame = useCurrentFrame();

  // Same start and end keyframes for both shapes [G] setup.
  const linearX = interpolate(frame, [0, MOVE_END_FRAME], [START_X, START_X + CONFIG.distance], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const easedX = interpolate(frame, [0, MOVE_END_FRAME], [START_X, START_X + CONFIG.distance], {
    easing: EASINGS[CONFIG.easingName],
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const labelOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const row = (
    label: string,
    x: number,
    top: number,
    color: string,
  ): React.ReactNode => (
    <React.Fragment key={label}>
      <div
        style={{
          position: 'absolute',
          left: START_X,
          top: top - 64,
          color: CONFIG.textColor,
          fontSize: 38, // [G]
          fontWeight: 700, // [G]
          opacity: labelOpacity,
        }}
      >
        {label}
      </div>
      {/* Track between the start and end keyframes [G] */}
      <div
        style={{
          position: 'absolute',
          left: START_X + 55,
          top: top + 52,
          width: CONFIG.distance,
          height: 4,
          backgroundColor: CONFIG.textColor,
          opacity: 0.25, // [G]
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x,
          top,
          width: 110, // [G]
          height: 110, // [G]
          borderRadius: 24, // [G]
          backgroundColor: color,
        }}
      />
    </React.Fragment>
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.backgroundColor,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: START_X,
          top: 110,
          color: CONFIG.textColor,
          fontSize: 64, // [G]
          fontWeight: 800, // [G]
          opacity: labelOpacity,
        }}
      >
        Linear vs eased
      </div>
      {row('Linear: same speed all the way', linearX, 330, CONFIG.linearShapeColor)}
      {row(`Eased: ${CONFIG.easingName}`, easedX, 650, CONFIG.shapeColor)}
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'EasingKeyframesDemo',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default EasingKeyframesDemo;
