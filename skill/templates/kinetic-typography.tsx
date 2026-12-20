/**
 * KineticTypography — one sentence animated word by word.
 *
 * What it makes: each word rises, fades, and settles in sequence,
 * range-selector style, then the full sentence holds readable.
 * Range selector text animation [T: 05-viral-project-breakdown-page-framework.txt]
 * (transcript spelling "rain selector"; intended term flagged in
 * the reference file).
 * Typography and letter spacing change how type reads
 * [T: 04-complete-guide-learning-motion-design.txt].
 * The Remotion rebuild as a per-word stagger is [G].
 *
 * Values to change: everything in CONFIG below — sentence, colors,
 * fontSize, letterSpacing, durationInFrames, fps.
 * fps 24 [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Stagger frames, rise distance, colors, sizes: [G].
 * Composition width/height 1920x1080: [G].
 *
 * Explained in: ../references/typography-and-text-animation.md
 */
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const CONFIG = {
  sentence: 'Design first, then motion brings it alive',
  colors: {
    background: '#101418',
    word: '#FFFFFF',
    highlight: '#F5B841',
  },
  fontSize: 92, // [G]
  letterSpacing: 1, // [G]
  staggerFrames: 7, // [G] frames between word starts
  durationInFrames: 144, // [G] 6 seconds at 24 fps
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
};

const FONT_STACK = 'Arial, Helvetica, sans-serif'; // [G] system fonts only

export const KineticTypography: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = CONFIG.sentence.split(' ');

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.colors.background,
        fontFamily: FONT_STACK,
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 180px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 26, // [G]
          rowGap: 14, // [G]
          maxWidth: 1500, // [G]
        }}
      >
        {words.map((word, index) => {
          const wordIn = spring({
            frame: frame - index * CONFIG.staggerFrames,
            fps,
            config: {damping: 170},
          });
          const y = interpolate(wordIn, [0, 1], [64, 0]);
          const scale = interpolate(wordIn, [0, 1], [0.9, 1]);
          const isLast = index === words.length - 1;
          return (
            <span
              key={`${word}-${index}`}
              style={{
                color: isLast ? CONFIG.colors.highlight : CONFIG.colors.word,
                fontSize: CONFIG.fontSize,
                fontWeight: 800,
                letterSpacing: CONFIG.letterSpacing,
                lineHeight: 1.15,
                opacity: wordIn,
                transform: `translateY(${y}px) scale(${scale})`,
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'KineticTypography',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default KineticTypography;
