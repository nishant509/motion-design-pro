/**
 * LogoReveal — a logo reveal inside a frame within a frame.
 *
 * What it makes: an inner frame border draws in, the logo text scales
 * up inside it, then the tagline fades in under the logo. The dark
 * outer area stays empty so the eye goes to one place.
 * Frame within a frame isolates one element and makes it important
 * [T: 01-design-principles-and-composition.txt].
 * Hierarchy decides what the viewer sees first, next, and last
 * [T: 01-design-principles-and-composition.txt].
 * Negative space is a decision [T: 01-design-principles-and-composition.txt].
 * No transcript teaches a logo reveal directly; the layout, sizes,
 * colors, and timings below are [G].
 *
 * Values to change: everything in CONFIG below — logoText,
 * taglineText, colors, revealFrames, durationInFrames, fps.
 * fps 24 [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Composition width/height 1920x1080: [G].
 *
 * Explained in: ../references/design-principles-and-composition.md
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const CONFIG = {
  logoText: 'MOTION PRO',
  taglineText: 'Design first. Motion second.',
  colors: {
    background: '#0D0F12',
    frame: '#F5B841',
    logo: '#FFFFFF',
    tagline: '#C9D1DB',
  },
  revealFrames: 36, // [G] frames for the inner frame to draw in
  durationInFrames: 120, // [G] 5 seconds at 24 fps
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
};

const FONT_STACK = 'Arial, Helvetica, sans-serif'; // [G] system fonts only

export const LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const frameProgress = interpolate(frame, [0, CONFIG.revealFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const logoIn = spring({
    frame: frame - Math.round(CONFIG.revealFrames * 0.45), // [G] overlap timing
    fps,
    config: {damping: 160},
  });
  const logoScale = interpolate(logoIn, [0, 1], [0.82, 1]);
  const taglineOpacity = interpolate(
    frame,
    [CONFIG.revealFrames + 18, CONFIG.revealFrames + 42],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );
  const taglineY = interpolate(
    frame,
    [CONFIG.revealFrames + 18, CONFIG.revealFrames + 42],
    [24, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.colors.background,
        fontFamily: FONT_STACK,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 1180, // [G]
          height: 520, // [G]
          border: `6px solid ${CONFIG.colors.frame}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: frameProgress,
          transform: `scale(${interpolate(frameProgress, [0, 1], [0.94, 1])})`,
        }}
      >
        <div
          style={{
            color: CONFIG.colors.logo,
            fontSize: 132, // [G]
            fontWeight: 800,
            letterSpacing: 6, // [G]
            opacity: logoIn,
            transform: `scale(${logoScale})`,
          }}
        >
          {CONFIG.logoText}
        </div>
        <div
          style={{
            color: CONFIG.colors.tagline,
            fontSize: 40, // [G]
            marginTop: 30,
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
          }}
        >
          {CONFIG.taglineText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'LogoReveal',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default LogoReveal;
