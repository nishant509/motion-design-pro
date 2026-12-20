/**
 * What it makes: a title card from a complementary blue/orange palette.
 * References used: color-and-style.md,
 * design-principles-and-composition.md.
 * Transcript values: complementary blue and orange, orange title on dark
 * blue background [T: 02-color-theory.txt]; 60-30-10 rough color jobs,
 * not exact pixel counts [T: 02-color-theory.txt]; grayscale contrast
 * check [T: 02-color-theory.txt]; hierarchy order
 * [T: 01-design-principles-and-composition.txt];
 * easing [T: 04-complete-guide-learning-motion-design.txt];
 * 24 fps [T: 03-claude-remotion-premium-motion-graphics.txt].
 * [G] values: all hex colors, font sizes, panel size, frame timings,
 * duration, title text, and 1920x1080 size. Transcripts give no hex codes.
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

const CONFIG = {
  titleText: "COLOR WITH A JOB", // [G] example text
  subtitleText: "Every color earns its place", // [G] example text
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
  durationInFrames: 96, // [G] 4 seconds at 24 fps
  width: 1920, // [G]
  height: 1080, // [G]
  // Color jobs are roughly 60-30-10 [T: 02-color-theory.txt].
  // Exact hex values are [G].
  dominantColor: "#12263F", // [G] dark blue, dominant role
  supportingColor: "#1E3A5C", // [G] lighter blue panel, supporting role
  actionColor: "#F07B2D", // [G] orange title, action role
  subtitleColor: "#E8E2D4", // [G] neutral support
  titleFontSize: 118, // [G]
  subtitleFontSize: 40, // [G]
  fontFamily: "Arial, Helvetica, sans-serif", // [G]
};

export const composition = {
  id: "ColorPaletteTitleCard",
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: CONFIG.width,
  height: CONFIG.height,
};

export const ColorPaletteTitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Supporting panel wipes in. Timings and curves are [G].
  const panelScaleX = interpolate(frame, [0, 26], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G]
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Title rises with a spring. Values are [G].
  const titleIn = spring({
    frame: frame - 16,
    fps,
    config: {damping: 200, stiffness: 90}, // [G]
  });
  const titleY = interpolate(titleIn, [0, 1], [60, 0]); // [G] distance
  const titleOpacity = interpolate(frame, [16, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barScaleX = interpolate(frame, [44, 66], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G]
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleOpacity = interpolate(frame, [58, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.dominantColor,
        fontFamily: CONFIG.fontFamily,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 240, // [G]
          width: 1500, // [G]
          height: 600, // [G]
          backgroundColor: CONFIG.supportingColor,
          transform: `scaleX(${panelScaleX})`,
          transformOrigin: "left center",
        }}
      />
      <div
        style={{
          textAlign: "center",
          padding: "0 160px",
          position: "relative", // [G] keep text above the absolute panel
          zIndex: 1, // [G]
        }}
      >
        <div
          style={{
            color: CONFIG.actionColor,
            fontSize: CONFIG.titleFontSize,
            fontWeight: 800, // [G]
            letterSpacing: 2, // [G]
            lineHeight: 1.05, // [G]
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {CONFIG.titleText}
        </div>
        <div
          style={{
            width: 260, // [G]
            height: 8, // [G]
            margin: "36px auto", // [G]
            backgroundColor: CONFIG.actionColor,
            transform: `scaleX(${barScaleX})`,
          }}
        />
        <div
          style={{
            color: CONFIG.subtitleColor,
            fontSize: CONFIG.subtitleFontSize,
            letterSpacing: 4, // [G]
            opacity: subtitleOpacity,
          }}
        >
          {CONFIG.subtitleText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default ColorPaletteTitleCard;
