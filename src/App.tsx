import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HeartPulse, Stethoscope, Syringe, Pill, Heart, GraduationCap, Star, Sparkles, Thermometer, Award, Plus, Activity, BookOpen, ClipboardCheck, Moon, Coffee } from "lucide-react";
import musicSrc from "./assets/citrus-surprise-music.wav";

// ─── Constants ───────────────────────────────────────────────

const IS_MOBILE = typeof window !== "undefined" ? window.innerWidth < 640 : false;

const CITRUS_COLORS = ["#FF8C00", "#FFD700", "#FF6347", "#FFA500", "#ADFF2F", "#32CD32", "#FF4500", "#FFB347"];

const MEDICAL_ICONS = [HeartPulse, Stethoscope, Syringe, Pill, Heart, GraduationCap, Thermometer, Plus, BookOpen, ClipboardCheck, Activity, Award];

const CONGRATS_TEXT = "CONGRATULATIONS!";

// Celebration timeline (scene 6 starts at ~50s)
const ROTATING_MESSAGES = [
  { text: "Your hard work paid off!", delay: 2.5, duration: 1.8 },
  { text: "Late nights and early mornings.", delay: 4.5, duration: 1.8 },
  { text: "Endless studying...", delay: 6.5, duration: 1.8 },
  { text: "But you never gave up!", delay: 8.5, duration: 1.8 },
  { text: "Next stop: Nursing School!", delay: 10.5, duration: 2 },
];

const FIREWORK_POSITIONS = [
  { x: 18, y: 22, delay: 2 },
  { x: 80, y: 18, delay: 3 },
  { x: 12, y: 72, delay: 4 },
  { x: 85, y: 68, delay: 5 },
  { x: 50, y: 15, delay: 7.5 },
  { x: 30, y: 30, delay: 7.8 },
  { x: 72, y: 75, delay: 8.1 },
  { x: 25, y: 65, delay: 8.4 },
  { x: 78, y: 25, delay: 8.7 },
];

// ─── Utility ─────────────────────────────────────────────────

function generateEKGPath(): string {
  let d = "M 0 50";
  const cycles = 10;
  const w = 120;
  for (let i = 0; i < cycles; i++) {
    const x = i * w;
    d += ` L ${x + 40} 50`;
    d += ` L ${x + 50} 44`;
    d += ` L ${x + 55} 50`;
    d += ` L ${x + 62} 50`;
    d += ` L ${x + 66} 56`;
    d += ` L ${x + 72} 12`;
    d += ` L ${x + 78} 68`;
    d += ` L ${x + 83} 50`;
    d += ` L ${x + 95} 50`;
    d += ` L ${x + 103} 40`;
    d += ` L ${x + 112} 50`;
  }
  return d;
}

function pickColor() {
  return CITRUS_COLORS[Math.floor(Math.random() * CITRUS_COLORS.length)];
}

// ─── Module-Level Data: Scenes ──────────────────────────────

const GRAD_STARS = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 50,
  size: 1.5 + Math.random() * 2.5,
  delay: Math.random() * 3,
}));

const GRAD_CAPS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: 15 + Math.random() * 70,
  delay: 2.5 + Math.random() * 2,
  size: 20 + Math.random() * 16,
  rotation: (Math.random() - 0.5) * 720,
  endY: -(120 + Math.random() * 250),
}));

const SCENE_OWLS = Array.from({ length: 7 }, (_, i) => ({
  id: i,
  startY: 15 + Math.random() * 45,
  size: IS_MOBILE ? 35 + Math.random() * 25 : 50 + Math.random() * 40,
  duration: 4.5 + Math.random() * 2.5,
  delay: 0.3 + i * 0.7,
  bobAmount: 8 + Math.random() * 18,
}));

const SUNSET_STARS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: 2 + Math.random() * 25,
  size: 1.5 + Math.random() * 2,
  delay: 1.5 + Math.random() * 3,
}));

const NURSING_ICON_ITEMS = [
  { Icon: Stethoscope, delay: 1.2, x: -70, y: -50 },
  { Icon: HeartPulse, delay: 1.6, x: 70, y: -50 },
  { Icon: Syringe, delay: 2, x: -55, y: 45 },
  { Icon: Pill, delay: 2.4, x: 55, y: 45 },
  { Icon: Activity, delay: 2.8, x: 0, y: -75 },
  { Icon: Thermometer, delay: 3.2, x: 0, y: 75 },
];

const NURSING_PULSES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 4 + Math.random() * 6,
  delay: Math.random() * 4,
  color: ["#00C896", "#33FFAA", "#00DDC0", "#4DFFD4"][Math.floor(Math.random() * 4)],
}));

// ─── Module-Level Data: Study Journey ───────────────────────

const STUDY_BOOKS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: 10 + Math.random() * 80,
  y: 15 + Math.random() * 50,
  size: IS_MOBILE ? 24 + Math.random() * 16 : 30 + Math.random() * 20,
  delay: 0.8 + i * 0.5,
  rotation: (Math.random() - 0.5) * 30,
}));

const STUDY_NIGHT_STARS = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: 2 + Math.random() * 30,
  size: 1.5 + Math.random() * 2,
  delay: Math.random() * 3,
}));

const STUDY_CHECKS = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  delay: 1.5 + i * 0.8,
  y: 25 + i * 11,
}));

// ─── Module-Level Data: Bright Future ───────────────────────

const FUTURE_SPARKLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 80,
  delay: 1.5 + Math.random() * 4,
  size: 8 + Math.random() * 14,
}));

const FUTURE_PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: 10 + Math.random() * 80,
  riseDistance: 150 + Math.random() * 200,
  delay: 0.5 + Math.random() * 3,
  size: 3 + Math.random() * 5,
  duration: 3 + Math.random() * 3,
  color: ["#FFD700", "#FFA500", "#FF8C00", "#FFB347"][Math.floor(Math.random() * 4)],
}));

// ─── Module-Level Data: Celebration ─────────────────────────

const EKG_PATH = generateEKGPath();

const BACKGROUND_PARTICLES = Array.from({ length: IS_MOBILE ? 12 : 24 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  size: 3 + Math.random() * 5,
  duration: 14 + Math.random() * 16,
  delay: Math.random() * 14,
  opacity: 0.08 + Math.random() * 0.18,
  color: pickColor(),
}));

const CONFETTI_DATA = Array.from({ length: IS_MOBILE ? 50 : 80 }, (_, i) => ({
  id: i,
  angle: Math.random() * 360,
  distance: 80 + Math.random() * 500,
  color: pickColor(),
  size: 6 + Math.random() * 14,
  delay: Math.random() * 0.5,
  duration: 1.2 + Math.random() * 2,
  extraRotation: Math.random() * 360,
  shape: (Math.random() > 0.6 ? "circle" : Math.random() > 0.4 ? "rect" : "diamond") as "circle" | "rect" | "diamond",
}));

const MEDICAL_ICONS_DATA = (() => {
  const radius = IS_MOBILE ? 100 : 170;
  return MEDICAL_ICONS.map((Icon, i) => ({
    id: i,
    Icon,
    startX: (Math.random() - 0.5) * 1000,
    startY: (Math.random() - 0.5) * 1000,
    endX: Math.cos((i / MEDICAL_ICONS.length) * Math.PI * 2) * radius,
    endY: Math.sin((i / MEDICAL_ICONS.length) * Math.PI * 2) * radius,
    delay: 1.5 + i * 0.08,
    color: CITRUS_COLORS[i % CITRUS_COLORS.length],
    orbitDelay: 2.5 + i * 0.2,
    bobDuration: 3 + Math.random() * 2,
  }));
})();

const RISING_HEARTS_DATA = Array.from({ length: IS_MOBILE ? 8 : 18 }, (_, i) => ({
  id: i,
  x: 5 + Math.random() * 90,
  delay: 2 + Math.random() * 5,
  size: 12 + Math.random() * 20,
  duration: 4 + Math.random() * 5,
  fillColor: pickColor(),
}));

const FALLING_CITRUS_DATA = Array.from({ length: IS_MOBILE ? 5 : 12 }, (_, i) => ({
  id: i,
  x: 5 + Math.random() * 90,
  delay: 2 + Math.random() * 6,
  size: 22 + Math.random() * 22,
  duration: 4 + Math.random() * 4,
  gradId: `citrus-grad-${i}`,
}));

const SPARKLES_DATA = Array.from({ length: IS_MOBILE ? 12 : 28 }, (_, i) => ({
  id: i,
  x: Math.random() * 95,
  y: Math.random() * 95,
  delay: 1.5 + Math.random() * 5,
  size: 10 + Math.random() * 16,
  pauseDuration: 1.5 + Math.random() * 3,
}));

const CONGRATS_LETTERS = CONGRATS_TEXT.split("").map((letter, i) => ({
  letter,
  id: i,
  fromY: Math.random() > 0.5 ? -140 : 140,
  fromX: (Math.random() - 0.5) * 400,
  fromRotate: (Math.random() - 0.5) * 260,
}));

const FIREWORK_SPARK_DATA = FIREWORK_POSITIONS.map(() => ({
  burstColor: pickColor(),
  sparks: Array.from({ length: 18 }, (_, i) => ({
    angle: (i / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.3,
    distance: 35 + Math.random() * 70,
    color: pickColor(),
    size: 3 + Math.random() * 5,
    sparkDuration: 0.7 + Math.random() * 0.3,
  })),
}));

const ORBIT_RADIUS_INNER = IS_MOBILE ? 120 : 200;
const ORBIT_RADIUS_OUTER = IS_MOBILE ? 170 : 290;

// ─── SVG Components ─────────────────────────────────────────

function FlyingOwl({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.55} viewBox="0 0 100 55" className="drop-shadow-lg">
      <g fill="#0f172a">
        <ellipse cx="50" cy="30" rx="10" ry="7" />
        <circle cx="50" cy="22" r="6" />
        <polygon points="45,17 47,21 43,19" />
        <polygon points="55,17 53,21 57,19" />
        <path d="M40,28 C28,14 12,18 2,25 C14,27 28,30 40,27" />
        <path d="M60,28 C72,14 88,18 98,25 C86,27 72,30 60,27" />
        <path d="M45,36 L50,43 L55,36" />
      </g>
    </svg>
  );
}

// ─── Celebration Sub-Components ─────────────────────────────

function BackgroundParticles() {
  return (
    <>
      {BACKGROUND_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
}

function ConfettiPiece({
  angle,
  distance,
  color,
  size,
  delay,
  duration,
  shape,
  extraRotation,
}: {
  angle: number;
  distance: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  shape: "circle" | "rect" | "diamond";
  extraRotation: number;
}) {
  const endX = Math.cos((angle * Math.PI) / 180) * distance;
  const endY = Math.sin((angle * Math.PI) / 180) * distance;
  const borderRadius = shape === "circle" ? "50%" : shape === "diamond" ? "2px" : "0";
  const rotate = shape === "diamond" ? 45 : 0;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: "50%",
        top: "50%",
        width: size,
        height: shape === "rect" ? size * 2.5 : size,
        backgroundColor: color,
        borderRadius,
      }}
      initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate }}
      animate={{
        x: [0, endX * 0.6, endX],
        y: [0, endY * 0.3 - 80, endY + 200],
        scale: [0, 1.4, 0.8, 0],
        opacity: [1, 1, 0.8, 0],
        rotate: [rotate, rotate + 180, rotate + 360 + extraRotation],
      }}
      transition={{ duration, delay, ease: "easeOut" }}
    />
  );
}

function PulseRing({ delay, color }: { delay: number; color: string }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: "50%",
        top: "50%",
        translateX: "-50%",
        translateY: "-50%",
        border: `3px solid ${color}`,
      }}
      initial={{ width: 0, height: 0, opacity: 0.9 }}
      animate={{ width: 1200, height: 1200, opacity: 0 }}
      transition={{ duration: 1.8, delay, ease: "easeOut" }}
    />
  );
}

function ContinuousPulseRings() {
  return (
    <>
      {[0, 1.5, 3, 4.5].map((offset, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: "50%",
            top: "50%",
            translateX: "-50%",
            translateY: "-50%",
            border: "1px solid rgba(255, 165, 0, 0.15)",
          }}
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{
            width: [0, 800],
            height: [0, 800],
            opacity: [0, 0.25, 0],
          }}
          transition={{
            delay: 2 + offset,
            duration: 4,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </>
  );
}

function EKGLine({ top, color, delay, glowId }: { top: string; color: string; delay: number; glowId: string }) {
  return (
    <motion.svg viewBox="0 0 1200 80" className="absolute w-full left-0 pointer-events-none" style={{ top }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay - 0.1 }}>
      <defs>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.path
        d={EKG_PATH}
        stroke={color}
        strokeWidth={2.5}
        fill="none"
        filter={`url(#${glowId})`}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, delay, ease: "easeInOut" }}
      />
      <motion.path
        d={EKG_PATH}
        stroke={color}
        strokeWidth={6}
        fill="none"
        opacity={0.2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, delay, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}

function FloatingMedicalIcon({
  Icon,
  startX,
  startY,
  endX,
  endY,
  delay,
  color,
  orbitDelay,
  bobDuration,
}: {
  Icon: React.ComponentType<{ size: number; color: string }>;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay: number;
  color: string;
  orbitDelay: number;
  bobDuration: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: "50%", top: "50%", marginLeft: IS_MOBILE ? -11 : -14, marginTop: IS_MOBILE ? -11 : -14 }}
      initial={{ x: startX, y: startY, opacity: 0, scale: 0, rotate: -180 }}
      animate={{ x: endX, y: endY, opacity: 1, scale: 1, rotate: 0 }}
      transition={{
        delay,
        duration: 1,
        type: "spring",
        stiffness: 120,
        damping: 14,
      }}
    >
      <motion.div
        animate={{ y: [0, -12, 0, 12, 0] }}
        transition={{
          duration: bobDuration,
          delay: orbitDelay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Icon size={IS_MOBILE ? 22 : 28} color={color} />
      </motion.div>
    </motion.div>
  );
}

function RisingHeart({ x, delay, size, duration, fillColor }: { x: number; delay: number; size: number; duration: number; fillColor: string }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, bottom: -40 }}
      initial={{ y: 0, opacity: 0, scale: 0 }}
      animate={{
        y: [0, -window.innerHeight - 100],
        opacity: [0, 0.7, 0.7, 0],
        scale: [0, 1, 1.2, 0.8],
        x: [0, Math.sin(x) * 30, -Math.sin(x) * 30, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeOut" }}
    >
      <Heart size={size} fill={fillColor} color={fillColor} />
    </motion.div>
  );
}

function FallingCitrus({ x, delay, size, duration, gradId }: { x: number; delay: number; size: number; duration: number; gradId: string }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: -60 }}
      initial={{ y: 0, opacity: 0, rotate: 0 }}
      animate={{
        y: [0, window.innerHeight + 100],
        opacity: [0, 0.8, 0.8, 0],
        rotate: [0, 360],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeIn" }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40">
        <circle cx="20" cy="22" r="16" fill={`url(#${gradId})`} />
        <ellipse cx="20" cy="22" rx="12" ry="3" fill="#FFA50033" />
        <path d="M20 6 C20 6 23 2 22 0 C21 1 20 2 19 0 C18 2 20 6 20 6" fill="#228B22" />
        <defs>
          <radialGradient id={gradId} cx="35%" cy="35%">
            <stop offset="0%" stopColor="#FFB347" />
            <stop offset="100%" stopColor="#FF8C00" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

function SparkleEffect({ x, y, delay, size, pauseDuration }: { x: number; y: number; delay: number; size: number; pauseDuration: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ scale: 0, opacity: 0, rotate: 0 }}
      animate={{
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
        rotate: [0, 180],
      }}
      transition={{
        duration: 1,
        delay,
        repeat: Infinity,
        repeatDelay: pauseDuration,
        ease: "easeInOut",
      }}
    >
      <Sparkles size={size} color="#FFD700" />
    </motion.div>
  );
}

function Firework({
  x,
  y,
  delay,
  sparkData,
}: {
  x: number;
  y: number;
  delay: number;
  sparkData: {
    burstColor: string;
    sparks: {
      angle: number;
      distance: number;
      color: string;
      size: number;
      sparkDuration: number;
    }[];
  };
}) {
  return (
    <>
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: sparkData.burstColor,
        }}
        initial={{ width: 0, height: 0, opacity: 0 }}
        animate={{
          width: [0, 50, 0],
          height: [0, 50, 0],
          opacity: [0, 0.9, 0],
        }}
        transition={{ delay, duration: 0.5, ease: "easeOut" }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          translateX: "-50%",
          translateY: "-50%",
          border: `2px solid ${sparkData.burstColor}`,
        }}
        initial={{ width: 0, height: 0, opacity: 0 }}
        animate={{
          width: [0, 120],
          height: [0, 120],
          opacity: [0, 0.6, 0],
        }}
        transition={{ delay: delay + 0.05, duration: 0.8, ease: "easeOut" }}
      />
      {sparkData.sparks.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            translateX: "-50%",
            translateY: "-50%",
          }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            x: [0, Math.cos(s.angle) * s.distance],
            y: [0, Math.sin(s.angle) * s.distance + 15],
            opacity: [0, 1, 0],
          }}
          transition={{
            delay: delay + 0.08,
            duration: s.sparkDuration,
            ease: "easeOut",
          }}
        />
      ))}
    </>
  );
}

function GradientSweep() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: "linear-gradient(90deg, transparent 0%, rgba(255,140,0,0.08) 45%, rgba(255,215,0,0.12) 50%, rgba(255,140,0,0.08) 55%, transparent 100%)",
      }}
      initial={{ x: "-100%" }}
      animate={{ x: ["-100%", "200%"] }}
      transition={{
        delay: 1.5,
        duration: 3,
        repeat: Infinity,
        repeatDelay: 3,
        ease: "easeInOut",
      }}
    />
  );
}

function RotatingMessage({ text, delay, duration }: { text: string; delay: number; duration: number }) {
  return (
    <motion.p
      className="absolute text-sm sm:text-lg md:text-xl font-semibold text-white/80 text-center px-8 whitespace-pre-line leading-relaxed"
      style={{
        textShadow: "0 0 15px rgba(255,255,255,0.2), 0 0 40px rgba(255,165,0,0.15)",
      }}
      initial={{ opacity: 0, y: 25, scale: 0.9 }}
      animate={{
        opacity: [0, 1, 1, 0],
        y: [25, 0, 0, -15],
        scale: [0.9, 1, 1, 0.95],
      }}
      transition={{
        delay,
        duration,
        times: [0, 0.15, 0.8, 1],
        ease: "easeInOut",
      }}
    >
      {text}
    </motion.p>
  );
}

// ─── Scene 1: Graduation ────────────────────────────────────

function GraduationScene() {
  return (
    <motion.div className="absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      {/* Background - night sky */}
      <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-indigo-950 to-slate-900" />

      {/* Stars */}
      {GRAD_STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.15, 0.7, 0.15] }}
          transition={{
            duration: 2,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* University Building + Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-8">
        <motion.div
          initial={{ scale: 0.4, opacity: 0, y: 80 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 1.4,
            type: "spring",
            stiffness: 60,
            damping: 14,
          }}
        >
          <svg viewBox="0 0 320 240" className="w-60 sm:w-72 md:w-80 lg:w-96 h-auto">
            {/* Main building */}
            <rect x="60" y="80" width="200" height="140" fill="#334155" rx="2" />
            {/* Pediment */}
            <polygon points="45,80 160,15 275,80" fill="#1e293b" />
            {/* Emblem */}
            <circle cx="160" cy="50" r="14" fill="none" stroke="#FFB347" strokeWidth="1.5" />
            <text x="160" y="55" textAnchor="middle" fill="#FFB347" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
              CC
            </text>
            {/* Columns */}
            {[85, 120, 200, 235].map((cx, i) => (
              <g key={i}>
                <rect x={cx - 5} y="80" width="10" height="140" fill="#475569" />
                <rect x={cx - 7} y="77" width="14" height="6" fill="#64748b" rx="1" />
                <rect x={cx - 7} y="217" width="14" height="5" fill="#475569" rx="1" />
              </g>
            ))}
            {/* Arch door */}
            <path d="M140,220 L140,145 A20,20 0 0 1 180,145 L180,220 Z" fill="#0f172a" />
            {/* Door light */}
            <ellipse cx="160" cy="155" rx="8" ry="4" fill="#FFA50020" />
            {/* Windows */}
            {[90, 125, 195, 230].map((wx, i) => (
              <g key={`w-${i}`}>
                <rect x={wx - 5} y="100" width="16" height="22" fill="#FFA50025" rx="1" />
                <rect x={wx - 5} y="140" width="16" height="22" fill="#FFA50018" rx="1" />
              </g>
            ))}
            {/* Steps */}
            <rect x="120" y="220" width="80" height="5" fill="#334155" />
            <rect x="110" y="225" width="100" height="5" fill="#2d3a4a" />
            <rect x="100" y="230" width="120" height="5" fill="#263040" />
            {/* Ground */}
            <rect x="0" y="235" width="320" height="5" fill="#1e293b" />
          </svg>
        </motion.div>
        <motion.p
          className="text-xl sm:text-2xl md:text-4xl font-bold text-white/90 text-center mt-6 sm:mt-8 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          From Students...
        </motion.p>
        <motion.p
          className="text-xl sm:text-2xl md:text-4xl font-bold text-amber-400 text-center mt-4 sm:mt-6 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.8 }}
        >
          To Graduates
        </motion.p>
      </div>

      {/* Warm building glow */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "45%",
          translateX: "-50%",
          translateY: "-50%",
          width: IS_MOBILE ? 200 : 300,
          height: IS_MOBILE ? 200 : 300,
          background: "radial-gradient(circle, rgba(255,165,0,0.1) 0%, transparent 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
      />

      {/* Graduation caps flying up */}
      {GRAD_CAPS.map((cap) => (
        <motion.div
          key={cap.id}
          className="absolute pointer-events-none"
          style={{ left: `${cap.x}%`, bottom: "25%" }}
          initial={{ y: 0, opacity: 0, scale: 0 }}
          animate={{
            y: [0, cap.endY],
            opacity: [0, 1, 1, 0],
            rotate: [0, cap.rotation],
            scale: [0, 1, 0.8, 0.3],
          }}
          transition={{ delay: cap.delay, duration: 2.5, ease: "easeOut" }}
        >
          <GraduationCap size={cap.size} className="text-amber-400" />
        </motion.div>
      ))}
    </motion.div>
  );
}

// ─── Scene 2: Owls in Sunset ────────────────────────────────

function OwlSunsetScene() {
  return (
    <motion.div className="absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      {/* Sunset gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, #0a0a23 0%, #1a0a2e 15%, #4a1942 35%, #c2185b 52%, #ff6f00 68%, #ffab00 82%, #fff59d 100%)",
        }}
      />

      {/* Sun glow */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          bottom: "22%",
          translateX: "-50%",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.5, ease: "easeOut" }}
      >
        <div
          className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full"
          style={{
            background: "radial-gradient(circle, #FFD700 0%, #FF8C00 50%, rgba(255,69,0,0.4) 80%, transparent 100%)",
            boxShadow: "0 0 60px rgba(255,165,0,0.4), 0 0 120px rgba(255,69,0,0.2)",
          }}
        />
      </motion.div>

      {/* Horizon line */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{
          bottom: "30%",
          background: "linear-gradient(90deg, transparent, rgba(255,165,0,0.5), transparent)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      />

      {/* Stars in upper sky */}
      {SUNSET_STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{
            delay: star.delay,
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Cloud silhouettes */}
      {[
        { left: "10%", bottom: "38%", w: 120, delay: 0 },
        { left: "60%", bottom: "35%", w: 100, delay: 0.3 },
        { left: "35%", bottom: "42%", w: 80, delay: 0.6 },
      ].map((cloud, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: cloud.left,
            bottom: cloud.bottom,
            width: cloud.w,
            height: cloud.w * 0.35,
            background: "radial-gradient(ellipse, rgba(74,25,66,0.6) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + cloud.delay, duration: 2 }}
        />
      ))}

      {/* Flying owls */}
      {SCENE_OWLS.map((owl) => (
        <motion.div
          key={owl.id}
          className="absolute pointer-events-none"
          style={{ top: `${owl.startY}%` }}
          initial={{ x: "-15vw" }}
          animate={{
            x: "115vw",
            y: [0, -owl.bobAmount, 0, owl.bobAmount * 0.7, 0],
          }}
          transition={{
            x: { delay: owl.delay, duration: owl.duration, ease: "linear" },
            y: {
              delay: owl.delay,
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <FlyingOwl size={owl.size} />
        </motion.div>
      ))}

      {/* Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-8">
        <motion.p
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white text-center leading-tight"
          style={{
            textShadow: "0 2px 20px rgba(0,0,0,0.5), 0 0 40px rgba(255,165,0,0.2)",
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 1.5,
            duration: 0.8,
            type: "spring",
            stiffness: 100,
          }}
        >
          Fighting Owls
        </motion.p>
        <motion.p
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-300 text-center mt-4 sm:mt-6 leading-tight"
          style={{
            textShadow: "0 2px 15px rgba(0,0,0,0.4)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.8 }}
        >
          Forever
        </motion.p>
      </div>
    </motion.div>
  );
}

// ─── Scene 3: Nursing Journey ───────────────────────────────

function NursingScene() {
  return (
    <motion.div className="absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      {/* Background - medical teal */}
      <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-teal-950 to-emerald-950" />

      {/* Soft ambient pulses */}
      {NURSING_PULSES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            opacity: [0, 0.5, 0],
            scale: [0.5, 1.8, 0.5],
          }}
          transition={{
            delay: p.delay,
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Center glow */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "42%",
          translateX: "-50%",
          translateY: "-50%",
          width: IS_MOBILE ? 220 : 320,
          height: IS_MOBILE ? 220 : 320,
          background: "radial-gradient(circle, rgba(0,200,150,0.12) 0%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 2 }}
      />

      {/* EKG heartbeat line */}
      <motion.svg
        viewBox="0 0 1200 80"
        className="absolute w-full left-0 pointer-events-none"
        style={{ top: "50%", translateY: "-50%" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <defs>
          <filter id="nursing-ekg-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <motion.path
          d={EKG_PATH}
          stroke="#00C896"
          strokeWidth={3}
          fill="none"
          filter="url(#nursing-ekg-glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3.5, delay: 0.5, ease: "easeInOut" }}
        />
        <motion.path
          d={EKG_PATH}
          stroke="#00C896"
          strokeWidth={8}
          fill="none"
          opacity={0.15}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3.5, delay: 0.5, ease: "easeInOut" }}
        />
      </motion.svg>

      {/* Medical Heart */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "38%",
          translateX: "-50%",
          translateY: "-50%",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.8,
          duration: 1,
          type: "spring",
          stiffness: 100,
          damping: 12,
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1, 1.08, 1] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <HeartPulse size={IS_MOBILE ? 56 : 72} className="text-emerald-400 drop-shadow-[0_0_25px_rgba(0,200,150,0.6)]" strokeWidth={1.5} />
        </motion.div>
      </motion.div>

      {/* Nursing icons orbiting */}
      {NURSING_ICON_ITEMS.map((item, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: "50%", top: "38%", marginLeft: IS_MOBILE ? -14 : -18, marginTop: IS_MOBILE ? -14 : -18 }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
          animate={{
            x: item.x,
            y: item.y,
            scale: 1,
            opacity: 1,
          }}
          transition={{
            delay: item.delay,
            duration: 0.8,
            type: "spring",
            stiffness: 120,
            damping: 12,
          }}
        >
          <motion.div
            animate={{ y: [0, -6, 0, 6, 0] }}
            transition={{
              delay: item.delay + 1,
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <item.Icon size={IS_MOBILE ? 28 : 36} className="text-emerald-400 drop-shadow-[0_0_12px_rgba(0,200,150,0.5)]" />
          </motion.div>
        </motion.div>
      ))}

      {/* Pulsing rings around lamp */}
      {[0, 0.8, 1.6].map((d, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: "50%",
            top: "38%",
            translateX: "-50%",
            translateY: "-50%",
            border: "1px solid rgba(0,200,150,0.2)",
          }}
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{
            width: [0, 300],
            height: [0, 300],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            delay: 1.5 + d,
            duration: 3,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 sm:pb-20 md:pb-24 z-10 px-8">
        <motion.p
          className="text-xl sm:text-2xl md:text-4xl font-bold text-white/90 text-center leading-relaxed"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          Ready to Heal
        </motion.p>
        <motion.p
          className="text-xl sm:text-2xl md:text-4xl font-bold text-emerald-400 text-center mt-4 sm:mt-6 leading-relaxed"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.8 }}
        >
          The World
        </motion.p>
      </div>
    </motion.div>
  );
}

// ─── Scene: Study Journey ────────────────────────────────────

function StudyJourneyScene() {
  return (
    <motion.div className="absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      {/* Background - cozy night study vibe */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, #0a0a2e 0%, #1a1040 30%, #2d1b69 60%, #1a1040 100%)",
        }}
      />

      {/* Moon */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ right: "12%", top: "8%" }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.5, ease: "easeOut" }}
      >
        <Moon size={IS_MOBILE ? 48 : 64} className="text-amber-100 drop-shadow-[0_0_40px_rgba(255,248,220,0.3)]" fill="#FFF8DC" strokeWidth={1} />
      </motion.div>

      {/* Stars */}
      {STUDY_NIGHT_STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.1, 0.6, 0.1] }}
          transition={{
            duration: 2.5,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Warm desk glow */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "45%",
          translateX: "-50%",
          translateY: "-50%",
          width: IS_MOBILE ? 200 : 300,
          height: IS_MOBILE ? 200 : 300,
          background: "radial-gradient(circle, rgba(255,183,77,0.1) 0%, transparent 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 2 }}
      />

      {/* Floating books */}
      {STUDY_BOOKS.map((book) => (
        <motion.div
          key={book.id}
          className="absolute pointer-events-none"
          style={{ left: `${book.x}%`, top: `${book.y}%` }}
          initial={{ opacity: 0, scale: 0, rotate: book.rotation }}
          animate={{
            opacity: [0, 0.6, 0.6, 0],
            scale: [0, 1, 1, 0.5],
            y: [0, -20, -40],
          }}
          transition={{
            delay: book.delay,
            duration: 3.5,
            ease: "easeOut",
          }}
        >
          <BookOpen size={book.size} className="text-amber-300/70" />
        </motion.div>
      ))}

      {/* Coffee icon */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ left: "18%", top: "55%" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0, 0.7, 0.7], y: [20, 0, 0] }}
        transition={{ delay: 2, duration: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Coffee size={IS_MOBILE ? 32 : 44} className="text-amber-400/60" />
        </motion.div>
      </motion.div>

      {/* Checklist items checking off */}
      {STUDY_CHECKS.map((check) => (
        <motion.div
          key={check.id}
          className="absolute pointer-events-none"
          style={{ right: "15%", top: `${check.y}%` }}
          initial={{ opacity: 0, x: 30, scale: 0.8 }}
          animate={{ opacity: [0, 0.7, 0.7, 0], x: 0, scale: 1 }}
          transition={{ delay: check.delay, duration: 2.5 }}
        >
          <ClipboardCheck size={IS_MOBILE ? 22 : 28} className="text-emerald-400/60" />
        </motion.div>
      ))}

      {/* Pulsing ambient rings */}
      {[0, 1.2, 2.4].map((d, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: "50%",
            top: "45%",
            translateX: "-50%",
            translateY: "-50%",
            border: "1px solid rgba(255,183,77,0.1)",
          }}
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{
            width: [0, 400],
            height: [0, 400],
            opacity: [0, 0.2, 0],
          }}
          transition={{
            delay: 1.5 + d,
            duration: 3.5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 sm:pb-20 md:pb-24 z-10 px-8">
        <motion.p
          className="text-xl sm:text-2xl md:text-4xl font-bold text-white/90 text-center leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          The Late Nights...
        </motion.p>
        <motion.p
          className="text-xl sm:text-2xl md:text-4xl font-bold text-amber-300 text-center mt-4 sm:mt-6 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 0.8 }}
        >
          Were All Worth It
        </motion.p>
      </div>
    </motion.div>
  );
}

// ─── Scene: Bright Future ────────────────────────────────────

function BrightFutureScene() {
  return (
    <motion.div className="absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      {/* Background - dawn/sunrise */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, #0a1628 0%, #1a2a5e 20%, #3a4a8a 40%, #c67030 65%, #FFB347 82%, #FFD700 100%)",
        }}
      />

      {/* Sun rising from bottom */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          bottom: "22%",
          translateX: "-50%",
        }}
        initial={{ y: 80, opacity: 0, scale: 0.6 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 2, ease: "easeOut" }}
      >
        <div
          className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full"
          style={{
            background: "radial-gradient(circle, #FFD700 0%, #FFA500 40%, rgba(255,140,0,0.4) 70%, transparent 100%)",
            boxShadow: "0 0 60px rgba(255,215,0,0.4), 0 0 120px rgba(255,165,0,0.2)",
          }}
        />
      </motion.div>

      {/* Horizon line */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{
          bottom: "30%",
          background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.5), transparent)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.5 }}
      />

      {/* Rising particles */}
      {FUTURE_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            bottom: "25%",
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -p.riseDistance],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            delay: p.delay,
            duration: p.duration,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Large stethoscope silhouette */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "30%",
          translateX: "-50%",
          translateY: "-50%",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.25 }}
        transition={{
          delay: 1.5,
          duration: 1.2,
          type: "spring",
          stiffness: 80,
          damping: 12,
        }}
      >
        <Stethoscope size={IS_MOBILE ? 100 : 140} className="text-white" strokeWidth={1} />
      </motion.div>

      {/* Sparkles */}
      {FUTURE_SPARKLES.map((s) => (
        <motion.div
          key={s.id}
          className="absolute pointer-events-none"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0],
            rotate: [0, 180],
          }}
          transition={{
            duration: 1.5,
            delay: s.delay,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut",
          }}
        >
          <Sparkles size={s.size} color="#FFD700" />
        </motion.div>
      ))}

      {/* Stars fading as dawn arrives */}
      {STUDY_NIGHT_STARS.slice(0, 10).map((star) => (
        <motion.div
          key={`future-${star.id}`}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 0.1, 0] }}
          transition={{
            delay: 1 + star.delay,
            duration: 3,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Warm glow expanding */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          bottom: "25%",
          translateX: "-50%",
          width: IS_MOBILE ? 300 : 500,
          height: IS_MOBILE ? 200 : 300,
          background: "radial-gradient(ellipse, rgba(255,165,0,0.15) 0%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 2.5 }}
      />

      {/* Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-8">
        <motion.p
          className="text-2xl sm:text-3xl md:text-5xl font-black text-white text-center leading-tight"
          style={{
            textShadow: "0 2px 20px rgba(0,0,0,0.5), 0 0 40px rgba(255,165,0,0.2)",
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 2,
            duration: 0.8,
            type: "spring",
            stiffness: 100,
          }}
        >
          The Future Is Bright
        </motion.p>
        <motion.p
          className="text-xl sm:text-2xl md:text-4xl font-bold text-amber-300 text-center mt-6 sm:mt-8 leading-tight"
          style={{
            textShadow: "0 2px 15px rgba(0,0,0,0.4)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 0.8 }}
        >
          A New Chapter Begins
        </motion.p>
      </div>
    </motion.div>
  );
}

// ─── Pre-Click Screen ───────────────────────────────────────

function PreClickScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div className="absolute inset-0 overflow-hidden" exit={{ scale: 1.8, opacity: 0, filter: "blur(30px)" }} transition={{ duration: 0.5, ease: "easeIn" }}>
      <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-teal-950 to-slate-900" />

      {/* Ambient particles */}
      {BACKGROUND_PARTICLES.slice(0, 10).map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative z-10 flex flex-col items-center justify-center px-8 text-center">
          <motion.div
            className="mb-8 md:mb-10 text-citrus"
            animate={{ scale: [1, 1.12, 1, 1.06, 1] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Stethoscope size={80} className="drop-shadow-[0_0_30px_rgba(255,140,0,0.5)] sm:w-24 sm:h-24 md:w-28 md:h-28" />
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4 sm:mb-5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="bg-linear-to-r from-orange-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">CITRUS COLLEGE</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-teal-300/80 font-medium mb-14 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Nursing Program Prerequisites
          </motion.p>

          <motion.button
            onClick={onStart}
            className="relative overflow-hidden px-8 py-5 sm:px-12 sm:py-6 md:px-16 md:py-7 text-lg sm:text-xl md:text-2xl font-bold text-white rounded-2xl cursor-pointer border-none outline-none"
            style={{
              background: "linear-gradient(135deg, #FF8C00, #FFB347, #FFD700, #FF8C00)",
              backgroundSize: "300% 300%",
            }}
            animate={{
              scale: [1, 1.04, 1],
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              boxShadow: [
                "0 0 20px rgba(255,140,0,0.3), 0 0 40px rgba(255,140,0,0.1)",
                "0 0 40px rgba(255,140,0,0.6), 0 0 80px rgba(255,140,0,0.3)",
                "0 0 20px rgba(255,140,0,0.3), 0 0 40px rgba(255,140,0,0.1)",
              ],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none"
              animate={{ x: ["-200%", "200%"] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 1,
              }}
            />
            <span className="relative z-10 drop-shadow-lg">I Finished My Prerequisites!</span>
          </motion.button>

          <motion.p className="mt-6 text-sm text-white/40" initial={{ opacity: 0 }} animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}>
            tap to celebrate
          </motion.p>

          {/* Decorative corner icons */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-[15%] left-[8%] text-orange-400/20 sm:text-orange-400/30"
              animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <HeartPulse size={32} />
            </motion.div>
            <motion.div
              className="absolute top-[20%] right-[10%] text-amber-400/20 sm:text-amber-400/30"
              animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <Pill size={28} />
            </motion.div>
            <motion.div
              className="absolute bottom-[20%] left-[12%] text-teal-400/20 sm:text-teal-400/30"
              animate={{ y: [0, 10, 0], rotate: [0, -12, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
            >
              <Activity size={30} />
            </motion.div>
            <motion.div
              className="absolute bottom-[18%] right-[8%] text-yellow-400/20 sm:text-yellow-400/30"
              animate={{ y: [0, -12, 0], rotate: [0, 15, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              <Syringe size={26} />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Scene 4: Celebration ───────────────────────────────────

function CelebrationScene({ onReset }: { onReset: () => void }) {
  return (
    <motion.div className="absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 animate-gradient" />

      <BackgroundParticles />

      {/* Screen Flash */}
      <motion.div className="absolute inset-0 bg-white z-50 pointer-events-none" initial={{ opacity: 0.9 }} animate={{ opacity: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} />

      {/* Screen Shake Container */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: [0, -10, 10, -7, 7, -4, 4, -1, 1, 0],
          y: [0, 6, -6, 4, -4, 2, -2, 1, -1, 0],
        }}
        transition={{ duration: 0.8, delay: 0.05 }}
      >
        <GradientSweep />
        <ContinuousPulseRings />

        {/* Initial shockwaves */}
        {[0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((delay, i) => (
          <PulseRing key={`ring-${i}`} delay={delay} color={CITRUS_COLORS[i % CITRUS_COLORS.length]} />
        ))}

        {/* Confetti Wave 1 */}
        {CONFETTI_DATA.map((c) => (
          <ConfettiPiece key={`c1-${c.id}`} angle={c.angle} distance={c.distance} color={c.color} size={c.size} delay={c.delay} duration={c.duration} shape={c.shape} extraRotation={c.extraRotation} />
        ))}

        {/* Confetti Wave 2 */}
        {CONFETTI_DATA.slice(0, 35).map((c) => (
          <ConfettiPiece
            key={`c2-${c.id}`}
            angle={c.angle + 30}
            distance={c.distance * 0.85}
            color={c.color}
            size={c.size * 0.9}
            delay={c.delay + 3}
            duration={c.duration}
            shape={c.shape}
            extraRotation={c.extraRotation}
          />
        ))}

        {/* Confetti Wave 3 (finale) */}
        {CONFETTI_DATA.map((c) => (
          <ConfettiPiece
            key={`c3-${c.id}`}
            angle={c.angle + 90}
            distance={c.distance * 1.1}
            color={c.color}
            size={c.size}
            delay={c.delay + 11}
            duration={c.duration * 1.1}
            shape={c.shape}
            extraRotation={c.extraRotation}
          />
        ))}

        {/* EKG Lines */}
        <EKGLine top="22%" color="#00FF88" delay={0.3} glowId="ekg-glow-1" />
        <EKGLine top="75%" color="#00DDFF" delay={3.5} glowId="ekg-glow-2" />

        {/* Fireworks */}
        {FIREWORK_POSITIONS.map((fw, i) => (
          <Firework key={`fw-${i}`} x={fw.x} y={fw.y} delay={fw.delay} sparkData={FIREWORK_SPARK_DATA[i]} />
        ))}

        {/* ── Center Content ── */}
        <div className="absolute z-20 flex flex-col items-center justify-center inset-0 pointer-events-none px-6 sm:px-8">
          {/* CONGRATULATIONS! letters */}
          <div className="flex flex-wrap justify-center gap-x-0.5 mb-6 sm:mb-8 md:mb-10">
            {CONGRATS_LETTERS.map(({ letter, id, fromY, fromX, fromRotate }) => (
              <motion.span
                key={id}
                className="inline-block text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-amber-400"
                style={{
                  textShadow: "0 0 20px rgba(255,165,0,0.6), 0 0 60px rgba(255,165,0,0.3), 0 0 100px rgba(255,140,0,0.15)",
                }}
                initial={{
                  opacity: 0,
                  y: fromY,
                  x: fromX,
                  rotate: fromRotate,
                  scale: 0,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: 0,
                  rotate: 0,
                  scale: 1,
                }}
                transition={{
                  delay: 0.4 + id * 0.04,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 180,
                  damping: 12,
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="text-base sm:text-lg md:text-2xl font-semibold text-white/90 mb-2 sm:mb-3 leading-relaxed"
            style={{
              textShadow: "0 0 20px rgba(255,255,255,0.3)",
            }}
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 1.2,
              duration: 0.7,
              type: "spring",
              stiffness: 100,
            }}
          >
            You finished your prerequisites
          </motion.p>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-teal-300/90 font-medium mb-8 sm:mb-10 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            at Citrus College!
          </motion.p>

          {/* Future RN Badge */}
          <motion.div
            className="flex flex-col items-center gap-3 sm:gap-4 md:gap-5 bg-linear-to-br from-orange-500/20 via-amber-500/20 to-yellow-500/20 backdrop-blur-sm border border-amber-400/30 rounded-2xl px-10 py-6 sm:px-14 sm:py-8 md:px-18 md:py-10"
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{
              delay: 2,
              duration: 1,
              type: "spring",
              stiffness: 150,
              damping: 12,
            }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{
                delay: 3.2,
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              <Award size={IS_MOBILE ? 40 : 52} className="text-amber-400 drop-shadow-[0_0_20px_rgba(255,165,0,0.5)]" />
            </motion.div>
            <span className="text-xl sm:text-2xl md:text-3xl font-black text-amber-400 tracking-widest leading-tight">FUTURE NURSE</span>
            <span className="text-xs sm:text-sm md:text-base text-white/60 font-medium">Citrus College &bull; Class of 2025/2026</span>
          </motion.div>

          {/* Rotating Messages */}
          <div className="relative h-12 sm:h-14 mt-6 sm:mt-8 md:mt-10 flex items-center justify-center w-full">
            {ROTATING_MESSAGES.map((msg, i) => (
              <RotatingMessage key={i} text={msg.text} delay={msg.delay} duration={msg.duration} />
            ))}
          </div>

          {/* "WE DID IT!" Finale */}
          <motion.div
            className="flex flex-col items-center gap-3 sm:gap-4 mt-4 sm:mt-6"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: [0, 1.4, 1] }}
            transition={{
              delay: 12,
              duration: 1.2,
              type: "spring",
              stiffness: 120,
              damping: 10,
            }}
          >
            <motion.span
              className="text-2xl sm:text-3xl md:text-4xl font-black tracking-wider"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FF8C00, #FF6347, #FFD700)",
                backgroundSize: "300% 300%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 20px rgba(255,165,0,0.5)) drop-shadow(0 0 60px rgba(255,100,0,0.2))",
              }}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                delay: 12.5,
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              WE DID IT!
            </motion.span>
          </motion.div>

          <motion.button
            className="mt-8 sm:mt-10 px-8 py-3.5 text-sm sm:text-base text-white/50 border border-white/20 rounded-xl cursor-pointer bg-transparent hover:text-white/80 hover:border-white/40 transition-colors pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 14 }}
            onClick={onReset}
          >
            Celebrate Again?
          </motion.button>
        </div>

        {/* Medical Icons Ring */}
        {MEDICAL_ICONS_DATA.map((icon) => (
          <FloatingMedicalIcon
            key={`med-${icon.id}`}
            Icon={icon.Icon}
            startX={icon.startX}
            startY={icon.startY}
            endX={icon.endX}
            endY={icon.endY}
            delay={icon.delay}
            color={icon.color}
            orbitDelay={icon.orbitDelay}
            bobDuration={icon.bobDuration}
          />
        ))}

        {/* Rising Hearts */}
        {RISING_HEARTS_DATA.map((h) => (
          <RisingHeart key={`heart-${h.id}`} x={h.x} delay={h.delay} size={h.size} duration={h.duration} fillColor={h.fillColor} />
        ))}

        {/* Falling Citrus */}
        {FALLING_CITRUS_DATA.map((c) => (
          <FallingCitrus key={`citrus-${c.id}`} x={c.x} delay={c.delay} size={c.size} duration={c.duration} gradId={c.gradId} />
        ))}

        {/* Sparkles */}
        {SPARKLES_DATA.map((s) => (
          <SparkleEffect key={`sparkle-${s.id}`} x={s.x} y={s.y} delay={s.delay} size={s.size} pauseDuration={s.pauseDuration} />
        ))}

        {/* Pulsing Hearts */}
        <motion.div
          className="absolute pointer-events-none"
          style={{ left: "50%", top: "12%", translateX: "-50%" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.5, 1, 1.3, 1, 1.2, 1],
            opacity: [0, 0.8, 0.4, 0.6, 0.3, 0.5, 0.15],
          }}
          transition={{ delay: 0.5, duration: 2.5 }}
        >
          <HeartPulse size={IS_MOBILE ? 60 : 100} className="text-red-500 drop-shadow-[0_0_30px_rgba(255,0,0,0.5)]" />
        </motion.div>

        <motion.div
          className="absolute pointer-events-none"
          style={{ left: "50%", top: "85%", translateX: "-50%" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.3, 0.9, 1.1, 0.95],
            opacity: [0, 0.6, 0.3, 0.5, 0.15],
          }}
          transition={{ delay: 4, duration: 2 }}
        >
          <HeartPulse size={IS_MOBILE ? 45 : 70} className="text-pink-400 drop-shadow-[0_0_25px_rgba(255,100,150,0.5)]" />
        </motion.div>

        {/* Orbiting Stars (inner) */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={`star-inner-${i}`}
            className="absolute pointer-events-none"
            style={{ left: "50%", top: "50%" }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.8, 0.8],
              rotate: [i * 60, i * 60 + 360],
            }}
            transition={{
              delay: 2 + i * 0.12,
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <motion.div style={{ translateX: ORBIT_RADIUS_INNER }}>
              <Star size={12} fill="#FFD700" color="#FFD700" className="drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]" />
            </motion.div>
          </motion.div>
        ))}

        {/* Orbiting Stars (outer) */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <motion.div
            key={`star-outer-${i}`}
            className="absolute pointer-events-none"
            style={{ left: "50%", top: "50%" }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.5, 0.5],
              rotate: [i * 45, i * 45 - 360],
            }}
            transition={{
              delay: 3.5 + i * 0.15,
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <motion.div style={{ translateX: ORBIT_RADIUS_OUTER }}>
              <Star size={10} fill="#ADFF2F" color="#ADFF2F" className="drop-shadow-[0_0_6px_rgba(173,255,47,0.5)]" />
            </motion.div>
          </motion.div>
        ))}

        {/* Finale shockwaves */}
        {[11, 11.2, 11.4, 11.6, 11.8].map((delay, i) => (
          <PulseRing key={`ring-finale-${i}`} delay={delay} color={CITRUS_COLORS[(i + 3) % CITRUS_COLORS.length]} />
        ))}
      </motion.div>
    </motion.div>
  );
}

// ─── Main App ───────────────────────────────────────────────

function App() {
  const [scene, setScene] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleStart = () => {
    // Clean up previous audio if any
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    // Play music
    const audio = new Audio(musicSrc);
    audioRef.current = audio;
    audio.play().catch(() => {
      // Autoplay may be blocked - that's OK
    });

    setScene(1);
    setCelebrating(true);
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setCelebrating(false);
    setScene(0);
  };

  // Scene progression timers
  useEffect(() => {
    if (!celebrating) return;
    const t1 = setTimeout(() => setScene(2), 10000);
    const t2 = setTimeout(() => setScene(3), 20000);
    const t3 = setTimeout(() => setScene(4), 30000);
    const t4 = setTimeout(() => setScene(5), 40000);
    const t5 = setTimeout(() => setScene(6), 50000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [celebrating]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-900">
      <AnimatePresence>
        {scene === 0 && <PreClickScreen key="pre" onStart={handleStart} />}
        {scene === 1 && <GraduationScene key="grad" />}
        {scene === 2 && <StudyJourneyScene key="study" />}
        {scene === 3 && <OwlSunsetScene key="owls" />}
        {scene === 4 && <NursingScene key="nursing" />}
        {scene === 5 && <BrightFutureScene key="future" />}
        {scene === 6 && <CelebrationScene key="celebration" onReset={handleReset} />}
      </AnimatePresence>
    </div>
  );
}

export default App;

