/**
 * RuleOfThirdsTitle — a title placed on a rule-of-thirds intersection.
 *
 * What it makes: the title sits near the left-third / top-third
 * intersection, the subtitle follows, and a thin leading line grows
 * under them. The rest of the frame stays empty on purpose.
 * Rule of thirds: divide the frame into three parts each way and put
 * important elements where the lines cross
 * [T: 01-design-principles-and-composition.txt].
 * Negative space is a decision, not leftover space
 * [T: 01-design-principles-and-composition.txt].
 * Hierarchy: the viewer reads the title first, then the subtitle
 * [T: 01-design-principles-and-composition.txt].
 *
 * Values to change: everything in CONFIG below — titleText,
 * subtitleText, colors, fontSize, durationInFrames, fps.
 * fps 24 [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Exact pixel positions, colors, timings: [G].
 * Composition width/height 1920x1080: [G].
 *
 * Explained in: ../references/design-principles-and-composition.md
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const CONFIG = {
  titleText: 'Design Comes First',
  subtitleText: 'Motion only brings a good frame to life',
  colors: {
    background: '#F4EFE6',
    title: '#16181D',
    subtitle: '#4A4F57',
    line: '#C8432B',
  },
  fontSize: 104, // [G]
  durationInFrames: 120, // [G] 5 seconds at 24 fps
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
};

const FONT_STACK = 'Arial, Helvetica, sans-serif'; // [G] system fonts only

export const RuleOfThirdsTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Title block anchored at the left/top thirds intersection [G] pixels.
  const anchorX = width / 3;
  const anchorY = height / 3;

  const titleIn = spring({frame, fps, config: {damping: 200}});
  const titleY = interpolate(titleIn, [0, 1], [56, 0]);
  const subtitleOpacity = interpolate(frame, [20, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const subtitleY = interpolate(frame, [20, 44], [28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const lineScale = interpolate(frame, [34, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{backgroundColor: CONFIG.colors.background, fontFamily: FONT_STACK}}>
      <div
        style={{
          position: 'absolute',
          left: anchorX - 320, // [G] block starts left of the intersection
          top: anchorY - 90, // [G]
          width: 1100, // [G]
        }}
      >
        <div
          style={{
            color: CONFIG.colors.title,
            fontSize: CONFIG.fontSize,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: 0.5,
            opacity: titleIn,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {CONFIG.titleText}
        </div>
        <div
          style={{
            width: 520, // [G]
            height: 6,
            marginTop: 36,
            backgroundColor: CONFIG.colors.line,
            transform: `scaleX(${lineScale})`,
            transformOrigin: 'left center',
          }}
        />
        <div
          style={{
            color: CONFIG.colors.subtitle,
            fontSize: 40, // [G]
            lineHeight: 1.35,
            marginTop: 32,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
          }}
        >
          {CONFIG.subtitleText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'RuleOfThirdsTitle',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default RuleOfThirdsTitle;
