/**
 * Posterize Texture Finish
 *
 * What it makes: a moving title scene with a choppy posterize finish
 * and an animated texture overlay. Posterize Time at a frame rate
 * between 12 and 18 makes motion look slightly choppy in a
 * good-looking way and breaks always-60-FPS robotic smoothness
 * [T: 03-claude-remotion-premium-motion-graphics.txt]. A paper or
 * fabric texture placed over the video and animated breaks flat,
 * textureless design [T: 03-claude-remotion-premium-motion-graphics.txt].
 *
 * Values to change: everything in CONFIG below. Keep posterizeFps
 * between 12 and 18 [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Keep texturePosterizeFps at 5 or 8
 * [T: 03-claude-remotion-premium-motion-graphics.txt].
 *
 * Reference: ../references/effects-and-texture.md
 * Transcript values: posterize 12-18, texture posterize five or
 * eight, texture blend mode Multiply, opacity lowered slightly with
 * no value given, generation example 24 fps with motion blur
 * [T: 03-claude-remotion-premium-motion-graphics.txt].
 * Translated values: frame-holding math, CSS multiply blending,
 * halftone dot texture, opacity number, colors, sizes [G].
 * Composition size 1920x1080 [G].
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const CONFIG = {
  posterizeFps: 12, // within 12-18 [T: 03-claude-remotion-premium-motion-graphics.txt]
  texturePosterizeFps: 8, // five or eight [T: 03-claude-remotion-premium-motion-graphics.txt]
  textureOpacity: 0.18, // [G] example; transcript says lowered slightly, no value given
  blendMode: 'multiply', // [T: 03-claude-remotion-premium-motion-graphics.txt]
  backgroundColor: '#F2E8D5', // [G] example hex
  textColor: '#1B1B1B', // [G] example hex
  actionColor: '#D6452B', // [G] example hex
  titleText: 'Less Robotic. More Texture.',
  durationInFrames: 144, // [G]
  fps: 24, // generation example [T: 03-claude-remotion-premium-motion-graphics.txt]
};

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"; // [G]

// Hold each drawn frame for several composition frames [G] translation
// of Posterize Time [T: 03-claude-remotion-premium-motion-graphics.txt].
const heldFrame = (frame: number, fps: number, posterizeFps: number): number => {
  const step = Math.max(1, Math.round(fps / posterizeFps)); // [G]
  return Math.floor(frame / step) * step; // [G]
};

export const PosterizeTextureFinish: React.FC = () => {
  const frame = useCurrentFrame();
  const held = heldFrame(frame, CONFIG.fps, CONFIG.posterizeFps);
  const textureHeld = heldFrame(frame, CONFIG.fps, CONFIG.texturePosterizeFps);

  // Scene motion is driven by the held frame, so it steps [G].
  const shapeX = interpolate(held, [0, CONFIG.durationInFrames], [180, 1420], {
    easing: Easing.inOut(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shapeRotate = interpolate(held, [0, CONFIG.durationInFrames], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleY = interpolate(held, [0, 36], [60, 0], {
    easing: Easing.out(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleOpacity = interpolate(held, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Deterministic texture jump on the texture's own held steps [G],
  // standing in for the animated texture wiggle
  // [T: 03-claude-remotion-premium-motion-graphics.txt].
  const textureStep = Math.floor(textureHeld / Math.max(1, Math.round(CONFIG.fps / CONFIG.texturePosterizeFps))); // [G]
  const textureOffsetX = (textureStep * 37) % 11; // [G]
  const textureOffsetY = (textureStep * 53) % 13; // [G]

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.backgroundColor,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 330,
          width: 1300,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            color: CONFIG.textColor,
            fontSize: 110, // [G]
            fontWeight: 850, // [G]
            lineHeight: 1.05, // [G]
          }}
        >
          {CONFIG.titleText}
        </div>
        <div
          style={{
            marginTop: 30,
            color: CONFIG.textColor,
            fontSize: 40, // [G]
            fontWeight: 600, // [G]
            opacity: 0.8, // [G]
          }}
        >
          Posterize {CONFIG.posterizeFps} fps · texture {CONFIG.texturePosterizeFps} fps
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: shapeX,
          top: 760,
          width: 170, // [G]
          height: 170, // [G]
          borderRadius: 28, // [G]
          backgroundColor: CONFIG.actionColor,
          transform: `rotate(${shapeRotate}deg)`,
        }}
      />
      {/* Animated texture overlay, multiply blend
          [T: 03-claude-remotion-premium-motion-graphics.txt] */}
      <AbsoluteFill
        style={{
          mixBlendMode: CONFIG.blendMode as React.CSSProperties['mixBlendMode'],
          opacity: CONFIG.textureOpacity,
          backgroundImage:
            'radial-gradient(rgba(0,0,0,0.85) 1.2px, transparent 1.3px)', // [G] halftone dots
          backgroundSize: '7px 7px', // [G] tile size
          backgroundPosition: `${textureOffsetX}px ${textureOffsetY}px`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'PosterizeTextureFinish',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default PosterizeTextureFinish;
