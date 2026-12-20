/**
 * Sound Cue Markers
 *
 * What it makes: a visual timeline of stacked sound layers with cue
 * markers and a moving playhead. Sound design stacks a lot of sound
 * layers under the edit so it stops feeling stale
 * [T: 05-viral-project-breakdown-page-framework.txt]. Ticking and
 * heartbeat sounds create anticipation before a reveal
 * [T: 05-viral-project-breakdown-page-framework.txt].
 *
 * No audio is bundled with this template. Use the markers to plan
 * where each layer starts, then add your own audio files in your
 * project [G].
 *
 * Values to change: everything in CONFIG below (cue list with layer,
 * start frame, and length; colors; duration; fps).
 *
 * Reference: ../references/sound-design.md
 * Transcript values: stacked sound layers, ticking and heartbeat
 * anticipation [T: 05-viral-project-breakdown-page-framework.txt].
 * No cue times or volumes are given in the transcript.
 * Translated values: all cue times, layer names in code, colors,
 * layout sizes, fps [G]. Composition size 1920x1080 [G].
 */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

type Cue = {
  label: string;
  layer: string;
  startFrame: number; // [G] cue time
  durationInFrames: number; // [G] cue length
};

const CONFIG = {
  // Cue times are [G]. Layer idea: stacked sound
  // [T: 05-viral-project-breakdown-page-framework.txt].
  cueList: [
    {label: 'Voice line', layer: 'Voice', startFrame: 0, durationInFrames: 150},
    {label: 'Music bed', layer: 'Music', startFrame: 0, durationInFrames: 180},
    {label: 'Room ambience', layer: 'Ambience', startFrame: 0, durationInFrames: 180},
    {label: 'Ticking build', layer: 'Anticipation', startFrame: 84, durationInFrames: 42},
    {label: 'Heartbeat', layer: 'Anticipation', startFrame: 96, durationInFrames: 30},
    {label: 'Whoosh', layer: 'Effects', startFrame: 120, durationInFrames: 18},
    {label: 'Reveal hit', layer: 'Effects', startFrame: 126, durationInFrames: 24},
    {label: 'Click accents', layer: 'Effects', startFrame: 24, durationInFrames: 60},
  ] as Cue[],
  colors: {
    background: '#10141F', // [G] example hex
    panel: '#1B2233', // [G] example hex
    text: '#F5F2EA', // [G] example hex
    playhead: '#FF7A1A', // [G] example hex
    cue: '#2E7FA8', // [G] example hex
    cueActive: '#FF7A1A', // [G] example hex
  },
  titleText: 'Stacked Sound Layers',
  durationInFrames: 180, // [G]
  fps: 30, // [G]
};

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"; // [G]

const TRACK_LEFT = 380; // [G]
const TRACK_WIDTH = 1320; // [G]
const TRACK_TOP = 330; // [G]
const ROW_HEIGHT = 92; // [G]

export const SoundCueMarkers: React.FC = () => {
  const frame = useCurrentFrame();
  const layers = Array.from(new Set(CONFIG.cueList.map((cue) => cue.layer)));

  const playheadX = interpolate(frame, [0, CONFIG.durationInFrames], [TRACK_LEFT, TRACK_LEFT + TRACK_WIDTH], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleOpacity = interpolate(frame, [0, 24], [0, 1], {
    easing: Easing.out(Easing.cubic), // [G] curve
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.colors.background,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 130,
          color: CONFIG.colors.text,
          fontSize: 76, // [G]
          fontWeight: 800, // [G]
          opacity: titleOpacity,
        }}
      >
        {CONFIG.titleText}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 235,
          color: CONFIG.colors.text,
          fontSize: 36, // [G]
          fontWeight: 500, // [G]
          opacity: titleOpacity * 0.8, // [G]
        }}
      >
        Visual markers only. Add your own audio at these cue frames.
      </div>

      {layers.map((layer, rowIndex) => (
        <React.Fragment key={layer}>
          <div
            style={{
              position: 'absolute',
              left: 160,
              top: TRACK_TOP + rowIndex * ROW_HEIGHT + 18,
              width: 200,
              color: CONFIG.colors.text,
              fontSize: 34, // [G]
              fontWeight: 700, // [G]
            }}
          >
            {layer}
          </div>
          <div
            style={{
              position: 'absolute',
              left: TRACK_LEFT,
              top: TRACK_TOP + rowIndex * ROW_HEIGHT,
              width: TRACK_WIDTH,
              height: 64, // [G]
              borderRadius: 14, // [G]
              backgroundColor: CONFIG.colors.panel,
            }}
          />
        </React.Fragment>
      ))}

      {CONFIG.cueList.map((cue) => {
        const rowIndex = layers.indexOf(cue.layer);
        const left = TRACK_LEFT + (cue.startFrame / CONFIG.durationInFrames) * TRACK_WIDTH;
        const width = Math.max(26, (cue.durationInFrames / CONFIG.durationInFrames) * TRACK_WIDTH); // [G]
        const isActive =
          frame >= cue.startFrame && frame < cue.startFrame + cue.durationInFrames;
        const pop = interpolate(
          frame,
          [cue.startFrame, cue.startFrame + 8],
          [0.92, 1],
          {
            easing: Easing.out(Easing.cubic), // [G] curve
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          },
        );
        return (
          <div
            key={`${cue.layer}-${cue.label}`}
            style={{
              position: 'absolute',
              left,
              top: TRACK_TOP + rowIndex * ROW_HEIGHT + 8,
              width,
              height: 48, // [G]
              borderRadius: 10, // [G]
              backgroundColor: isActive ? CONFIG.colors.cueActive : CONFIG.colors.cue,
              color: CONFIG.colors.text,
              fontSize: 26, // [G]
              fontWeight: 700, // [G]
              display: 'flex',
              alignItems: 'center',
              paddingLeft: 16,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              transform: `scale(${isActive ? pop : 1})`,
              transformOrigin: 'left center',
            }}
          >
            {cue.label}
          </div>
        );
      })}

      {/* Playhead [G] */}
      <div
        style={{
          position: 'absolute',
          left: playheadX,
          top: TRACK_TOP - 24,
          width: 5, // [G]
          height: layers.length * ROW_HEIGHT + 24,
          borderRadius: 3,
          backgroundColor: CONFIG.colors.playhead,
        }}
      />
    </AbsoluteFill>
  );
};

export const composition = {
  id: 'SoundCueMarkers',
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: 1920, // [G]
  height: 1080, // [G]
};

export default SoundCueMarkers;
