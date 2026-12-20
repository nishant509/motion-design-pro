/**
 * PageBrief — a title card driven by a PAGE brief object.
 *
 * What it makes: the title appears first, then the four PAGE answers
 * (Problem, Audience, Goal, Emotion) stagger in as labelled rows.
 * PAGE framework [T: 05-viral-project-breakdown-page-framework.txt].
 * Answer PAGE before opening the tool
 * [T: 05-viral-project-breakdown-page-framework.txt].
 *
 * Values to change: everything in CONFIG below — the four PAGE
 * answers, titleText, colors, durationInFrames, fps.
 * fps 24 with motion blur feel, avoiding robotic 60 FPS
 * [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Layout sizes, colors, stagger timing: [G].
 * Composition width/height 1920x1080: [G].
 *
 * Explained in: ../references/brief-and-strategy.md
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const CONFIG = {
  // PAGE answers [T: 05-viral-project-breakdown-page-framework.txt]
  problem: 'Viewers do not know the product exists',
  audience: 'First-time buyers watching on a phone',
  goal: 'Awareness, then a click to the product page',
  emotion: 'Curious at the start, confident at the end',
  titleText: 'Start With PAGE',
  colors: {
    background: '#101418',
    title: '#FFFFFF',
    label: '#F5B841',
    body: '#D8DEE6',
    accent: '#F5B841',
  },
  fontSize: 76, // [G]
  durationInFrames: 144, // [G] 6 seconds at 24 fps
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
};

const FONT_STACK = 'Arial, Helvetica, sans-serif'; // [G] system fonts only

export const PageBrief: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleIn = spring({frame, fps, config: {damping: 200}});
  const titleY = interpolate(titleIn, [0, 1], [48, 0]);
  const barScale = interpolate(frame, [6, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const rows: Array<{letter: string; label: string; value: string}> = [
    {letter: 'P', label: 'Problem', value: CONFIG.problem},
    {letter: 'A', label: 'Audience', value: CONFIG.audience},
    {letter: 'G', label: 'Goal', value: CONFIG.goal},
    {letter: 'E', label: 'Emotion', value: CONFIG.emotion},
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.colors.background,
        fontFamily: FONT_STACK,
        padding: '96px 140px',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          color: CONFIG.colors.title,
          fontSize: CONFIG.fontSize,
          fontWeight: 800,
          letterSpacing: 1,
          opacity: titleIn,
          transform: `translateY(${titleY}px)`,
        }}
      >
        {CONFIG.titleText}
      </div>
      <div
        style={{
          width: 420,
          height: 8,
          marginTop: 28,
          marginBottom: 56,
          backgroundColor: CONFIG.colors.accent,
          transform: `scaleX(${barScale})`,
          transformOrigin: 'left center',
        }}
      />
      {rows.map((row, index) => {
        const start = 24 + index * 18; // [G] stagger timing
        const rowIn = spring({frame: frame - start, fps, config: {damping: 200}});
        const rowX = interpolate(rowIn, [0, 1], [-64, 0]);
        return (
          <div
            key={row.letter}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 28,
              marginBottom: 34,
              opacity: rowIn,
              transform: `translateX(${rowX}px)`,
            }}
          >
            <div
              style={{
                color: CONFIG.colors.label,
                fontSize: 44,
                fontWeight: 800,
                width: 56,
                flexShrink: 0,
              }}
            >
              {row.letter}
            </div>
            <div style={{color: CONFIG.colors.body, fontSize: 38, lineHeight: 1.3}}>
              <span style={{color: CONFIG.colors.title, fontWeight: 700}}>{row.label}: </span>
              {row.value}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'PageBrief',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default PageBrief;
