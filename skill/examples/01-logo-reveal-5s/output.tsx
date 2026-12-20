/**
 * What it makes: a 5-second animated logo reveal.
 * References used: design-principles-and-composition.md,
 * color-and-style.md, animation-fundamentals.md, principles.md.
 * Transcript values: design before motion, frame within a frame,
 * hierarchy, negative space [T: 01-design-principles-and-composition.txt];
 * 60-30-10 color jobs [T: 02-color-theory.txt];
 * keyframes and easing [T: 04-complete-guide-learning-motion-design.txt];
 * 24 fps [T: 03-claude-remotion-premium-motion-graphics.txt].
 * [G] values: all hex colors, pixel sizes, frame timings, spring values,
 * logo text, and 1920x1080 size. No transcript gives these values.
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
  logoText: "NOVA", // [G] example text, no logo asset was given
  taglineText: "DESIGN IN MOTION", // [G] example text
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
  durationSeconds: 5, // from the request
  width: 1920, // [G]
  height: 1080, // [G]
  backgroundColor: "#101418", // [G] dominant color role [T: 02-color-theory.txt]
  textColor: "#F5F1E8", // [G] supporting neutral [T: 02-color-theory.txt]
  accentColor: "#E86A2C", // [G] action color role [T: 02-color-theory.txt]
  logoFontSize: 150, // [G]
  taglineFontSize: 34, // [G]
  fontFamily: "Arial, Helvetica, sans-serif", // [G]
};

export const composition = {
  id: "LogoReveal5s",
  durationInFrames: CONFIG.durationSeconds * CONFIG.fps, // 5 x 24 = 120
  fps: CONFIG.fps,
  width: CONFIG.width,
  height: CONFIG.height,
};

export const LogoReveal5s: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Inner frame draws in first, then holds. Timings are [G].
  const borderScaleX = interpolate(frame, [0, 24], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G] curve, none given in transcripts
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const borderScaleY = interpolate(frame, [10, 34], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G]
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo rises with a spring so motion is not linear
  // [T: 04-complete-guide-learning-motion-design.txt]. Values are [G].
  const logoIn = spring({
    frame: frame - 18,
    fps,
    config: {damping: 200, stiffness: 90}, // [G]
  });
  const logoY = interpolate(logoIn, [0, 1], [46, 0]);
  const logoOpacity = interpolate(frame, [18, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accentScaleX = interpolate(frame, [42, 62], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G]
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineOpacity = interpolate(frame, [56, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineSpacing = interpolate(frame, [56, 90], [4, 12], {
    easing: Easing.out(Easing.cubic), // [G]
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.backgroundColor,
        fontFamily: CONFIG.fontFamily,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Frame within a frame [T: 01-design-principles-and-composition.txt] */}
      <div
        style={{
          position: "absolute",
          inset: 72, // [G] margin, negative space around the logo
          border: `2px solid ${CONFIG.textColor}`, // [G] border width
          opacity: 0.35, // [G]
          transform: `scale(${borderScaleX}, ${borderScaleY})`,
        }}
      />
      <div style={{textAlign: "center"}}>
        <div
          style={{
            color: CONFIG.textColor,
            fontSize: CONFIG.logoFontSize,
            fontWeight: 800, // [G]
            letterSpacing: 18, // [G]
            opacity: logoOpacity,
            transform: `translateY(${logoY}px)`,
          }}
        >
          {CONFIG.logoText}
        </div>
        <div
          style={{
            width: 220, // [G]
            height: 6, // [G]
            margin: "28px auto", // [G]
            backgroundColor: CONFIG.accentColor,
            transform: `scaleX(${accentScaleX})`,
          }}
        />
        <div
          style={{
            color: CONFIG.textColor,
            fontSize: CONFIG.taglineFontSize,
            letterSpacing: taglineSpacing,
            opacity: taglineOpacity,
          }}
        >
          {CONFIG.taglineText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default LogoReveal5s;
