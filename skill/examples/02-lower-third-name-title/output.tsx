/**
 * What it makes: an animated lower third with a name and title.
 * References used: typography-and-text-animation.md,
 * design-principles-and-composition.md.
 * Transcript values: hierarchy order [T: 01-design-principles-and-composition.txt];
 * letter spacing matters [T: 04-complete-guide-learning-motion-design.txt];
 * brightness contrast [T: 01-design-principles-and-composition.txt];
 * grayscale check [T: 02-color-theory.txt];
 * easing, not linear [T: 04-complete-guide-learning-motion-design.txt];
 * 24 fps [T: 03-claude-remotion-premium-motion-graphics.txt].
 * [G] values: ALL layout values. No transcript teaches lower thirds
 * directly, so margins, padding, font sizes, hex colors, frame timings,
 * duration, and example name/title are [G].
 */
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

const CONFIG = {
  nameText: "Asha Verma", // [G] example person, not a real client
  titleText: "Motion Designer", // [G] example title
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
  durationInFrames: 96, // [G] 4 seconds at 24 fps
  width: 1920, // [G]
  height: 1080, // [G]
  backgroundColor: "#20262E", // [G] stand-in for video background
  panelColor: "rgba(12, 14, 18, 0.82)", // [G]
  textColor: "#F5F1E8", // [G]
  accentColor: "#E86A2C", // [G]
  nameFontSize: 56, // [G] hierarchy: name first
  titleFontSize: 30, // [G] hierarchy: title second
  fontFamily: "Arial, Helvetica, sans-serif", // [G]
};

export const composition = {
  id: "LowerThirdNameTitle",
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: CONFIG.width,
  height: CONFIG.height,
};

export const LowerThirdNameTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const total = CONFIG.durationInFrames;

  // Accent bar grows first. Timings and curves are [G].
  const barScaleY = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G]
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Name slides in, holds, then the whole block slides out. [G]
  const blockX = interpolate(
    frame,
    [6, 26, total - 18, total - 2],
    [-80, 0, 0, -80],
    {
      easing: Easing.out(Easing.cubic), // [G]
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const blockOpacity = interpolate(
    frame,
    [6, 20, total - 16, total - 2],
    [0, 1, 1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );
  // Title arrives after the name so hierarchy order is kept.
  const titleOpacity = interpolate(frame, [24, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [24, 40], [12, 0], {
    easing: Easing.out(Easing.cubic), // [G]
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.backgroundColor,
        fontFamily: CONFIG.fontFamily,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 96, // [G] margin
          bottom: 96, // [G] margin
          display: "flex",
          opacity: blockOpacity,
          transform: `translateX(${blockX}px)`,
        }}
      >
        <div
          style={{
            width: 10, // [G]
            backgroundColor: CONFIG.accentColor,
            transform: `scaleY(${barScaleY})`,
            transformOrigin: "bottom",
          }}
        />
        <div
          style={{
            backgroundColor: CONFIG.panelColor,
            padding: "22px 36px 24px 28px", // [G]
          }}
        >
          <div
            style={{
              color: CONFIG.textColor,
              fontSize: CONFIG.nameFontSize,
              fontWeight: 700, // [G]
              letterSpacing: 0.5, // [G]
              lineHeight: 1.1, // [G]
            }}
          >
            {CONFIG.nameText}
          </div>
          <div
            style={{
              color: CONFIG.textColor,
              fontSize: CONFIG.titleFontSize,
              letterSpacing: 3, // [G]
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
              marginTop: 6, // [G]
            }}
          >
            {CONFIG.titleText}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default LowerThirdNameTitle;
