/**
 * LowerThird — an animated name and title lower third.
 *
 * What it makes: an accent bar slides in at the lower left, the name
 * appears first and larger, then the title follows smaller. The rest
 * of the frame stays clear for the speaker or scene.
 * Hierarchy first: the name is read before the title
 * [T: 01-design-principles-and-composition.txt].
 * No transcript teaches lower thirds directly. Every layout value,
 * size, color, and timing below is [G].
 *
 * Values to change: everything in CONFIG below — nameText, titleText,
 * colors, fontSize, durationInFrames, fps.
 * fps 24 [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Composition width/height 1920x1080: [G].
 *
 * Explained in: ../references/typography-and-text-animation.md
 * Also see: ../references/design-principles-and-composition.md
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const CONFIG = {
  nameText: 'Asha Verma',
  titleText: 'Motion Designer',
  colors: {
    background: '#1B2A3A',
    panel: 'rgba(10, 14, 18, 0.82)', // [G]
    name: '#FFFFFF',
    title: '#C9D1DB',
    accent: '#F5B841',
  },
  fontSize: 58, // [G] name size; title size derives from it
  durationInFrames: 120, // [G] 5 seconds at 24 fps
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
};

const FONT_STACK = 'Arial, Helvetica, sans-serif'; // [G] system fonts only

export const LowerThird: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const panelIn = spring({frame, fps, config: {damping: 200}});
  const panelX = interpolate(panelIn, [0, 1], [-560, 0]); // [G] slide distance
  const nameOpacity = interpolate(frame, [14, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const nameY = interpolate(frame, [14, 34], [22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const titleOpacity = interpolate(frame, [26, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const titleY = interpolate(frame, [26, 48], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{backgroundColor: CONFIG.colors.background, fontFamily: FONT_STACK}}>
      <div
        style={{
          position: 'absolute',
          left: 96, // [G]
          bottom: 96, // [G]
          display: 'flex',
          alignItems: 'stretch',
          opacity: panelIn,
          transform: `translateX(${panelX}px)`,
        }}
      >
        <div style={{width: 10, backgroundColor: CONFIG.colors.accent}} />
        <div
          style={{
            backgroundColor: CONFIG.colors.panel,
            padding: '28px 44px 30px 36px', // [G]
          }}
        >
          <div
            style={{
              color: CONFIG.colors.name,
              fontSize: CONFIG.fontSize,
              fontWeight: 800,
              letterSpacing: 0.5,
              lineHeight: 1.1,
              opacity: nameOpacity,
              transform: `translateY(${nameY}px)`,
            }}
          >
            {CONFIG.nameText}
          </div>
          <div
            style={{
              color: CONFIG.colors.title,
              fontSize: Math.round(CONFIG.fontSize * 0.58), // [G] title smaller than name
              fontWeight: 600,
              letterSpacing: 2, // [G]
              marginTop: 10,
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
            }}
          >
            {CONFIG.titleText}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'LowerThird',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default LowerThird;
