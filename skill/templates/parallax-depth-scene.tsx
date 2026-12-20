/**
 * Parallax Depth Scene
 *
 * What it makes: a title scene with foreground, midground, and
 * background layers moving at different speeds. Foreground plus
 * background elements create depth and parallax
 * [T: 03-claude-remotion-premium-motion-graphics.txt].
 *
 * Values to change: everything in CONFIG below (layer colors, layer
 * speeds in pixels per frame, title text, duration, fps). Keep the
 * foreground fastest and the background slowest, or the depth reads
 * backwards [G].
 *
 * Reference: ../references/camera-parallax-and-depth.md
 * Transcript values: foreground and background elements for depth
 * and parallax [T: 03-claude-remotion-premium-motion-graphics.txt].
 * No speeds are given in the transcript.
 * Translated values: all speeds, colors, shapes, timings, fps [G].
 * Composition size 1920x1080 [G].
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const CONFIG = {
  layerColors: {
    background: '#16264D', // [G] example hex
    backgroundShapes: '#24407C', // [G] example hex
    midgroundShapes: '#2E7FA8', // [G] example hex
    foregroundShapes: '#0B1220', // [G] example hex
    title: '#F5F2EA', // [G] example hex
    action: '#FF7A1A', // [G] example hex
  },
  layerSpeeds: {
    background: 0.6, // [G] pixels per frame
    midground: 1.8, // [G] pixels per frame
    foreground: 4.2, // [G] pixels per frame
    title: 0.25, // [G] pixels per frame
  },
  titleText: 'Depth From Layers',
  subtitleText: 'Near layers move faster. Far layers move slower.',
  durationInFrames: 150, // [G]
  fps: 30, // [G]
};

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"; // [G]

const ShapeRow: React.FC<{
  frame: number;
  speed: number;
  color: string;
  top: number;
  size: number;
  spacing: number;
  round: boolean;
  opacity: number;
}> = ({frame, speed, color, top, size, spacing, round, opacity}) => {
  const offset = -((frame * speed) % spacing); // [G] wrap math
  const shapes = Array.from({length: 12}, (_, i) => i); // [G] count
  return (
    <div
      style={{
        position: 'absolute',
        left: offset,
        top,
        display: 'flex',
        gap: spacing - size,
        opacity,
      }}
    >
      {shapes.map((i) => (
        <div
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: round ? '50%' : 18, // [G]
            backgroundColor: color,
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
};

export const ParallaxDepthScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleX = interpolate(frame, [0, CONFIG.durationInFrames], [0, -CONFIG.layerSpeeds.title * CONFIG.durationInFrames], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sunY = interpolate(frame, [0, CONFIG.durationInFrames], [240, 150], {
    easing: Easing.inOut(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.layerColors.background,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      {/* Background layer: slowest [G] speeds */}
      <div
        style={{
          position: 'absolute',
          right: 300,
          top: sunY,
          width: 190, // [G]
          height: 190, // [G]
          borderRadius: '50%',
          backgroundColor: CONFIG.layerColors.action,
          transform: `translateX(${-frame * CONFIG.layerSpeeds.background}px)`,
        }}
      />
      <ShapeRow
        frame={frame}
        speed={CONFIG.layerSpeeds.background}
        color={CONFIG.layerColors.backgroundShapes}
        top={430}
        size={150}
        spacing={300}
        round
        opacity={0.8}
      />
      {/* Midground layer: medium speed [G] */}
      <ShapeRow
        frame={frame}
        speed={CONFIG.layerSpeeds.midground}
        color={CONFIG.layerColors.midgroundShapes}
        top={640}
        size={190}
        spacing={340}
        round={false}
        opacity={0.95}
      />
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 300,
          width: 1100,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div
          style={{
            color: CONFIG.layerColors.title,
            fontSize: 104, // [G]
            fontWeight: 800, // [G]
            lineHeight: 1.05, // [G]
          }}
        >
          {CONFIG.titleText}
        </div>
        <div
          style={{
            marginTop: 28,
            color: CONFIG.layerColors.title,
            fontSize: 40, // [G]
            fontWeight: 500, // [G]
            opacity: 0.85, // [G]
          }}
        >
          {CONFIG.subtitleText}
        </div>
      </div>
      {/* Foreground layer: fastest, passes in front of the title [G] */}
      <ShapeRow
        frame={frame}
        speed={CONFIG.layerSpeeds.foreground}
        color={CONFIG.layerColors.foregroundShapes}
        top={900}
        size={260}
        spacing={420}
        round={false}
        opacity={1}
      />
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'ParallaxDepthScene',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default ParallaxDepthScene;
