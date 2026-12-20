/**
 * What it makes: a launch title card driven by a PAGE brief object.
 * References used: brief-and-strategy.md, ai-assisted-workflow.md,
 * conflicts.md.
 * Transcript values: PAGE is Problem, Audience, Goal, Emotion
 * [T: 05-viral-project-breakdown-page-framework.txt]; client raw material
 * is not a brief [T: 05-viral-project-breakdown-page-framework.txt];
 * lock palette, duration, frame rate, and style before generation
 * [T: 03-claude-remotion-premium-motion-graphics.txt];
 * 24 fps [T: 03-claude-remotion-premium-motion-graphics.txt].
 * [G] values: the fictional client "Loopnote", all PAGE example answers,
 * hex colors, font sizes, layout, frame timings, and 1920x1080 size.
 * No real client is used in this example.
 */
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// PAGE answers are example answers for a fictional client [G].
// The four questions are [T: 05-viral-project-breakdown-page-framework.txt].
const PAGE = {
  problem: "People do not get it in the first seconds", // [G] example
  audience: "Busy team leads on a phone", // [G] example
  goal: "Conversion: start a trial", // [G] example; goal types are [T: 05-viral-project-breakdown-page-framework.txt]
  emotion: "Relieved and confident", // [G] example
};

const CONFIG = {
  titleText: "LOOPNOTE", // [G] fictional example product
  emotionLine: "Notes that keep up with your team", // [G] example line
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
  durationInFrames: 120, // [G] 5 seconds at 24 fps
  width: 1920, // [G]
  height: 1080, // [G]
  backgroundColor: "#101418", // [G]
  textColor: "#F5F1E8", // [G]
  accentColor: "#E86A2C", // [G]
  chipColor: "#1E242C", // [G]
  titleFontSize: 132, // [G]
  emotionFontSize: 42, // [G]
  chipFontSize: 28, // [G]
  fontFamily: "Arial, Helvetica, sans-serif", // [G]
};

export const composition = {
  id: "PageBriefClientVideo",
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: CONFIG.width,
  height: CONFIG.height,
};

export const PageBriefClientVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleIn = spring({
    frame: frame - 8,
    fps,
    config: {damping: 200, stiffness: 90}, // [G]
  });
  const titleY = interpolate(titleIn, [0, 1], [56, 0]); // [G] distance
  const titleOpacity = interpolate(frame, [8, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const emotionOpacity = interpolate(frame, [36, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const chips: Array<[string, string]> = [
    ["Problem", PAGE.problem],
    ["Audience", PAGE.audience],
    ["Goal", PAGE.goal],
    ["Emotion", PAGE.emotion],
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.backgroundColor,
        fontFamily: CONFIG.fontFamily,
        alignItems: "center",
        justifyContent: "center",
        padding: 120, // [G]
      }}
    >
      <div style={{textAlign: "center"}}>
        <div
          style={{
            color: CONFIG.textColor,
            fontSize: CONFIG.titleFontSize,
            fontWeight: 800, // [G]
            letterSpacing: 10, // [G]
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {CONFIG.titleText}
        </div>
        <div
          style={{
            color: CONFIG.accentColor,
            fontSize: CONFIG.emotionFontSize,
            letterSpacing: 2, // [G]
            marginTop: 24, // [G]
            opacity: emotionOpacity,
          }}
        >
          {CONFIG.emotionLine}
        </div>
        <div
          style={{
            display: "flex",
            gap: 20, // [G]
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: 72, // [G]
            maxWidth: 1500, // [G]
          }}
        >
          {chips.map(([label, value], index) => {
            const start = 56 + index * 10; // [G] stagger timing
            const chipOpacity = interpolate(frame, [start, start + 14], [0, 1], {
              easing: Easing.out(Easing.cubic), // [G]
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const chipY = interpolate(frame, [start, start + 14], [24, 0], {
              easing: Easing.out(Easing.cubic), // [G]
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={label}
                style={{
                  backgroundColor: CONFIG.chipColor,
                  borderRadius: 16, // [G]
                  padding: "18px 26px", // [G]
                  opacity: chipOpacity,
                  transform: `translateY(${chipY}px)`,
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    color: CONFIG.accentColor,
                    fontSize: CONFIG.chipFontSize,
                    fontWeight: 700, // [G]
                    letterSpacing: 3, // [G]
                  }}
                >
                  {label.toUpperCase()}
                </div>
                <div
                  style={{
                    color: CONFIG.textColor,
                    fontSize: CONFIG.chipFontSize,
                    marginTop: 6, // [G]
                  }}
                >
                  {value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default PageBriefClientVideo;
