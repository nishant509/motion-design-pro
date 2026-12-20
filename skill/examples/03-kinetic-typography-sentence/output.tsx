/**
 * What it makes: kinetic typography for one sentence, word by word.
 * References used: typography-and-text-animation.md, color-and-style.md,
 * animation-fundamentals.md.
 * Transcript values: range selector text animation
 * [T: 05-viral-project-breakdown-page-framework.txt] (transcript spelling
 * "rain selector"; range selector is likely intended, not certain);
 * flash a key element to direct attention
 * [T: 05-viral-project-breakdown-page-framework.txt];
 * 60-30-10 color jobs [T: 02-color-theory.txt];
 * easing, not linear [T: 04-complete-guide-learning-motion-design.txt];
 * letter spacing matters [T: 04-complete-guide-learning-motion-design.txt];
 * 24 fps [T: 03-claude-remotion-premium-motion-graphics.txt].
 * [G] values: per-word stagger translation, stagger frames, spring values,
 * font size, hex colors, duration, and 1920x1080 size.
 */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const CONFIG = {
  sentence: "Design first. Motion brings it to life.",
  highlightWords: ["Design", "Motion"], // [G] key words get action color
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
  durationInFrames: 96, // [G] 4 seconds at 24 fps
  width: 1920, // [G]
  height: 1080, // [G]
  backgroundColor: "#101418", // [G] dominant role [T: 02-color-theory.txt]
  textColor: "#F5F1E8", // [G] supporting role [T: 02-color-theory.txt]
  accentColor: "#E86A2C", // [G] action role [T: 02-color-theory.txt]
  fontSize: 92, // [G]
  staggerFrames: 7, // [G] no stagger value given in transcripts
  fontFamily: "Arial, Helvetica, sans-serif", // [G]
};

export const composition = {
  id: "KineticTypographySentence",
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: CONFIG.width,
  height: CONFIG.height,
};

export const KineticTypographySentence: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = CONFIG.sentence.split(" ");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.backgroundColor,
        fontFamily: CONFIG.fontFamily,
        alignItems: "center",
        justifyContent: "center",
        padding: 160, // [G] margin keeps negative space around the text
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 28, // [G]
          rowGap: 18, // [G]
          maxWidth: 1400, // [G]
        }}
      >
        {words.map((word, index) => {
          const start = index * CONFIG.staggerFrames;
          const wordIn = spring({
            frame: frame - start,
            fps,
            config: {damping: 200, stiffness: 120}, // [G]
          });
          const y = interpolate(wordIn, [0, 1], [54, 0]); // [G] distance
          const opacity = interpolate(frame, [start, start + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const clean = word.replace(/[^A-Za-z]/g, "");
          const isHighlight = CONFIG.highlightWords.includes(clean);
          return (
            <span
              key={`${word}-${index}`}
              style={{
                color: isHighlight ? CONFIG.accentColor : CONFIG.textColor,
                fontSize: CONFIG.fontSize,
                fontWeight: 800, // [G]
                letterSpacing: 1, // [G]
                lineHeight: 1.15, // [G]
                opacity,
                transform: `translateY(${y}px)`,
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

export default KineticTypographySentence;
