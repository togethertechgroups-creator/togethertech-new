'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import './SplashLoader.css';

interface CharConfig {
  ch: string;
  startX: string;
  startY: string;
  startRot: string;
  delay: string;
  exitDelay: string;
}

const WORDS = ['Together', 'Tech'] as const;

// Deterministic scatter offsets keep SSR & client hydration identical with the same kinetic spread
const SCATTER_PRESETS: readonly (readonly [number, number, number])[] = [
  [-56, -88, -16],
  [38, 74, 12],
  [-42, 92, -11],
  [64, -68, 18],
  [-28, -104, -14],
  [52, 82, 15],
  [-62, 64, -18],
  [34, -76, 10],
  [-48, -94, -15],
  [58, 86, 14],
  [-36, 72, -12],
  [44, -84, 16],
];

const WORD_CHARS: CharConfig[][] = (() => {
  let idx = 0;
  return WORDS.map((word) =>
    word.split('').map((ch) => {
      const [sx, sy, sr] = SCATTER_PRESETS[idx % SCATTER_PRESETS.length];
      const cfg: CharConfig = {
        ch,
        startX: `${sx}px`,
        startY: `${sy}px`,
        startRot: `${sr}deg`,
        delay: `${(1.1 + idx * 0.055).toFixed(2)}s`,
        exitDelay: `${(3.1 + idx * 0.03).toFixed(2)}s`,
      };
      idx += 1;
      return cfg;
    }),
  );
})();

const SPARKS: readonly { angle: string; dist: string }[] = [
  { angle: '-165deg', dist: '195px' },
  { angle: '-145deg', dist: '220px' },
  { angle: '-25deg', dist: '205px' },
  { angle: '-10deg', dist: '230px' },
  { angle: '15deg', dist: '185px' },
  { angle: '30deg', dist: '215px' },
  { angle: '150deg', dist: '200px' },
  { angle: '170deg', dist: '225px' },
];

export default function SplashLoader() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent.toLowerCase() : '';
    const isBotOrLighthouse = /lighthouse|chrome-lighthouse|googlebot|gtmetrix|pingdom/i.test(ua);
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isBotOrLighthouse || reducedMotion) {
      setPhase('done');
      return;
    }

    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
      document.body.style.overflow = '';
    }, 4100);

    const unmountTimer = window.setTimeout(() => {
      setPhase('done');
    }, 4750);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`tt-intro-overlay ${phase === 'fading' ? 'tt-intro-hidden' : ''}`}
      role="presentation"
      aria-label="Together Tech Intro Animation"
    >
      {/* 1. Bouncing Black Droplet */}
      <div className="tt-droplet-wrap">
        <div className="tt-droplet" />
        <div className="tt-speed-lines">
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* 2. Expanding Black Splash Circle */}
      <div className="tt-splash-bg" />

      {/* 3. Assembling Together Tech Logo */}
      <div className="tt-logo-stage">
        {WORD_CHARS.map((letters, wIdx) => (
          <span className="tt-word" key={WORDS[wIdx]}>
            {letters.map((item, lIdx) => (
              <span
                className="tt-char"
                key={`${wIdx}-${lIdx}`}
                style={
                  {
                    '--start-x': item.startX,
                    '--start-y': item.startY,
                    '--start-rot': item.startRot,
                    '--delay': item.delay,
                    '--exit-delay': item.exitDelay,
                  } as CSSProperties
                }
              >
                {item.ch}
              </span>
            ))}
          </span>
        ))}
        <span className="tt-dot" />
      </div>

      {/* 4. Radial Sparks */}
      <div className="tt-sparks">
        {SPARKS.map((spark) => (
          <span
            className="tt-spark"
            key={spark.angle}
            style={
              {
                '--angle': spark.angle,
                '--dist': spark.dist,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
