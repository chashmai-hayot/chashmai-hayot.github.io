import React, { useCallback, useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

/**
 * Multi-layered 3D Parallax Stylized Fan & Pamir Mountains Horizon ("Кӯҳистони Тоҷикистон").
 * Lightweight GPU translate3d SVG layers (60fps, zero heavy WebGL/GLB downloads).
 */
export const TajikistanMountains3D: React.FC<{
  disabled?: boolean;
  tone?: 'ivory' | 'dark';
  className?: string;
}> = ({ disabled = false, tone = 'ivory', className = '' }) => {
  const reducedMotion = usePrefersReducedMotion();
  const skip = disabled || reducedMotion;
  const farRef = useRef<HTMLDivElement | null>(null);
  const midRef = useRef<HTMLDivElement | null>(null);
  const nearRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (skip) {
      if (farRef.current) farRef.current.style.transform = 'translate3d(0, 0, 0)';
      if (midRef.current) midRef.current.style.transform = 'translate3d(0, 0, 0)';
      if (nearRef.current) nearRef.current.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let rafId: number | null = null;
    let pointerX = 0;
    let scrollOffset = 0;

    const applyLayers = () => {
      rafId = null;
      const sx = pointerX;
      const sy = Math.min(36, Math.max(-20, scrollOffset * 0.04));
      if (farRef.current) {
        farRef.current.style.transform = `translate3d(${(sx * 5).toFixed(1)}px, ${(sy * 0.25).toFixed(1)}px, 0)`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(${(sx * 10).toFixed(1)}px, ${(sy * 0.5).toFixed(1)}px, 0)`;
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(${(sx * 15).toFixed(1)}px, ${(sy * 0.78).toFixed(1)}px, 0)`;
      }
    };

    const schedule = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(applyLayers);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const w = window.innerWidth || 1;
      pointerX = (e.clientX / w - 0.5) * 2;
      schedule();
    };

    const onScroll = () => {
      scrollOffset = window.scrollY || 0;
      schedule();
    };

    schedule();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [skip]);

  const isDark = tone === 'dark';

  return (
    <div
      className={`pointer-events-none select-none absolute inset-x-0 bottom-0 h-56 sm:h-72 lg:h-80 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Layer 1 (Far): High Pamir Snow-Crowned Ridges & Dawn Gold Haze */}
      <div ref={farRef} className="absolute inset-0 will-change-transform">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={`pamirFar-${tone}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isDark ? '#1E3A8A' : '#1D3E6E'} stopOpacity={isDark ? 0.34 : 0.11} />
              <stop offset="55%" stopColor="#C48422" stopOpacity={isDark ? 0.2 : 0.08} />
              <stop offset="100%" stopColor="#0D5C54" stopOpacity={isDark ? 0.28 : 0.1} />
            </linearGradient>
          </defs>
          <path
            d="M0,260 L95,180 L175,205 L295,112 L380,162 L495,90 L615,172 L740,78 L860,152 L975,98 L1095,168 L1215,88 L1340,148 L1440,115 L1440,320 L0,320 Z"
            fill={`url(#pamirFar-${tone})`}
          />
          {/* Sunlit Zardozi peak ridgeline */}
          <path
            d="M295,112 L380,162 M495,90 L615,172 M740,78 L860,152 M975,98 L1095,168 M1215,88 L1340,148"
            stroke="#C48422"
            strokeOpacity={isDark ? 0.36 : 0.2}
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Layer 2 (Mid): Fan Mountains Khujand Emerald Spine */}
      <div ref={midRef} className="absolute inset-0 will-change-transform">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={`fanMid-${tone}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isDark ? '#14B8A6' : '#0D5C54'} stopOpacity={isDark ? 0.24 : 0.13} />
              <stop offset="100%" stopColor={isDark ? '#073530' : '#0D5C54'} stopOpacity={isDark ? 0.45 : 0.04} />
            </linearGradient>
          </defs>
          <path
            d="M0,285 L140,215 L260,242 L390,158 L525,220 L675,142 L805,212 L945,148 L1075,218 L1200,160 L1330,215 L1440,175 L1440,320 L0,320 Z"
            fill={`url(#fanMid-${tone})`}
          />
          <path
            d="M0,285 L140,215 L260,242 L390,158 L525,220 L675,142 L805,212 L945,148 L1075,218 L1200,160 L1330,215 L1440,175"
            stroke={isDark ? '#2DD4BF' : '#0D5C54'}
            strokeOpacity={isDark ? 0.3 : 0.18}
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      </div>

      {/* Layer 3 (Near): Foreground Foothills & Syr Darya Water Wave Crest */}
      <div ref={nearRef} className="absolute inset-0 will-change-transform">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,300 Q180,255 360,278 T720,262 T1080,274 T1440,248 L1440,320 L0,320 Z"
            fill={isDark ? '#0B4A43' : '#EFE7D8'}
            fillOpacity={isDark ? 0.65 : 0.72}
          />
          <path
            d="M0,295 Q220,250 440,276 T880,264 T1320,270 L1440,258"
            stroke="#C48422"
            strokeOpacity={isDark ? 0.42 : 0.24}
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
};

/**
 * Interactive 4-Plane 3D Tajik Girih (8-pointed Rub-el-Hizb) & Faceted Water-Crystal Artifact.
 * Pure GPU-accelerated CSS preserve-3d SVG planes (< 8 KB, 60fps, zero heavy 3D bundles).
 */
export const HeroGirih3D: React.FC<{
  disabled?: boolean;
  className?: string;
}> = ({ disabled = false, className = '' }) => {
  const reducedMotion = usePrefersReducedMotion();
  const isMotionOff = disabled || reducedMotion;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ rx: 7, ry: -9 });
  const currentRef = useRef({ rx: 7, ry: -9 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (isMotionOff) {
      if (stageRef.current) {
        stageRef.current.style.transform = 'perspective(940px) rotateX(0deg) rotateY(0deg)';
      }
      return;
    }

    let running = true;

    const tick = () => {
      if (!running) return;
      const cur = currentRef.current;
      const tgt = targetRef.current;
      cur.rx += (tgt.rx - cur.rx) * 0.08;
      cur.ry += (tgt.ry - cur.ry) * 0.08;

      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(940px) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (e.clientX / w - 0.5) * 2;
      const ny = (e.clientY / h - 0.5) * 2;
      targetRef.current.ry = nx * 14;
      targetRef.current.rx = -ny * 12;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (touch.clientX / w - 0.5) * 2;
      const ny = (touch.clientY / h - 0.5) * 2;
      targetRef.current.ry = nx * 12;
      targetRef.current.rx = -ny * 10;
    };

    rafRef.current = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      running = false;
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isMotionOff]);

  return (
    <div
      className={`pointer-events-none select-none flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div
        ref={stageRef}
        className={`relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 girih-preserve-3d ${
          isMotionOff ? '' : 'girih-float'
        }`}
      >
        {/* Ambient radial Tajik emerald / lapis / gold aura */}
        <div
          className={`absolute inset-4 rounded-full bg-gradient-to-br from-[#0D5C54]/18 via-[#C48422]/20 to-[#1D3E6E]/14 blur-2xl ${
            isMotionOff ? '' : 'girih-shimmer'
          }`}
          style={{ transform: 'translateZ(-42px)' }}
        />

        {/* Plane 1 (Deep Back Z-layer): Lapis & Emerald 12-Point Ganch Architecture */}
        <div
          className={`absolute inset-0 flex items-center justify-center ${
            isMotionOff ? '' : 'girih-orbit-cw'
          }`}
          style={{ transform: 'translateZ(-24px)' }}
        >
          <svg viewBox="0 0 240 240" className="w-full h-full opacity-60" fill="none">
            <circle
              cx="120"
              cy="120"
              r="114"
              stroke="#0D5C54"
              strokeOpacity="0.65"
              strokeWidth="0.9"
              strokeDasharray="4 5"
            />
            <circle
              cx="120"
              cy="120"
              r="102"
              stroke="#C48422"
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
            <rect
              x="40"
              y="40"
              width="160"
              height="160"
              rx="5"
              stroke="#1D3E6E"
              strokeOpacity="0.48"
              strokeWidth="1.25"
            />
            <rect
              x="40"
              y="40"
              width="160"
              height="160"
              rx="5"
              transform="rotate(30 120 120)"
              stroke="#0D5C54"
              strokeOpacity="0.42"
              strokeWidth="1"
            />
            <rect
              x="40"
              y="40"
              width="160"
              height="160"
              rx="5"
              transform="rotate(60 120 120)"
              stroke="#C48422"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <circle
                key={deg}
                cx={120 + 102 * Math.cos((deg * Math.PI) / 180)}
                cy={120 + 102 * Math.sin((deg * Math.PI) / 180)}
                r={deg % 60 === 0 ? 2.8 : 1.7}
                fill={deg % 60 === 0 ? '#C48422' : '#0D5C54'}
                fillOpacity="0.75"
              />
            ))}
          </svg>
        </div>

        {/* Plane 2 (Mid Back Z-layer): Counter-rotating Zardozi Gold Girih Star */}
        <div
          className={`absolute inset-6 flex items-center justify-center ${
            isMotionOff ? '' : 'girih-orbit-ccw'
          }`}
          style={{ transform: 'translateZ(8px)' }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full opacity-85" fill="none">
            <polygon
              points="100,10 123,77 190,100 123,123 100,190 77,123 10,100 77,77"
              fill="#C48422"
              fillOpacity="0.09"
              stroke="#C48422"
              strokeWidth="1.4"
            />
            <polygon
              points="100,10 123,77 190,100 123,123 100,190 77,123 10,100 77,77"
              transform="rotate(22.5 100 100)"
              fill="#0D5C54"
              fillOpacity="0.09"
              stroke="#0D5C54"
              strokeWidth="1.2"
            />
            <circle
              cx="100"
              cy="100"
              r="52"
              stroke="#C48422"
              strokeOpacity="0.55"
              strokeWidth="0.95"
              strokeDasharray="2 3"
            />
          </svg>
        </div>

        {/* Plane 3 (Mid Front Z-layer): 16-Petal Kundal Filigree Halo */}
        <div
          className="absolute inset-11 flex items-center justify-center"
          style={{ transform: 'translateZ(26px)' }}
        >
          <svg viewBox="0 0 160 160" className="w-full h-full opacity-75" fill="none">
            {[0, 45, 90, 135].map((deg) => (
              <ellipse
                key={deg}
                cx="80"
                cy="80"
                rx="58"
                ry="22"
                transform={`rotate(${deg} 80 80)`}
                stroke="#0D5C54"
                strokeOpacity="0.32"
                strokeWidth="0.9"
              />
            ))}
            <circle cx="80" cy="80" r="32" stroke="#F5C15C" strokeWidth="1.1" strokeOpacity="0.6" />
          </svg>
        </div>

        {/* Plane 4 (Front Z-layer): Faceted Water-Spring Crystal ("Чашмаи Ҳаёт") */}
        <div
          className="absolute inset-16 sm:inset-20 flex items-center justify-center"
          style={{ transform: 'translateZ(46px)' }}
        >
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md" fill="none">
            <defs>
              <linearGradient id="chashmaCrystal" x1="15%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.38" />
                <stop offset="50%" stopColor="#0D5C54" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#C48422" stopOpacity="0.42" />
              </linearGradient>
            </defs>
            {/* Beveled 8-facet spring crystal */}
            <path
              d="M60 8 L76 44 L112 60 L76 76 L60 112 L44 76 L8 60 L44 44 Z"
              fill="url(#chashmaCrystal)"
              stroke="#C48422"
              strokeWidth="1.6"
            />
            <path
              d="M60 18 L70 50 L102 60 L70 70 L60 102 L50 70 L18 60 L50 50 Z"
              stroke="#F5C15C"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />
            {/* Inner emerald & gold spring water droplet ("Чашма") */}
            <path
              d="M60 32 C68 45, 76 54, 76 64 C76 73, 69 80, 60 80 C51 80, 44 73, 44 64 C44 54, 52 45, 60 32 Z"
              fill="#0D5C54"
              fillOpacity="0.32"
              stroke="#0D5C54"
              strokeWidth="1.35"
            />
            <path
              d="M54 57 C54 64, 57 69, 60 72"
              stroke="#FFFFFF"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="60" cy="63" r="4.8" fill="#C48422" />
            <circle cx="60" cy="63" r="2" fill="#FFFBEB" />
          </svg>
        </div>
      </div>
    </div>
  );
};

/**
 * Scroll-triggered subtle 3D entrance wrapper.
 * Immediate fallback ensures content is always visible if reduced-motion/data-saver or no IO.
 */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  disabled?: boolean;
}> = ({ children, className = '', delayMs = 0, disabled = false }) => {
  const reducedMotion = usePrefersReducedMotion();
  const skip = disabled || reducedMotion;
  const [revealed, setRevealed] = useState<boolean>(skip);
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (skip) {
      setRevealed(true);
      return;
    }
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }
    const node = elRef.current;
    if (!node) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [skip]);

  if (skip) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={elRef}
      data-revealed={revealed ? 'true' : 'false'}
      style={{ transitionDelay: `${Math.min(delayMs, 320)}ms` }}
      className={`reveal-3d ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Interactive 3D perspective tilt card with dynamic moving specular light sheen.
 * Cleanly adapts on coarse touchscreens (no jitter during vertical scroll).
 */
export const TiltCard3D: React.FC<{
  children: React.ReactNode;
  className?: string;
  glowTone?: 'emerald' | 'gold' | 'crimson';
  maxTilt?: number;
  disabled?: boolean;
}> = ({ children, className = '', glowTone = 'emerald', maxTilt = 5.5, disabled = false }) => {
  const reducedMotion = usePrefersReducedMotion();
  const skip = disabled || reducedMotion;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const glowColor =
    glowTone === 'gold'
      ? 'rgba(196, 132, 34, 0.16)'
      : glowTone === 'crimson'
        ? 'rgba(158, 42, 43, 0.13)'
        : 'rgba(13, 92, 84, 0.14)';

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (skip || e.pointerType === 'touch') return;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * (maxTilt * 2);
      const ry = (px - 0.5) * (maxTilt * 2);

      el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`;

      if (glareRef.current) {
        glareRef.current.style.opacity = '1';
        glareRef.current.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glowColor}, transparent 70%)`;
      }
    },
    [skip, maxTilt, glowColor]
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (el) {
      el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  }, []);

  if (skip) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition:
          'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 260ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
      }}
      className={`relative hover:shadow-[0_18px_38px_-14px_rgba(13,92,84,0.18)] ${className}`}
    >
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200 z-10"
      />
      {children}
    </div>
  );
};

/**
 * Scroll-triggered count-up animation for KPIs, beneficiary stats, and percentages.
 * Supports values like "2 500+", "2,500+", "1998", "28+", "7/8", "85%".
 */
export const AnimatedCounter: React.FC<{
  value: string;
  className?: string;
  durationMs?: number;
  disabled?: boolean;
}> = ({ value, className = '', durationMs = 950, disabled = false }) => {
  const reducedMotion = usePrefersReducedMotion();
  const skip = disabled || reducedMotion;
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const [displayText, setDisplayText] = useState<string>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplayText(value);
  }, [value]);

  useEffect(() => {
    if (skip) {
      setDisplayText(value);
      return;
    }

    // Parse first numeric cluster (including spaces or commas as thousands separators)
    const match = value.match(/^([^\d]*)(\d[\d\s,]*)(.*)$/);
    if (!match) {
      setDisplayText(value);
      return;
    }

    const prefix = match[1] || '';
    const numRaw = match[2];
    const suffix = match[3] || '';
    const hasSpaceGroup = /\d\s\d/.test(numRaw);
    const hasCommaGroup = /\d,\d/.test(numRaw);
    const target = Number.parseInt(numRaw.replace(/[\s,]/g, ''), 10);

    if (!Number.isFinite(target) || target <= 0) {
      setDisplayText(value);
      return;
    }

    const formatNumber = (n: number): string => {
      if (hasSpaceGroup) {
        return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      }
      if (hasCommaGroup) {
        return n.toLocaleString('en-US');
      }
      return String(n);
    };

    const node = spanRef.current;
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setDisplayText(value);
      return;
    }

    let rafId: number | null = null;
    hasAnimatedRef.current = false;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // easeOutExpo curve for crisp editorial finish
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.round(target * eased);
        setDisplayText(`${prefix}${formatNumber(current)}${suffix}`);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayText(value);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [value, durationMs, skip]);

  return (
    <span ref={spanRef} className={className}>
      {displayText}
    </span>
  );
};

/**
 * Lightweight passive scroll parallax layer for decorative Tajik background lattices.
 */
export const ParallaxLayer: React.FC<{
  children: React.ReactNode;
  speed?: number;
  className?: string;
  disabled?: boolean;
}> = ({ children, speed = 0.08, className = '', disabled = false }) => {
  const reducedMotion = usePrefersReducedMotion();
  const skip = disabled || reducedMotion;
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (skip) {
      if (layerRef.current) {
        layerRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = layerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const elementCenter = rect.top + rect.height * 0.5;
      const delta = (viewportCenter - elementCenter) * speed;
      const clamped = Math.max(-28, Math.min(28, delta));
      el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed, skip]);

  return (
    <div ref={layerRef} className={className}>
      {children}
    </div>
  );
};
