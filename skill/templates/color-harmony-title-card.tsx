/**
 * Color Harmony Title Card
 *
 * What it makes: a title card where each color has one clear job in
 * roughly 60-30-10 roles: 60% dominant, 30% supporting, 10% action
 * [T: 02-color-theory.txt]. The action color only highlights the
 * important detail so it guides the viewer's attention
 * [T: 02-color-theory.txt].
 *
 * Values to change: everything in CONFIG below (colors, title text,
 * duration, fps, grayscale check toggle).
 *
 * Grayscale check: set CONFIG.checkGrayscale to true while designing.
 * View the frame in temporary grayscale [T: 02-color-theory.txt]. If
 * title and background appear the same gray, contrast is too low;
 * improve it using value and saturation [T: 02-color-theory.txt].
 *
 * Reference: ../references/color-and-style.md
 * Transcript values: 60-30-10 roles [T: 02-color-theory.txt].
 * Translated values: all hex colors, layout sizes, timings, fps [G].
 * Composition size 1920x1080 [G].
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const CONFIG = {
  dominantColor: '#12275A', // [G] example hex, 60% role [T: 02-color-theory.txt]
  supportingColor: '#F5F2EA', // [G] example hex, 30% role [T: 02-color-theory.txt]
  actionColor: '#FF7A1A', // [G] example hex, 10% role [T: 02-color-theory.txt]
  titleText: 'Color With a Job',
  subtitleText: 'Dominant sets the look. Action points the eye.',
  checkGrayscale: false, // [G] toggle for the grayscale check [T: 02-color-theory.txt]
  durationInFrames: 120, // [G]
  fps: 30, // [G]
};

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"; // [G]

export const ColorHarmonyTitleCard: React.FC = () => {
  const frame = useCurrentFrame();

  const titleX = interpolate(frame, [0, 36], [-80, 0], {
    easing: Easing.out(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleOpacity = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panelWidth = interpolate(frame, [6, 48], [0, 30], {
    easing: Easing.out(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }); // grows to the 30% supporting role [T: 02-color-theory.txt]
  const actionScale = interpolate(frame, [30, 54], [0, 1], {
    easing: Easing.out(Easing.back(1.4)), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.dominantColor,
        fontFamily: FONT_STACK,
        filter: CONFIG.checkGrayscale ? 'grayscale(1)' : 'none', // [G] check toggle
        overflow: 'hidden',
      }}
    >
      {/* Supporting color panel: the 30% role [T: 02-color-theory.txt] */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          height: '100%',
          width: `${panelWidth}%`,
          backgroundColor: CONFIG.supportingColor,
        }}
      />
      {/* Action color accent: the 10% role, important detail only
          [T: 02-color-theory.txt] */}
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 300,
          width: 180,
          height: 16,
          borderRadius: 8,
          backgroundColor: CONFIG.actionColor,
          transform: `scaleX(${actionScale})`,
          transformOrigin: 'left center',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 350,
          width: 980,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div
          style={{
            color: CONFIG.supportingColor,
            fontSize: 104, // [G]
            fontWeight: 800, // [G]
            lineHeight: 1.05, // [G]
          }}
        >
          {CONFIG.titleText}
        </div>
        <div
          style={{
            marginTop: 32,
            color: CONFIG.supportingColor,
            fontSize: 40, // [G]
            fontWeight: 500, // [G]
            opacity: 0.85, // [G]
          }}
        >
          {CONFIG.subtitleText}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          right: 90,
          bottom: 80,
          color: CONFIG.dominantColor,
          fontSize: 34, // [G]
          fontWeight: 700, // [G]
          opacity: titleOpacity,
        }}
      >
        60 · 30 · 10
      </div>
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'ColorHarmonyTitleCard',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default ColorHarmonyTitleCard;
