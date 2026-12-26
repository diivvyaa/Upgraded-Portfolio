import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type TouchEvent,
} from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  Compass,
  Cpu,
  Dna,
  Feather,
  Globe,
  Mic,
  Music,
  Palette,
  Shield,
  Sparkles,
  Stethoscope,
  Sun,
  Terminal,
  Trophy,
  Waves,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';

interface IntroPageProps {
  onEnter: () => void;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  vr: number;
  shape: 'circle' | 'diamond' | 'bar' | 'star';
}

interface AmbientStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  phase: number;
}

interface Shockwave {
  id: number;
  x: number;
  y: number;
  color: string;
}

const PALETTE = ['#6E2130', '#B08456', '#8C3546', '#D4AE7A', '#4F1520', '#C7BAA8'];

const FLOATING_NODES = [
  { id: 'ai', label: 'AI & ML', icon: Cpu, x: -37, y: -28, depth: 1.25, delay: '0s', bob: '5.6s', target: 'education', tone: 'wine' },
  { id: 'medicine', label: 'Medicine', icon: Stethoscope, x: 36, y: -29, depth: 1.1, delay: '0.35s', bob: '6.2s', target: 'about', tone: 'ivory' },
  { id: 'writing', label: 'Writing', icon: Feather, x: -42, y: -4, depth: 0.95, delay: '0.6s', bob: '5.2s', target: 'published-work', tone: 'ivory' },
  { id: 'book', label: 'Divya D.', icon: BookOpen, x: 42, y: -3, depth: 1.35, delay: '0.2s', bob: '5.9s', target: 'published-work', tone: 'wine' },
  { id: 'code', label: 'Code', icon: Code2, x: -39, y: 21, depth: 1.15, delay: '0.8s', bob: '6.4s', target: 'skills', tone: 'linen' },
  { id: 'python', label: 'Python · C · Java', icon: Terminal, x: 38, y: 22, depth: 1.0, delay: '0.5s', bob: '5.5s', target: 'skills', tone: 'ivory' },
  { id: 'biology', label: 'PCB Science', icon: Dna, x: -23, y: -39, depth: 0.8, delay: '0.4s', bob: '6.0s', target: 'education', tone: 'linen' },
  { id: 'basketball', label: 'Basketball', icon: Trophy, x: 23, y: -39, depth: 0.9, delay: '0.7s', bob: '5.4s', target: 'achievements', tone: 'ivory' },
  { id: 'taekwondo', label: 'Taekwondo', icon: Shield, x: -27, y: 36, depth: 1.05, delay: '0.15s', bob: '5.9s', target: 'achievements', tone: 'ivory' },
  { id: 'yoga', label: 'Yoga', icon: Sun, x: 0, y: 41, depth: 0.75, delay: '0.9s', bob: '6.7s', target: 'achievements', tone: 'linen' },
  { id: 'mun', label: 'MUN', icon: Globe, x: 27, y: 36, depth: 1.15, delay: '0.55s', bob: '5.6s', target: 'achievements', tone: 'linen' },
  { id: 'music', label: 'Music', icon: Music, x: -11, y: -42, depth: 0.65, delay: '1.1s', bob: '5.1s', target: 'achievements', tone: 'ivory' },
  { id: 'art', label: 'Art', icon: Palette, x: 11, y: -42, depth: 0.7, delay: '1.25s', bob: '6.3s', target: 'achievements', tone: 'wine' },
  { id: 'speaking', label: 'Speaking', icon: Mic, x: -15, y: 41, depth: 0.85, delay: '0.3s', bob: '5.8s', target: 'achievements', tone: 'ivory' },
  { id: 'curiosity', label: 'Curiosity', icon: Compass, x: 15, y: 41, depth: 0.95, delay: '0.75s', bob: '6.1s', target: 'about', tone: 'wine' },
  { id: 'awards', label: 'Stage', icon: Award, x: -45, y: 34, depth: 0.65, delay: '1.0s', bob: '6.4s', target: 'achievements', tone: 'linen' },
  { id: 'swim', label: 'Flow', icon: Waves, x: 45, y: 34, depth: 0.65, delay: '0.65s', bob: '5.7s', target: 'achievements', tone: 'ivory' },
] as const;

const FUN_PROMPTS = [
  'Click anywhere for sparks',
  'Hover the letters in my name',
  'Tap any floating bubble for a burst',
  'Press Fireworks for confetti',
];

function drawStar(
  ctx: CanvasRenderingContext2D,
  r: number
) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    const mid = angle + Math.PI / 4;
    ctx.lineTo(Math.cos(mid) * (r * 0.35), Math.sin(mid) * (r * 0.35));
  }
  ctx.closePath();
  ctx.fill();
}

export function IntroPage({ onEnter }: IntroPageProps) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [leaving, setLeaving] = useState(false);
  const [exitOrigin, setExitOrigin] = useState({ x: 50, y: 50 });
  const [hoveredNode, setHoveredNode] = useState<(typeof FLOATING_NODES)[number] | null>(null);
  const [shockwaves, setShockwaves] = useState<Shockwave[]>([]);
  const [waveTick, setWaveTick] = useState(0);
  const [promptIndex, setPromptIndex] = useState(0);
  const [swipeOffset, setSwipeOffset] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<BurstParticle[]>([]);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const shockIdRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; active: boolean; moved: boolean }>({
    x: 0,
    y: 0,
    active: false,
    moved: false,
  });

  const spawnBurst = useCallback(
    (x: number, y: number, count = 34, spread = 7.5) => {
      const shapes: BurstParticle['shape'][] = ['circle', 'diamond', 'bar', 'star'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 2.2 + Math.random() * spread;
        burstRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 3 + Math.random() * 5.5,
          color: PALETTE[i % PALETTE.length],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.24,
          shape: shapes[i % shapes.length],
        });
      }

      const id = ++shockIdRef.current;
      const color = id % 2 === 0 ? '#6E2130' : '#B08456';
      setShockwaves((prev) => [...prev.slice(-5), { id, x, y, color }]);
      window.setTimeout(() => {
        setShockwaves((prev) => prev.filter((item) => item.id !== id));
      }, 950);
    },
    []
  );

  const triggerFireworks = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnBurst(w * 0.5, h * 0.42, 46, 9.5);
    window.setTimeout(() => spawnBurst(w * 0.24, h * 0.32, 30, 8), 160);
    window.setTimeout(() => spawnBurst(w * 0.76, h * 0.32, 30, 8), 290);
    setWaveTick((prev) => prev + 1);
  }, [spawnBurst]);

  const triggerEnter = useCallback(
    (clientX?: number, clientY?: number) => {
      if (leaving) return;
      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        onEnter();
        return;
      }
      const x = clientX ?? window.innerWidth * 0.5;
      const y = clientY ?? window.innerHeight * 0.5;
      setExitOrigin({
        x: Math.round((x / window.innerWidth) * 100),
        y: Math.round((y / window.innerHeight) * 100),
      });
      spawnBurst(x, y, 52, 10.5);
      setLeaving(true);
      window.setTimeout(() => onEnter(), 860);
    },
    [leaving, onEnter, spawnBurst]
  );

  // Rotate gentle interactive prompt hint
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % FUN_PROMPTS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  // Lock body scroll & keyboard shortcuts
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') triggerEnter();
      if (
        event.key === 'Enter' &&
        (document.activeElement === document.body ||
          document.activeElement === null)
      ) {
        triggerEnter();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [triggerEnter]);

  // Live 60fps interactive constellation, golden dust trail & burst confetti canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: AmbientStar[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(82, Math.max(42, Math.floor((width * height) / 17000)));
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: i % 5 === 0 ? 2.6 : i % 3 === 0 ? 1.8 : 1.15,
        color: i % 4 === 0 ? '#6E2130' : i % 3 === 0 ? '#B08456' : '#9E8F80',
        phase: Math.random() * Math.PI * 2,
      }));
    };

    // Celebratory welcome burst shortly after landing!
    const introTimer = window.setTimeout(() => {
      spawnBurst(width * 0.5, height * 0.46, 38, 8.2);
    }, 520);

    let tick = 0;
    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      const pointer = pointerRef.current;

      // Update & draw constellation stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;

        if (s.x < -12) s.x = width + 12;
        if (s.x > width + 12) s.x = -12;
        if (s.y < -12) s.y = height + 12;
        if (s.y > height + 12) s.y = -12;

        // Gentle magnetic pull near cursor
        if (pointer.active) {
          const dx = pointer.x - s.x;
          const dy = pointer.y - s.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(110, 33, 48, ${(1 - dist / 170) * 0.22})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();

            s.x += (dx / dist) * 0.28;
            s.y += (dy / dist) * 0.28;
          }
        }

        // Connect nearby stars into delicate editorial constellation lines
        for (let j = i + 1; j < stars.length; j++) {
          const other = stars[j];
          const dist = Math.hypot(s.x - other.x, s.y - other.y);
          if (dist < 108) {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(176, 132, 86, ${(1 - dist / 108) * 0.2})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        const twinkle = 0.45 + Math.sin(tick * 2.2 + s.phase) * 0.35;
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (0.85 + twinkle * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Update & draw interactive burst confetti / spark trail
      const bursts = burstRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.085; // graceful gravity
        p.vx *= 0.985;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.52, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.65, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'bar') {
          ctx.fillRect(-p.size * 0.8, -p.size * 0.28, p.size * 1.6, p.size * 0.56);
        } else {
          drawStar(ctx, p.size * 0.95);
        }
        ctx.restore();
      }

      // Cap particle array for crisp 60fps
      if (bursts.length > 320) {
        bursts.splice(0, bursts.length - 320);
      }

      rafId = window.requestAnimationFrame(render);
    };

    try {
      resize();
      window.addEventListener('resize', resize);
      rafId = window.requestAnimationFrame(render);
    } catch {
      window.clearTimeout(introTimer);
      return;
    }

    return () => {
      window.clearTimeout(introTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [spawnBurst]);

  const updatePointerAndTrail = (clientX: number, clientY: number) => {
    const nx = clientX / window.innerWidth - 0.5;
    const ny = clientY / window.innerHeight - 0.5;
    setMouse({ x: nx, y: ny });
    pointerRef.current = { x: clientX, y: clientY, active: true };

    // Spawn delicate golden/wine stardust trail following cursor or finger
    if (Math.random() < 0.72) {
      burstRef.current.push({
        x: clientX + (Math.random() - 0.5) * 6,
        y: clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.4 - Math.random() * 0.9,
        size: 1.8 + Math.random() * 3.1,
        color: Math.random() > 0.45 ? '#B08456' : '#6E2130',
        alpha: 0.78,
        decay: 0.025 + Math.random() * 0.02,
        rotation: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.14,
        shape: Math.random() > 0.5 ? 'star' : 'circle',
      });
    }
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    updatePointerAndTrail(event.clientX, event.clientY);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button, a')) return;
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      active: true,
      moved: false,
    };
    updatePointerAndTrail(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    updatePointerAndTrail(touch.clientX, touch.clientY);

    if (touchStartRef.current.active) {
      const dy = touch.clientY - touchStartRef.current.y;
      if (Math.abs(dy) > 10) {
        touchStartRef.current.moved = true;
      }
      // Smooth elastic feedback as user drags up or down
      const clamped = Math.max(-130, Math.min(85, dy * 0.55));
      setSwipeOffset(clamped);
    }
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    pointerRef.current.active = false;
    const start = touchStartRef.current;
    touchStartRef.current = { x: 0, y: 0, active: false, moved: false };
    const touch = event.changedTouches[0];

    if (start.active && touch) {
      const dy = touch.clientY - start.y;
      setSwipeOffset(0);
      setMouse({ x: 0, y: 0 });

      if (dy < -85) {
        // Swipe UP → burst & open straight to the start of the portfolio
        triggerEnter(touch.clientX, touch.clientY);
      } else if (dy > 75) {
        // Swipe DOWN → playful fireworks burst & letter wave
        triggerFireworks();
      }
    } else {
      setSwipeOffset(0);
      setMouse({ x: 0, y: 0 });
    }
  };

  const handleStageClick = (event: MouseEvent<HTMLDivElement>) => {
    // Only trigger celebratory sparks when clicking open canvas (not buttons)
    const target = event.target as HTMLElement;
    if (target.closest('button, a')) return;
    spawnBurst(event.clientX, event.clientY, 32, 7.2);
    setWaveTick((prev) => prev + 1);
  };

  const [firstName, ...restName] = IDENTITY.name.split(' ');
  const lastName = restName.join(' ');
  const firstLetters = firstName.split('');
  const lastLetters = lastName.split('');

  const stageStyle = {
    '--exit-x': `${exitOrigin.x}%`,
    '--exit-y': `${exitOrigin.y}%`,
    transform: leaving ? undefined : swipeOffset ? `translateY(${swipeOffset}px)` : undefined,
    transition: swipeOffset !== 0 ? 'none' : undefined,
  } as CSSProperties;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive animated welcome page for Divyanshi Dhingra"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        pointerRef.current.active = false;
        touchStartRef.current.active = false;
        setSwipeOffset(0);
        setMouse({ x: 0, y: 0 });
      }}
      onClick={handleStageClick}
      style={stageStyle}
      className={`intro-stage fixed inset-0 z-[80] flex flex-col justify-between overflow-hidden bg-[#FAF6F0] text-[#1C1817] select-none touch-none ${
        leaving ? 'intro-stage-exit' : ''
      }`}
    >
      {/* Ambient shifting wine & brass light blobs */}
      <div
        aria-hidden="true"
        className="intro-glow-blob pointer-events-none absolute -top-28 -left-24 h-[52vw] w-[52vw] max-h-[600px] max-w-[600px] rounded-full bg-[radial-gradient(circle,rgba(110,33,48,0.22),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="intro-glow-blob-alt pointer-events-none absolute -right-24 -bottom-28 h-[52vw] w-[52vw] max-h-[600px] max-w-[600px] rounded-full bg-[radial-gradient(circle,rgba(176,132,86,0.26),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="intro-glow-center pointer-events-none absolute top-1/2 left-1/2 h-[54vmin] w-[54vmin] rounded-full bg-[radial-gradient(circle,rgba(212,174,122,0.2),rgba(110,33,48,0.06)_45%,transparent_72%)] blur-2xl"
      />

      {/* Interactive live constellation + stardust + confetti canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
      />

      {/* Click shockwave rings */}
      {shockwaves.map((sw) => (
        <span
          key={sw.id}
          aria-hidden="true"
          style={{
            left: sw.x,
            top: sw.y,
            borderColor: sw.color,
          }}
          className="intro-shockwave pointer-events-none fixed z-[4] h-16 w-16 rounded-full border-2"
        />
      ))}

      {/* Cinematic 3D spinning astrolabe & compass SVG rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          perspective: '1100px',
          transform: `translate(${mouse.x * -22}px, ${mouse.y * -18}px)`,
        }}
      >
        {/* 3D tilted golden orbital ring */}
        <div
          className="intro-orbit-3d absolute h-[64vmin] w-[64vmin] max-h-[620px] max-w-[620px] rounded-full border border-[#B08456]/40"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#B08456] shadow-[0_0_18px_rgba(176,132,86,0.9)]" />
          <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#6E2130] shadow-[0_0_14px_rgba(110,33,48,0.8)]" />
        </div>

        {/* Counter-tilted wine 3D orbital ring */}
        <div
          className="intro-orbit-3d-alt absolute h-[74vmin] w-[74vmin] max-h-[700px] max-w-[700px] rounded-full border border-dashed border-[#6E2130]/35"
        >
          <span className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-[#6E2130] shadow-[0_0_16px_rgba(110,33,48,0.85)]" />
          <span className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#D4AE7A] shadow-[0_0_12px_rgba(212,174,122,0.9)]" />
        </div>

        {/* Flat precision SVG astrolabe ticks + beam line to hovered bubble */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <g className="intro-ring-cw" style={{ transformOrigin: '50% 50%' }}>
            <circle
              cx="50"
              cy="50"
              r="38.5"
              fill="none"
              stroke="#B08456"
              strokeOpacity="0.32"
              strokeWidth="0.16"
              strokeDasharray="0.45 1.8"
            />
            <circle cx="88.5" cy="50" r="0.7" fill="#6E2130" />
            <circle cx="11.5" cy="50" r="0.6" fill="#B08456" />
          </g>

          <g className="intro-ring-ccw" style={{ transformOrigin: '50% 50%' }}>
            <circle
              cx="50"
              cy="50"
              r="29"
              fill="none"
              stroke="#6E2130"
              strokeOpacity="0.24"
              strokeWidth="0.15"
              strokeDasharray="1.4 1.6"
            />
            <circle cx="50" cy="21" r="0.65" fill="#6E2130" />
            <circle cx="50" cy="79" r="0.55" fill="#B08456" />
          </g>

          <circle
            cx="50"
            cy="50"
            r="19.5"
            fill="none"
            stroke="#DED4C5"
            strokeWidth="0.2"
            className="intro-draw-circle"
          />

          {/* Glowing light beam connecting center to hovered bubble */}
          {hoveredNode && (
            <line
              x1="50"
              y1="50"
              x2={50 + hoveredNode.x}
              y2={50 + hoveredNode.y}
              stroke="#6E2130"
              strokeOpacity="0.4"
              strokeWidth="0.24"
              strokeDasharray="0.9 0.9"
            />
          )}
        </svg>
      </div>

      {/* Ornate editorial corner hairlines */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-4 z-[6] sm:inset-6">
        <span className="absolute top-0 left-0 h-7 w-7 border-t border-l border-[#B08456]/55" />
        <span className="absolute top-0 right-0 h-7 w-7 border-t border-r border-[#B08456]/55" />
        <span className="absolute bottom-0 left-0 h-7 w-7 border-b border-l border-[#B08456]/55" />
        <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-[#B08456]/55" />
      </div>

      {/* Interactive floating interest bubbles with magnetic parallax */}
      <div className="pointer-events-none absolute inset-0 z-[12] overflow-hidden">
        {FLOATING_NODES.map((node, index) => {
          const Icon = node.icon;
          const isHovered = hoveredNode?.id === node.id;
          const toneClass =
            node.tone === 'wine'
              ? 'border-[#581825] bg-[#6E2130] text-[#FAF6F0] shadow-[0_12px_28px_rgba(110,33,48,0.28)]'
              : node.tone === 'linen'
              ? 'border-[#D5C9B9] bg-[#F2EBE1]/95 text-[#6E2130] shadow-[0_10px_22px_rgba(28,24,23,0.1)]'
              : 'border-[#DED4C5] bg-[#FFFDFA]/95 text-[#1C1817] shadow-[0_10px_22px_rgba(28,24,23,0.11)]';

          const style = {
            left: `calc(50% + ${node.x}vw)`,
            top: `calc(50% + ${node.y}vh)`,
            transform: `translate(-50%, -50%) translate(${
              mouse.x * -36 * node.depth
            }px, ${mouse.y * -26 * node.depth}px)`,
            '--pop-delay': `${0.12 + index * 0.048}s`,
            '--bob-dur': node.bob,
            '--bob-delay': node.delay,
          } as CSSProperties;

          return (
            <div
              key={node.id}
              style={style}
              className={`absolute transition-transform duration-300 ease-out ${
                index > 9 ? 'hidden md:block' : 'block'
              } ${isHovered ? 'z-30' : 'z-10'}`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  spawnBurst(e.clientX, e.clientY, 36, 8);
                  setWaveTick((prev) => prev + 1);
                  setHoveredNode(node);
                }}
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                aria-label={`${node.label} spark burst`}
                className={`intro-node-btn pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11.5px] font-medium whitespace-nowrap transition-all duration-200 hover:scale-125 hover:border-[#B08456] hover:shadow-[0_16px_34px_rgba(110,33,48,0.28)] cursor-pointer sm:px-3.5 sm:py-2 sm:text-[12.5px] ${toneClass}`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                    isHovered ? 'rotate-12 scale-115' : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{node.label}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Top controls */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerFireworks();
          }}
          aria-label="Replay golden sparkle burst"
          className="intro-pop group flex h-10 w-10 items-center justify-center rounded-sm bg-[#6E2130] font-serif text-[22px] font-semibold text-[#FAF6F0] ring-1 ring-[#B08456]/55 shadow-[0_8px_22px_rgba(110,33,48,0.26)] transition-transform duration-200 hover:scale-110 hover:rotate-6 cursor-pointer"
        >
          D
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerFireworks();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#B08456]/60 bg-[#FFFDFA]/92 px-3.5 py-1.5 text-[13px] font-medium text-[#6E2130] backdrop-blur-xs hover:border-[#6E2130] hover:bg-[#F2EBE1] transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#B08456]" aria-hidden="true" />
            <span>Fireworks</span>
          </button>

          <button
            type="button"
            onClick={(e) => triggerEnter(e.clientX, e.clientY)}
            className="inline-flex min-h-[40px] items-center border border-[#DED4C5] bg-[#FFFDFA]/92 px-4 py-1.5 text-[13px] font-medium text-[#1C1817] backdrop-blur-xs hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Kinetic 3D-tilting editorial centerpiece */}
      <div
        className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center px-5 text-center transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1100px) rotateX(${mouse.y * -10}deg) rotateY(${
            mouse.x * 12
          }deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <p className="intro-slide-up inline-flex items-center gap-2 text-[12.5px] font-medium tracking-[0.06em] text-[#6E2130]">
          <Sparkles className="h-3.5 w-3.5 text-[#B08456]" aria-hidden="true" />
          <span>
            {hoveredNode
              ? hoveredNode.label
              : IDENTITY.credentials}
          </span>
        </p>

        {/* Letter-by-letter kinetic cascade with bouncy hover type */}
        <h1
          aria-label={IDENTITY.name}
          className="mt-3 font-serif text-[clamp(3.3rem,11vw,7.4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#1C1817] pb-2"
          style={{ perspective: '900px' }}
        >
          <span className="block whitespace-nowrap" aria-hidden="true">
            {firstLetters.map((char, idx) => (
              <span
                key={`first-${idx}-${waveTick}`}
                className={`intro-letter ${waveTick > 0 ? 'is-waving' : ''}`}
                style={
                  {
                    '--letter-delay': `${0.12 + idx * 0.045}s`,
                    '--wave-delay': `${idx * 0.038}s`,
                  } as CSSProperties
                }
              >
                {char}
              </span>
            ))}
          </span>

          {lastName && (
            <span className="block italic whitespace-nowrap pb-[0.18em]" aria-hidden="true">
              {lastLetters.map((char, idx) => (
                <span
                  key={`last-${idx}-${waveTick}`}
                  className={`intro-letter intro-shimmer-text ${
                    waveTick > 0 ? 'is-waving' : ''
                  }`}
                  style={
                    {
                      '--letter-delay': `${0.48 + idx * 0.05}s`,
                      '--wave-delay': `${0.2 + idx * 0.04}s`,
                    } as CSSProperties
                  }
                >
                  {char}
                </span>
              ))}
            </span>
          )}
        </h1>

        {/* Sweeping SVG brass flourish line with center gem */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 18"
          className="mt-2 h-4 w-56 sm:w-72"
        >
          <path
            d="M6 9 H118 M162 9 H274"
            stroke="#B08456"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="intro-draw-line"
          />
          <polygon
            points="140,2 147,9 140,16 133,9"
            fill="#6E2130"
            className="intro-pop"
            style={{ animationDelay: '0.55s' }}
          />
          <circle cx="118" cy="9" r="2" fill="#B08456" className="intro-pop" />
          <circle cx="162" cy="9" r="2" fill="#B08456" className="intro-pop" />
        </svg>

        <p
          className="intro-slide-up mt-3 max-w-[38ch] font-serif text-[clamp(1.2rem,2.7vw,1.65rem)] italic leading-[1.35] text-[#4B433E]"
          style={{ animationDelay: '0.68s' }}
        >
          “{IDENTITY.tagline}”
        </p>

        {/* Primary CTA with foil sheen sweep & pulsing brass glow ring */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerEnter(e.clientX, e.clientY);
          }}
          className="intro-cta-pulse intro-foil-sweep group mt-8 inline-flex min-h-[54px] items-center gap-3 bg-[#6E2130] px-10 py-3.5 text-[15px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] hover:scale-[1.06] transition-all duration-200 cursor-pointer"
        >
          <span>Enter Portfolio</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-2"
            aria-hidden="true"
          />
        </button>

        <p
          key={promptIndex}
          className="animate-phrase-in mt-5 text-[12.5px] font-medium text-[#6C6158]"
        >
          {FUN_PROMPTS[promptIndex]}
        </p>
      </div>

      {/* Quiet bottom bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 pb-6 text-[12px] text-[#6C6158] sm:px-10 sm:pb-7">
        <span className="sm:hidden">Swipe up to enter · Down for fireworks</span>
        <span className="hidden sm:inline">Press Enter or click anywhere for sparks</span>
        <span className="hidden sm:inline">Move cursor to tilt &amp; sparkle</span>
      </div>
    </div>
  );
}
