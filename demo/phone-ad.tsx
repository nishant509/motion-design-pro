/**
 * Demo made with the motion-design-pro skill.
 * PAGE [T: 05-viral-project-breakdown-page-framework.txt]:
 * Problem: phone ads look the same. Audience: phone scrollers.
 * Goal: conversion. Emotion: desire, then confidence.
 * Design before motion [T: 01-design-principles-and-composition.txt].
 * 60-30-10 color jobs [T: 02-color-theory.txt].
 * Word stagger, range-selector style [T: 05-viral-project-breakdown-page-framework.txt].
 * Foreground/background parallax [T: 03-claude-remotion-premium-motion-graphics.txt].
 * 24 fps [T: 03-claude-remotion-premium-motion-graphics.txt].
 * All product names, specs, prices, hex colors, sizes, timings: [G].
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
  brand: "NOVA X1", // [G]
  headline: ["LIGHT.", "FAST.", "YOURS."], // [G]
  chips: ["120Hz display", "2-day battery", "48MP camera"], // [G]
  price: "From ₹19,999", // [G]
  cta: "Pre-order now", // [G]
  fps: 24, // [T: 03-claude-remotion-premium-motion-graphics.txt]
  durationInFrames: 120, // [G] exactly 5 seconds at 24 fps
  width: 1080, // [G] vertical phone format
  height: 1920, // [G]
  dominant: "#07131F", // [G] 60 role
  supporting: "#0E2A3D", // [G] 30 role
  action: "#35E0D4", // [G] 10 role
  accent: "#C6F24E", // [G]
  text: "#F4F7F5", // [G]
  fontFamily: "Arial, Helvetica, sans-serif", // [G]
};

export const composition = {
  id: "PhoneAd5s",
  durationInFrames: CONFIG.durationInFrames,
  fps: CONFIG.fps,
  width: CONFIG.width,
  height: CONFIG.height,
};

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const PhoneAd: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const phoneIn = spring({frame: frame - 10, fps, config: {damping: 16, stiffness: 90}});
  const phoneY = interpolate(phoneIn, [0, 1], [520, 0]);
  const phoneRotate = interpolate(phoneIn, [0, 1], [8, -3]);
  const floatY = Math.sin(frame / 9) * 10;
  const glow = interpolate(frame, [30, 70], [0.25, 0.65], clamp);
  const ctaIn = spring({frame: frame - 92, fps, config: {damping: 14, stiffness: 120}});
  const bgShift = interpolate(frame, [0, 120], [0, -90], clamp);
  const fgShift = interpolate(frame, [0, 120], [0, 160], clamp);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CONFIG.dominant,
        fontFamily: CONFIG.fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Background layer moves slow: parallax depth [T: 03] */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          left: -260,
          top: 240 + bgShift,
          background:
            "radial-gradient(circle, rgba(53,224,212,0.34) 0%, rgba(53,224,212,0) 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 760,
          height: 760,
          borderRadius: "50%",
          right: -300,
          bottom: 120 - bgShift,
          background:
            "radial-gradient(circle, rgba(198,242,78,0.20) 0%, rgba(198,242,78,0) 68%)",
        }}
      />
      {/* Foreground dots move fast */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: CONFIG.action,
            opacity: 0.5,
            left: 90 + i * 175,
            top: 1580 - ((fgShift + i * 60) % 420),
          }}
        />
      ))}

      {/* Brand label */}
      <div
        style={{
          position: "absolute",
          top: 92,
          width: "100%",
          textAlign: "center",
          color: CONFIG.action,
          fontSize: 40,
          fontWeight: 800,
          letterSpacing: 14,
          opacity: interpolate(frame, [0, 14], [0, 1], clamp),
        }}
      >
        {CONFIG.brand}
      </div>

      {/* Kinetic headline, one word at a time */}
      <div style={{position: "absolute", top: 168, width: "100%", textAlign: "center"}}>
        {CONFIG.headline.map((word, i) => {
          const wordIn = spring({
            frame: frame - 6 - i * 10,
            fps,
            config: {damping: 15, stiffness: 130},
          });
          return (
            <div
              key={word}
              style={{
                color: i === 2 ? CONFIG.accent : CONFIG.text,
                fontSize: 118,
                fontWeight: 900,
                lineHeight: 1.04,
                letterSpacing: 2,
                opacity: wordIn,
                transform: `translateY(${interpolate(wordIn, [0, 1], [70, 0])}px)`,
              }}
            >
              {word}
            </div>
          );
        })}
      </div>

      {/* Phone */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 612,
          width: 440,
          height: 900,
          marginLeft: -220,
          borderRadius: 64,
          backgroundColor: "#0B0F12",
          border: "6px solid #2A3942",
          boxShadow: `0 50px 130px rgba(53,224,212,${glow})`,
          transform: `translateY(${phoneY + floatY}px) rotate(${phoneRotate}deg)`,
          padding: 18,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 48,
            overflow: "hidden",
            position: "relative",
            background:
              "linear-gradient(165deg, #35E0D4 0%, #147D9E 42%, #0E2A3D 78%, #07131F 100%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 22,
              left: "50%",
              marginLeft: -62,
              width: 124,
              height: 30,
              borderRadius: 16,
              backgroundColor: "#05090C",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 110,
              width: "100%",
              textAlign: "center",
              color: "#FFFFFF",
              fontSize: 92,
              fontWeight: 800,
            }}
          >
            9:41
          </div>
          <div
            style={{
              position: "absolute",
              top: 228,
              width: "100%",
              textAlign: "center",
              color: "rgba(255,255,255,0.85)",
              fontSize: 34,
              letterSpacing: 3,
            }}
          >
            NOVA OS
          </div>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 380,
              width: 230,
              height: 230,
              marginLeft: -115,
              borderRadius: "50%",
              border: `10px solid rgba(198,242,78,${0.35 + glow * 0.6})`,
              transform: `scale(${interpolate(frame, [34, 80], [0.82, 1.06], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              })})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 54,
              left: 42,
              right: 42,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            {["#C6F24E", "#FFFFFF", "#35E0D4", "#F4F7F5"].map((c, i) => (
              <div
                key={i}
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 20,
                  backgroundColor: c,
                  opacity: interpolate(frame, [44 + i * 6, 58 + i * 6], [0, 0.95], clamp),
                  transform: `translateY(${interpolate(
                    frame,
                    [44 + i * 6, 60 + i * 6],
                    [36, 0],
                    clamp,
                  )}px)`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Feature chips */}
      {CONFIG.chips.map((chip, i) => {
        const chipIn = spring({
          frame: frame - 50 - i * 12,
          fps,
          config: {damping: 13, stiffness: 140},
        });
        const positions = [
          {left: 56, top: 760},
          {right: 56, top: 1020},
          {left: 56, top: 1280},
        ] as const;
        return (
          <div
            key={chip}
            style={{
              position: "absolute",
              ...positions[i],
              backgroundColor: "rgba(14,42,61,0.92)",
              border: `3px solid ${CONFIG.action}`,
              color: CONFIG.text,
              fontSize: 38,
              fontWeight: 700,
              padding: "18px 28px",
              borderRadius: 999,
              opacity: chipIn,
              transform: `scale(${interpolate(chipIn, [0, 1], [0.6, 1])})`,
            }}
          >
            {chip}
          </div>
        );
      })}

      {/* Price and call to action, held to the end */}
      <div
        style={{
          position: "absolute",
          bottom: 118,
          width: "100%",
          textAlign: "center",
          opacity: ctaIn,
          transform: `translateY(${interpolate(ctaIn, [0, 1], [80, 0])}px)`,
        }}
      >
        <div style={{color: CONFIG.text, fontSize: 58, fontWeight: 900}}>
          {CONFIG.price}
        </div>
        <div
          style={{
            display: "inline-block",
            marginTop: 28,
            backgroundColor: CONFIG.accent,
            color: "#07131F",
            fontSize: 44,
            fontWeight: 900,
            padding: "24px 58px",
            borderRadius: 999,
          }}
        >
          {CONFIG.cta}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default PhoneAd;
