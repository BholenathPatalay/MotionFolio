import React, { useEffect, useRef, useState, useCallback, useMemo, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════════════════════════
   SVG ICON ATOMS (unchanged)
═══════════════════════════════════════════════════════════════════════ */
const Icons = {
  Monitor: () => (
    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  ),
  Download: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M12 15V3M8 11l4 4 4-4M3 19h18"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  Chat: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  ChevronDown: () => (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M6 9l6 6 6-6"/>
    </svg>
  ),
  MapPin: () => (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Star: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  User: () => (
    <svg width="70" height="70" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  GitHub: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  ),
  LinkedIn: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  Twitter: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Dribbble: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" stroke="white" strokeWidth="1.5" fill="none"/>
    </svg>
  ),
};

/* ═══════════════════════════════════════════════════════════════════════
   CSS – unchanged
═══════════════════════════════════════════════════════════════════════ */
const HERO_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

  .hero-root {
    --acc: #6366f1;
    --acc2: #a78bfa;
    --smooth: cubic-bezier(.16,1,.3,1);
    --spring: cubic-bezier(.175,.885,.32,1.275);
  }
  .hero-root * { box-sizing: border-box; }

  /* ── Gradient headline (continuous loop — stays CSS) ── */
  @keyframes h-gradShift { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }

  /* ── Noise grain (continuous loop — stays CSS) ── */
  @keyframes h-grain { 0%{transform:translate(0,0)} 25%{transform:translate(-2%,-1%)} 50%{transform:translate(1.5%,2%)} 75%{transform:translate(-1%,1.5%)} 100%{transform:translate(2%,-1.5%)} }

  /* ── Scanline sweep (continuous loop — stays CSS) ── */
  @keyframes h-scan { from{transform:translateY(-100%)} to{transform:translateY(200%)} }

  /* ── Glitch effect (pseudo-elements — stays CSS) ── */
  @keyframes h-glitch-r {
    0%,87%,100%{clip-path:inset(0 100% 0 0);transform:none}
    88%{clip-path:inset(18% 0 58% 0);transform:translateX(-5px)}
    90%{clip-path:inset(62% 0 8% 0);transform:translateX(5px)}
    92%{clip-path:inset(35% 0 38% 0);transform:translateX(-3px)}
    94%{clip-path:inset(8% 0 72% 0);transform:translateX(3px)}
    96%{clip-path:inset(0 100% 0 0)}
  }
  @keyframes h-glitch-b {
    0%,87%,100%{clip-path:inset(0 100% 0 0);transform:none}
    88%{clip-path:inset(55% 0 18% 0);transform:translateX(5px)}
    90%{clip-path:inset(22% 0 62% 0);transform:translateX(-5px)}
    92%{clip-path:inset(78% 0 5% 0);transform:translateX(3px)}
    94%{clip-path:inset(12% 0 48% 0);transform:translateX(-3px)}
    96%{clip-path:inset(0 100% 0 0)}
  }

  /* ── Background grid patterns ── */
  .h-grid {
    position:absolute;inset:0;pointer-events:none;
    background-image:linear-gradient(var(--grid-color,rgba(99,102,241,.05)) 1px,transparent 1px),linear-gradient(90deg,var(--grid-color,rgba(99,102,241,.05)) 1px,transparent 1px);
    background-size:44px 44px;
  }
  .h-dots {
    position:absolute;inset:0;pointer-events:none;
    background-image:radial-gradient(var(--grid-color,rgba(99,102,241,.12)) 1px,transparent 1px);
    background-size:28px 28px;
  }
  .h-diag {
    position:absolute;inset:0;pointer-events:none;
    background-image:repeating-linear-gradient(45deg,var(--grid-color,rgba(99,102,241,.05)) 0,var(--grid-color,rgba(99,102,241,.05)) 1px,transparent 0,transparent 50%);
    background-size:20px 20px;
  }
  .h-noise::after {
    content:'';position:absolute;inset:-50%;width:200%;height:200%;pointer-events:none;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size:180px;opacity:.03;animation:h-grain .75s steps(2) infinite;
  }
  .h-scan-line {
    position:absolute;left:0;right:0;height:2px;pointer-events:none;
    background:linear-gradient(90deg,transparent,rgba(99,102,241,.07),transparent);
    animation:h-scan 10s linear infinite;
  }

  /* ── Orbs (GSAP handles animation, CSS handles shape/color) ── */
  .h-orb1 { position:absolute;top:-120px;right:-80px;width:600px;height:600px;border-radius:50%;pointer-events:none; }
  .h-orb2 { position:absolute;bottom:-150px;left:-100px;width:500px;height:500px;border-radius:50%;pointer-events:none; }

  /* ── Eyebrow ── */
  .h-eyebrow { display:inline-flex;align-items:center;gap:10px;margin-bottom:28px; }
  .h-eyebrow-bar { width:32px;height:1.5px;border-radius:2px;flex-shrink:0; }
  .h-eyebrow-text { font-size:11px;font-weight:700;letter-spacing:.28em;text-transform:uppercase; }

  /* ── Split text chars ── */
  .h-char-wrap { display:inline-block;overflow:hidden;vertical-align:bottom; }
  .h-char { display:inline-block; }

  /* ── Gradient headline ── */
  .h-grad-text {
    background:linear-gradient(135deg,var(--acc),var(--acc2),var(--acc));
    background-size:200%;
    -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
    animation:h-gradShift 4s ease-in-out infinite;
  }

  /* ── Typewriter cursor (CSS loop — stays CSS) ── */
  .h-typewriter {
    display:inline-block;border-right:2px solid var(--acc);padding-right:4px;
    white-space:nowrap;overflow:hidden;
  }

  /* ── Glitch layout variant ── */
  .h-glitch { position:relative; }
  .h-glitch::before,.h-glitch::after {
    content:attr(data-text);position:absolute;inset:0;
  }
  .h-glitch::before { color:#ff0040;clip-path:inset(0 0 0 0);animation:h-glitch-r 3.5s steps(1) infinite;opacity:.8; }
  .h-glitch::after  { color:#00d4ff;clip-path:inset(0 0 0 0);animation:h-glitch-b 3.5s steps(1) 0.15s infinite;opacity:.8; }

  /* ── CTA Buttons ── */
  .h-btn-primary {
    display:inline-flex;align-items:center;gap:8px;
    padding:13px 28px;border-radius:100px;font-size:13px;font-weight:600;
    color:#fff;border:none;cursor:pointer;text-decoration:none;
    position:relative;overflow:hidden;
    transition:transform .25s ease,box-shadow .25s ease;
    font-family:inherit;
  }
  .h-btn-primary::before {
    content:'';position:absolute;inset:0;border-radius:inherit;
    background:rgba(255,255,255,.16);
    transform:translateX(-100%) skewX(-18deg);transition:transform .4s ease;
  }
  .h-btn-primary:hover { transform:translateY(-2px); }
  .h-btn-primary:hover::before { transform:translateX(120%) skewX(-18deg); }
  .h-btn-secondary {
    display:inline-flex;align-items:center;gap:8px;
    padding:12px 24px;border-radius:100px;font-size:13px;font-weight:500;
    color:var(--acc);background:transparent;cursor:pointer;text-decoration:none;
    border:1px solid rgba(99,102,241,.35);transition:all .22s ease;
    font-family:inherit;
  }
  .h-btn-secondary:hover { background:rgba(99,102,241,.1);border-color:rgba(99,102,241,.6);transform:translateY(-1px); }

  /* ── Social buttons ── */
  .h-soc {
    width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    cursor:pointer;text-decoration:none;transition:transform .2s ease,background .2s ease,border-color .2s ease;
  }
  .h-soc:hover { transform:scale(1.12) translateY(-2px); }

  /* ── Floating badges ── */
  .h-badge {
    display:inline-flex;align-items:center;gap:7px;
    padding:8px 14px;border-radius:12px;font-size:11.5px;font-weight:500;
    backdrop-filter:blur(12px);white-space:nowrap;
  }
  .h-badge-dot { width:7px;height:7px;border-radius:50%; }

  /* ── Scroll indicator (GSAP handles bob) ── */
  .h-scroll {
    position:absolute;bottom:2rem;left:50%;
    display:flex;flex-direction:column;align-items:center;gap:5px;
    opacity:.35;pointer-events:none;
  }
  .h-scroll span { font-size:9px;letter-spacing:.22em;text-transform:uppercase; }

  /* ── Image frame ── */
  .h-img-frame { position:relative;display:flex;align-items:center;justify-content:center; }
  .h-img-ring {
    position:absolute;inset:-3px;border-radius:50%;padding:3px;
    background:linear-gradient(135deg,var(--acc),var(--acc2),var(--acc));
    background-size:200%;animation:h-gradShift 3.5s ease-in-out infinite;
  }
  .h-img-ring-inner { width:100%;height:100%;border-radius:50%; }
  .h-img-dashed1 { position:absolute;inset:-16px;border-radius:50%;border:1.5px dashed;opacity:.2; }
  .h-img-dashed2 { position:absolute;inset:-28px;border-radius:50%;border:1px dashed;opacity:.1; }
  .h-img-photo {
    position:absolute;inset:0;border-radius:50%;overflow:hidden;
    display:flex;align-items:center;justify-content:center;
  }
  .h-img-sheen {
    position:absolute;inset:0;border-radius:50%;pointer-events:none;
    background:linear-gradient(135deg,rgba(255,255,255,.08) 0%,transparent 55%);
  }

  /* ── Editor ring ── */
  .h-editor-ring { position:absolute;inset:0;pointer-events:none;z-index:99; }
  .h-editor-badge {
    position:absolute;top:10px;left:10px;z-index:100;
    padding:3px 10px;border-radius:100px;font-size:10px;font-weight:700;
    letter-spacing:.15em;text-transform:uppercase;color:#fff;
  }

  /* ── Particles canvas ── */
  .h-particles { position:absolute;inset:0;pointer-events:none; }
`;

let _cssInjected = false;
const injectCSS = () => {
  if (_cssInjected || typeof document === 'undefined') return;
  const el = document.createElement('style');
  el.textContent = HERO_CSS;
  document.head.prepend(el);
  _cssInjected = true;
};

/* ═══════════════════════════════════════════════════════════════════════
   GSAP ENTRANCE CONFIG MAP (merged with per-animation eases)
═══════════════════════════════════════════════════════════════════════ */
const GSAP_ENTRANCE = {
  'fade':        { y: 28,  opacity: 0, ease: 'power3.out' },
  'slide-up':    { y: 64,  opacity: 0, ease: 'power4.out' },
  'slide-down':  { y: -50, opacity: 0, ease: 'power4.out' },
  'slide-left':  { x: -60, opacity: 0, ease: 'power4.out' },
  'slide-right': { x: 60,  opacity: 0, ease: 'power4.out' },
  'zoom':        { scale: 0.85, opacity: 0, ease: 'power3.out' },
  'zoom-out':    { scale: 1.12, opacity: 0, ease: 'power3.out' },
  'bounce':      { y: 72,  opacity: 0, ease: 'bounce.out' },
  'elastic':     { scale: 0.45, opacity: 0, ease: 'elastic.out(1, 0.4)' },
  'blur':        { filter: 'blur(18px)', opacity: 0, ease: 'power4.out' },
  'flip-x':      { rotateX: 72,  opacity: 0, transformPerspective: 700, ease: 'power4.out' },
  'flip-y':      { rotateY: 72,  opacity: 0, transformPerspective: 700, ease: 'power4.out' },
  'rotate':      { rotation: -9, scale: 0.9, opacity: 0, ease: 'back.out(1.2)' },
};

/* ═══════════════════════════════════════════════════════════════════════
   CUSTOM HOOK: ENTRANCE ANIMATION (from first file, enhanced)
═══════════════════════════════════════════════════════════════════════ */
const useEntranceAnimation = ({ ref, animation = {} }) => {
  useLayoutEffect(() => {
    if (!ref.current) return;
    if (animation?.enabled === false) return;

    const animType = animation?.type || 'fade';
    if (animType === 'none' || !GSAP_ENTRANCE[animType]) return;

    const fromVars = { ...GSAP_ENTRANCE[animType] };
    const duration = (animation?.duration ?? 800) / 1000;
    const delay = (animation?.delay ?? 0) / 1000;
    const ease = animation?.ease || fromVars.ease;

    // Create animation inside GSAP context for proper cleanup
    const ctx = gsap.context(() => {
      const tl = gsap.from(ref.current, {
        ...fromVars,
        duration,
        delay,
        ease,
        clearProps: 'all',
      });

      if (animation?.scrollTrigger?.enabled) {
        ScrollTrigger.create({
          trigger: ref.current,
          start: animation.scrollTrigger.start || 'top 90%',
          end: animation.scrollTrigger.end,
          scrub: animation.scrollTrigger.scrub,
          markers: animation.scrollTrigger.markers,
          animation: tl,
          once: true,
        });
      }
    }, ref);

    return () => ctx.revert();
  }, [animation]); // only depend on animation prop
};

/* ═══════════════════════════════════════════════════════════════════════
   OTHER HOOKS (unchanged)
═══════════════════════════════════════════════════════════════════════ */
const useTypewriter = (words = [], active = true, speed = 80) => {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!active || !words.length) return;
    const word = words[wordIdx] || '';
    const delay = deleting ? speed * 0.6 : charIdx === word.length ? 1800 : speed;

    timerRef.current = setTimeout(() => {
      if (!deleting) {
        setDisplay(word.slice(0, charIdx + 1));
        if (charIdx + 1 === word.length) setDeleting(true);
        else setCharIdx((c) => c + 1);
      } else {
        setDisplay(word.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx((i) => (i + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, delay);

    return () => clearTimeout(timerRef.current);
  }, [active, words, wordIdx, charIdx, deleting, speed]);

  return display;
};

const useParticles = (canvasRef, accent, active) => {
  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const R = parseInt(accent.slice(1, 3), 16);
    const G = parseInt(accent.slice(3, 5), 16);
    const B = parseInt(accent.slice(5, 7), 16);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${R},${G},${B},${p.alpha})`; ctx.fill();
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 100) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${R},${G},${B},${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5; ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [active, accent, canvasRef]);
};

/* ═══════════════════════════════════════════════════════════════════════
   SUB-COMPONENTS (unchanged)
═══════════════════════════════════════════════════════════════════════ */
const SplitHeadline = ({
  text = '',
  delay = 0,
  style = {},
  italic = false,
  gradientColor = null,
  duration = 0.68,
  stagger = 0.026,
  ease = 'power4.out'
}) => {
  const chars = useMemo(() => [...text], [text]);
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current.querySelectorAll('.h-char'), {
        y: 60,
        opacity: 0,
        skewY: 4,
        stagger,
        delay: delay / 1000,
        duration,
        ease,
        clearProps: 'transform,opacity,skewY',
      });
    }, containerRef);
    return () => ctx.revert();
  }, [text, delay, duration, stagger, ease]);

  const baseStyle = {
    display: 'block',
    fontFamily: style.fontFamily || "'Playfair Display', Georgia, serif",
    lineHeight: 0.92,
    ...style,
    ...(italic ? { fontStyle: 'italic' } : {}),
  };

  return (
    <span ref={containerRef} style={baseStyle}>
      {chars.map((ch, i) => (
        <span key={i} className="h-char-wrap">
          <span
            className={`h-char${gradientColor ? ' h-grad-text' : ''}`}
            style={{
              display: 'inline-block',
              whiteSpace: ch === ' ' ? 'pre' : undefined,
            }}
          >
            {ch === ' ' ? ' ' : ch}
          </span>
        </span>
      ))}
    </span>
  );
};

const WordReveal = ({
  text = '',
  delay = 0,
  style = {},
  duration = 0.55,
  stagger = 0.035,
  ease = 'power3.out'
}) => {
  const words = useMemo(() => text.split(' '), [text]);
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current.querySelectorAll('.h-word'), {
        y: 20,
        opacity: 0,
        stagger,
        delay: delay / 1000,
        duration,
        ease,
        clearProps: 'transform,opacity',
      });
    }, containerRef);
    return () => ctx.revert();
  }, [text, delay, duration, stagger, ease]);

  return (
    <p ref={containerRef} style={style}>
      {words.map((w, i) => (
        <span key={i} className="h-char-wrap">
          <span className="h-word" style={{ display: 'inline-block' }}>{w}</span>
          {' '}
        </span>
      ))}
    </p>
  );
};

const SocialRow = ({ content, accentColor, delay, justify = 'center' }) => {
  const rowRef = useRef(null);
  const socials = [
    { key: 'github',   Icon: Icons.GitHub,   color: '#e2e8f0', href: content.github },
    { key: 'linkedin', Icon: Icons.LinkedIn,  color: '#0A66C2', href: content.linkedin },
    { key: 'twitter',  Icon: Icons.Twitter,   color: '#1D9BF0', href: content.twitter },
    { key: 'dribbble', Icon: Icons.Dribbble,  color: '#ea4c89', href: content.dribbble },
  ].filter((s) => s.href);

  useLayoutEffect(() => {
    if (!rowRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(rowRef.current.children, {
        y: 20,
        opacity: 0,
        scale: 0.8,
        stagger: 0.08,
        delay: delay / 1000,
        duration: 0.5,
        ease: 'back.out(1.5)',
        clearProps: 'transform,opacity',
      });
    }, rowRef);
    return () => ctx.revert();
  }, [delay]);

  if (!socials.length) return null;
  return (
    <div ref={rowRef} style={{ display: 'flex', gap: '10px', justifyContent: justify, marginTop: '1.5rem' }}>
      {socials.map(({ key, Icon, color, href }) => (
        <a
          key={key} href={href} target="_blank" rel="noopener noreferrer"
          className="h-soc"
          style={{ background: `${color}12`, border: `1px solid ${color}25`, color }}
          onMouseEnter={(e) => { e.currentTarget.style.background = `${color}22`; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = `${color}12`; }}
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
  );
};

const BadgeRow = ({ accentColor, delay, justify = 'center' }) => {
  const rowRef = useRef(null);

  useLayoutEffect(() => {
    if (!rowRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(rowRef.current.children, {
        y: 12,
        opacity: 0,
        scale: 0.9,
        stagger: 0.1,
        delay: delay / 1000,
        duration: 0.6,
        ease: 'back.out(1.5)',
        clearProps: 'transform,opacity',
      });
    }, rowRef);
    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={rowRef} style={{ display: 'flex', gap: '10px', justifyContent: justify, flexWrap: 'wrap', marginTop: '1.75rem' }}>
      {[
        { dot: true, text: 'Available for work' },
        { Icon: Icons.Star, text: 'Top Rated' },
        { Icon: Icons.MapPin, text: 'Hyderabad' },
      ].map(({ dot, Icon, text }, i) => (
        <div key={i} className="h-badge"
          style={{ background: 'rgba(15,20,40,.85)', border: `1px solid ${accentColor}28`, color: '#94a3b8' }}
        >
          {dot && <span className="h-badge-dot" style={{ background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />}
          {Icon && <span style={{ color: accentColor }}><Icon /></span>}
          {text}
        </div>
      ))}
    </div>
  );
};

const ImageFrame = ({ src, accentColor, size = 280 }) => {
  const frameRef  = useRef(null);
  const orb1Ref   = useRef(null);
  const orb2Ref   = useRef(null);
  const ring1Ref  = useRef(null);
  const ring2Ref  = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Float bob
      gsap.to(frameRef.current, {
        y: -14,
        duration: 6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Ambient orb 1 pulse
      gsap.to(orb1Ref.current, {
        opacity: 0.55,
        scale: 1.12,
        duration: 7,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Ambient orb 2 pulse (offset)
      gsap.to(orb2Ref.current, {
        opacity: 0.35,
        scale: 1.08,
        duration: 9,
        delay: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Outer dashed ring — clockwise spin
      gsap.to(ring1Ref.current, {
        rotation: 360,
        duration: 24,
        ease: 'none',
        repeat: -1,
        transformOrigin: '50% 50%',
      });

      // Inner dashed ring — counter-clockwise spin
      gsap.to(ring2Ref.current, {
        rotation: -360,
        duration: 36,
        ease: 'none',
        repeat: -1,
        transformOrigin: '50% 50%',
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={frameRef} className="h-img-frame" style={{ width: size, height: size, flexShrink: 0 }}>
      {/* Ambient glow orbs */}
      <div ref={orb1Ref} style={{
        position: 'absolute', top: '-24px', right: '-20px',
        width: 140, height: 140, borderRadius: '50%',
        background: `radial-gradient(circle,${accentColor}22,transparent 70%)`,
        opacity: 0.3, pointerEvents: 'none',
      }} />
      <div ref={orb2Ref} style={{
        position: 'absolute', bottom: '-18px', left: '-18px',
        width: 100, height: 100, borderRadius: '50%',
        background: `radial-gradient(circle,${accentColor}15,transparent 70%)`,
        opacity: 0.18, pointerEvents: 'none',
      }} />
      {/* Dashed rings */}
      <div ref={ring1Ref} className="h-img-dashed1" style={{ borderColor: accentColor }} />
      <div ref={ring2Ref} className="h-img-dashed2" style={{ borderColor: accentColor }} />
      {/* Spinning gradient ring */}
      <div className="h-img-ring" style={{ '--acc': accentColor, '--acc2': '#a78bfa' }}>
        <div className="h-img-ring-inner" style={{ background: '#060912' }} />
      </div>
      {/* Photo / placeholder */}
      <div className="h-img-photo">
        {src ? (
          <img src={src} alt="Hero"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', filter: 'contrast(1.05) saturate(1.1)' }}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `linear-gradient(135deg,${accentColor}18,${accentColor}06)`,
          }}>
            <span style={{ color: `${accentColor}55` }}><Icons.User /></span>
          </div>
        )}
        <div className="h-img-sheen" />
      </div>
    </div>
  );
};

const CTARow = ({ content, accentColor, delay, justify = 'center' }) => {
  const rowRef = useRef(null);

  useLayoutEffect(() => {
    if (!rowRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(rowRef.current.children, {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        delay: delay / 1000,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rowRef);
    return () => ctx.revert();
  }, [delay]);

  const btnStyle = {
    background: `linear-gradient(135deg,${accentColor},${accentColor}cc)`,
    boxShadow: `0 12px 32px ${accentColor}40`,
  };
  return (
    <div ref={rowRef} style={{ display: 'flex', gap: '12px', justifyContent: justify, flexWrap: 'wrap', marginTop: '2rem' }}>
      {content.ctaText && (
        <a href={content.ctaUrl || '#'} className="h-btn-primary" style={btnStyle}>
          <Icons.Monitor />{content.ctaText}
        </a>
      )}
      {content.cta2Text && (
        <a href={content.cta2Url || '#'} className="h-btn-secondary"
          style={{ color: accentColor, borderColor: `${accentColor}40` }}>
          <Icons.Download />{content.cta2Text}
        </a>
      )}
      {!content.ctaText && !content.cta2Text && (
        <>
          <a href="#projects" className="h-btn-primary" style={btnStyle}><Icons.Monitor />View My Work</a>
          <a href="#contact" className="h-btn-secondary"
            style={{ color: accentColor, borderColor: `${accentColor}40` }}><Icons.Chat />Contact Me</a>
        </>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   LAYOUT VARIANTS (unchanged)
═══════════════════════════════════════════════════════════════════════ */
const StackedLayout = ({ content, styles, accentColor, textColor, textAnim, fontFamilyHeadline, fontFamilyBody }) => {
  const eyebrowRef  = useRef(null);
  const dividerRef  = useRef(null);
  const hlSize = {
    'text-4xl':'2.25rem','text-5xl':'3rem','text-6xl':'3.75rem','text-7xl':'4.5rem','text-8xl':'6rem',
  }[styles?.headlineSize] || '3.75rem';

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (eyebrowRef.current) {
        gsap.from(eyebrowRef.current, { y: 20, opacity: 0, duration: 0.6, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' });
      }
      if (dividerRef.current) {
        gsap.from(dividerRef.current, { scaleX: 0, opacity: 0, duration: 1, delay: 0.7, ease: 'power4.out', transformOrigin: 'center', clearProps: 'transform,opacity' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
      {content.subtitle && (
        <div ref={eyebrowRef} className="h-eyebrow" style={{ justifyContent: 'center', opacity: 0 }}>
          <div className="h-eyebrow-bar" style={{ background: `linear-gradient(90deg,${accentColor},${accentColor}80)`, boxShadow: `0 0 10px ${accentColor}60` }} />
          <span className="h-eyebrow-text" style={{ color: accentColor }}>{content.subtitle}</span>
          <div className="h-eyebrow-bar" style={{ background: `linear-gradient(270deg,${accentColor},${accentColor}80)` }} />
        </div>
      )}
      <div style={{ marginBottom: 8 }}>
        <SplitHeadline
          text={content.title || 'Hello World'}
          delay={200}
          duration={textAnim.duration}
          stagger={textAnim.stagger}
          ease={textAnim.ease}
          style={{ fontSize: hlSize, fontWeight: 900, color: textColor, marginBottom: '.06em', fontFamily: fontFamilyHeadline }}
        />
        {content.tagline && (
          <SplitHeadline
            text={content.tagline}
            delay={400}
            italic
            gradientColor={accentColor}
            duration={textAnim.duration}
            stagger={textAnim.stagger}
            ease={textAnim.ease}
            style={{ fontSize: hlSize, fontWeight: 700, '--acc': accentColor, '--acc2': '#a78bfa', fontFamily: fontFamilyHeadline }}
          />
        )}
      </div>
      <div ref={dividerRef} style={{
        height: 1, maxWidth: 240, margin: '1.5rem auto',
        background: `linear-gradient(90deg,transparent,${accentColor},transparent)`,
        opacity: 0,
      }} />
      {content.description && (
        <WordReveal
          text={content.description}
          delay={750}
          duration={textAnim.duration}
          stagger={textAnim.stagger}
          ease={textAnim.ease}
          style={{ fontSize: '1.1rem', lineHeight: 1.85, color: textColor, opacity: .72, maxWidth: 580, margin: '0 auto', fontFamily: fontFamilyBody }}
        />
      )}
      <CTARow content={content} accentColor={accentColor} delay={950} />
      {content.showSocial && <SocialRow content={content} accentColor={accentColor} delay={1100} />}
      <BadgeRow accentColor={accentColor} delay={1250} />
    </div>
  );
};

const SplitLayout = ({ content, styles, accentColor, textColor, textAnim, fontFamilyHeadline, fontFamilyBody }) => {
  const eyebrowRef = useRef(null);
  const imageRef   = useRef(null);
  const hlSize = {
    'text-4xl':'2.5rem','text-5xl':'3.5rem','text-6xl':'4.5rem','text-7xl':'5.5rem','text-8xl':'7rem',
  }[styles?.headlineSize] || '4.5rem';

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (eyebrowRef.current) {
        gsap.from(eyebrowRef.current, { x: -30, opacity: 0, duration: 0.6, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' });
      }
      if (imageRef.current) {
        gsap.from(imageRef.current, { x: 60, opacity: 0, duration: 0.9, delay: 0.2, ease: 'power4.out', clearProps: 'transform,opacity' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 420px', gap: '5rem', alignItems: 'center', position: 'relative', zIndex: 2 }}>
      <div>
        {content.subtitle && (
          <div ref={eyebrowRef} className="h-eyebrow" style={{ opacity: 0 }}>
            <div className="h-eyebrow-bar" style={{ background: `linear-gradient(90deg,${accentColor},${accentColor}80)`, boxShadow: `0 0 10px ${accentColor}60` }} />
            <span className="h-eyebrow-text" style={{ color: accentColor }}>{content.subtitle}</span>
          </div>
        )}
        <SplitHeadline
          text={content.title || 'Hello World'}
          delay={180}
          duration={textAnim.duration}
          stagger={textAnim.stagger}
          ease={textAnim.ease}
          style={{ fontSize: hlSize, fontWeight: 900, color: textColor, marginBottom: '.06em', fontFamily: fontFamilyHeadline }}
        />
        {content.tagline && (
          <SplitHeadline
            text={content.tagline}
            delay={350}
            italic
            gradientColor={accentColor}
            duration={textAnim.duration}
            stagger={textAnim.stagger}
            ease={textAnim.ease}
            style={{ fontSize: hlSize, fontWeight: 700, '--acc': accentColor, '--acc2': '#a78bfa', fontFamily: fontFamilyHeadline }}
          />
        )}
        {content.description && (
          <WordReveal
            text={content.description}
            delay={580}
            duration={textAnim.duration}
            stagger={textAnim.stagger}
            ease={textAnim.ease}
            style={{ fontSize: '1.05rem', lineHeight: 1.85, color: textColor, opacity: .72, marginTop: '1.25rem', fontFamily: fontFamilyBody }}
          />
        )}
        <CTARow content={content} accentColor={accentColor} delay={800} justify="flex-start" />
        {content.showSocial && <SocialRow content={content} accentColor={accentColor} delay={950} justify="flex-start" />}
      </div>
      <div ref={imageRef} style={{ display: 'flex', justifyContent: 'center', opacity: 0 }}>
        <ImageFrame src={content.image} accentColor={accentColor} size={300} />
      </div>
    </div>
  );
};

const TypewriterLayout = React.memo(({ content, styles, accentColor, textColor, textAnim, fontFamilyHeadline, fontFamilyBody }) => {
  const typeRef = useRef(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const roles = useMemo(() => {
    if (content.typewriterWords?.length) return content.typewriterWords;
    return ['Full Stack Developer', 'MERN Expert', 'WebRTC Engineer', 'AI Integrator', 'Open to Work ✦'];
  }, [content.typewriterWords]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const display = useTypewriter(roles, true, content.typewriterSpeed || 80, isVisible);
  const hlSize = {
    'text-4xl':'2.25rem','text-5xl':'3rem','text-6xl':'3.75rem','text-7xl':'4.5rem',
  }[styles?.headlineSize] || '3.75rem';

  useLayoutEffect(() => {
    if (!typeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(typeRef.current, { opacity: 0, y: 10, duration: 0.5, delay: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' });
    }, typeRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
      <SplitHeadline
        text={content.title || 'Hello, World!'}
        delay={150}
        duration={textAnim.duration}
        stagger={textAnim.stagger}
        ease={textAnim.ease}
        style={{ fontSize: hlSize, fontWeight: 900, color: textColor, marginBottom: '.05em', textAlign: 'center', fontFamily: fontFamilyHeadline }}
      />
      <div ref={typeRef} style={{
        fontSize: '1.35rem', fontWeight: 600, color: accentColor,
        height: '2.4rem', margin: '.5rem 0 1.2rem', overflow: 'hidden', opacity: 0,
      }}>
        <span className="h-typewriter" style={{ borderRightColor: accentColor, fontFamily: fontFamilyBody }}>
          {display}
        </span>
      </div>
      {content.description && (
        <WordReveal
          text={content.description}
          delay={700}
          duration={textAnim.duration}
          stagger={textAnim.stagger}
          ease={textAnim.ease}
          style={{ fontSize: '1.05rem', lineHeight: 1.8, color: textColor, opacity: .7, maxWidth: 560, margin: '0 auto', fontFamily: fontFamilyBody }}
        />
      )}
      <CTARow content={content} accentColor={accentColor} delay={900} />
      {content.showSocial && <SocialRow content={content} accentColor={accentColor} delay={1050} />}
    </div>
  );
});

const GlitchLayout = ({ content, styles, accentColor, textColor, textAnim, fontFamilyHeadline, fontFamilyBody }) => {
  const titleRef   = useRef(null);
  const subtitleRef = useRef(null);
  const hlSize = {
    'text-4xl':'3rem','text-5xl':'4.5rem','text-6xl':'5.5rem','text-7xl':'7rem','text-8xl':'9rem',
  }[styles?.headlineSize] || '5.5rem';

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.from(titleRef.current, { scale: 0.85, opacity: 0, duration: 0.8, delay: 0.1, ease: 'power4.out', clearProps: 'transform,opacity' });
      }
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, { y: 20, opacity: 0, duration: 0.6, delay: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
      <div ref={titleRef}
        className="h-glitch" data-text={content.title || 'YOUR NAME'}
        style={{
          letterSpacing: '-.02em', userSelect: 'none',
          opacity: 0, marginBottom: '1.25rem', fontFamily: fontFamilyHeadline
        }}

      >
        {content.title || 'YOUR NAME'}
      </div>
      {content.subtitle && (
        <div ref={subtitleRef} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
          marginBottom: '1.5rem', opacity: 0,
        }}>
          <span style={{ height: 1, width: 40, background: `linear-gradient(90deg,transparent,${accentColor})` }} />
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '.28em', textTransform: 'uppercase', color: accentColor }}>
            {content.subtitle}
          </span>
          <span style={{ height: 1, width: 40, background: `linear-gradient(270deg,transparent,${accentColor})` }} />
        </div>
      )}
      {content.description && (
        <WordReveal
          text={content.description}
          delay={800}
          duration={textAnim.duration}
          stagger={textAnim.stagger}
          ease={textAnim.ease}
          style={{ fontSize: '1.05rem', lineHeight: 1.8, color: textColor, opacity: .65, maxWidth: 560, margin: '0 auto', fontFamily: fontFamilyBody }}
        />
      )}
      <CTARow content={content} accentColor={accentColor} delay={950} />
      {content.showSocial && <SocialRow content={content} accentColor={accentColor} delay={1100} />}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   BACKGROUND FX (unchanged)
═══════════════════════════════════════════════════════════════════════ */
const BackgroundFX = ({ bgColor, accentColor, pattern, animated, particles }) => {
  const canvasRef = useRef(null);
  const orb1Ref   = useRef(null);
  const orb2Ref   = useRef(null);
  const gradRef   = useRef(null);
  useParticles(canvasRef, accentColor, particles);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Ambient orbs pulse
      if (orb1Ref.current) {
        gsap.to(orb1Ref.current, { opacity: 0.55, scale: 1.12, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      }
      if (orb2Ref.current) {
        gsap.to(orb2Ref.current, { opacity: 0.35, scale: 1.08, duration: 9, delay: 2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Animated gradient background (optional) */}
      {animated && (
        <div ref={gradRef} style={{
          background: `linear-gradient(270deg,${bgColor},${accentColor}10,${bgColor})`,
          backgroundSize: '400% 400%',
          animation: 'h-gradShift 12s ease infinite',
          position: 'absolute', inset: 0,
        }} />
      )}

      {/* Pattern layer */}
      {pattern === 'grid'     && <div className="h-grid"  style={{ '--grid-color': `${accentColor}08` }} />}
      {pattern === 'dots'     && <div className="h-dots"  style={{ '--grid-color': `${accentColor}14` }} />}
      {pattern === 'diagonal' && <div className="h-diag"  style={{ '--grid-color': `${accentColor}06` }} />}

      {/* Ambient orbs */}
      <div ref={orb1Ref} className="h-orb1"
        style={{ background: `radial-gradient(circle,${accentColor}1c 0%,transparent 70%)`, opacity: 0.3 }} />
      <div ref={orb2Ref} className="h-orb2"
        style={{ background: `radial-gradient(circle,${accentColor}12 0%,transparent 70%)`, opacity: 0.18 }} />

      {/* Noise grain */}
      <div className="h-noise" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }} />

      {/* Scanline */}
      <div className="h-scan-line" />

      {/* Gradient vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at top right,${accentColor}0e 0%,transparent 60%),radial-gradient(ellipse at bottom left,${accentColor}08 0%,transparent 55%)`,
      }} />

      {/* Particles canvas */}
      {particles && <canvas ref={canvasRef} className="h-particles" />}
    </>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN EXPORT – Hero Component (with merged entrance animation)
═══════════════════════════════════════════════════════════════════════ */
const Hero = ({ content = {}, styles = {}, isEditing = false, animation = {} }) => {
  const {
    fontFamilyHeadline = "'Playfair Display', serif",
    fontFamilyBody = "'DM Sans', sans-serif",
    fontSizeScale = 1
  } = styles;

  injectCSS();

  const sectionRef  = useRef(null);
  const scrollBarRef = useRef(null);
  const scrollIndRef = useRef(null);

  // --- Use the unified entrance animation hook (memoized to prevent restarts on typewriter updates) ---
  const memoizedAnimation = useMemo(() => ({
    enabled: animation?.enabled ?? true,
    type: animation?.type || 'fade',
    duration: animation?.duration ?? 800,
    delay: animation?.delay ?? 0,
    ease: animation?.ease,
    scrollTrigger: animation?.scrollTrigger,
  }), [
    animation?.enabled,
    animation?.type,
    animation?.duration,
    animation?.delay,
    animation?.ease,
    JSON.stringify(animation?.scrollTrigger)
  ]);

  useEntranceAnimation({
    ref: sectionRef,
    animation: memoizedAnimation,
  });

  // Scroll progress bar (unchanged)
  useLayoutEffect(() => {
    if (!scrollBarRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(scrollBarRef.current, {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  // Scroll indicator bob (unchanged)
  useLayoutEffect(() => {
    if (!scrollIndRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(scrollIndRef.current, {
        y: 7,
        duration: 2.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  // Refresh ScrollTrigger after all animations are set up
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  const accentColor  = styles?.accentColor  || '#6366f1';
  const bgColor      = styles?.bgColor      || '#060912';
  const textColor    = styles?.textColor    || '#f1f5f9';
  const minHeight    = styles?.minHeight    || '100vh';
  const bgPattern    = styles?.bgPattern    || 'dots';
  const animatedBg   = styles?.animatedBg   || false;
  const hasParticles = styles?.particles    || false;
  const layout       = styles?.layout       || 'stacked';

  const padMap = {
    'p-8':'2rem 1.5rem','p-12':'3rem 1.5rem','p-16':'4rem 1.5rem',
    'p-20':'5rem 1.5rem','p-24':'6rem 1.5rem',
  };
  const padding = padMap[styles?.padding] || '5rem 1.5rem';

  // Text animation settings
  const textAnim = {
    type: content.textAnimation || 'char',
    duration: content.textAnimationDuration ?? 0.68,
    stagger: content.textAnimationStagger ?? 0.026,
    ease: content.textAnimationEase || 'power4.out',
  };

  const layoutMap = {
    stacked:    <StackedLayout    content={content} styles={styles} accentColor={accentColor} textColor={textColor} textAnim={textAnim} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
    split:      <SplitLayout     content={content} styles={styles} accentColor={accentColor} textColor={textColor} textAnim={textAnim} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
    typewriter: <TypewriterLayout content={content} styles={styles} accentColor={accentColor} textColor={textColor} textAnim={textAnim} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
    overlay:    <GlitchLayout    content={content} styles={styles} accentColor={accentColor} textColor={textColor} textAnim={textAnim} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
  };

  return (
    <section
      ref={sectionRef}
      id={content.anchorId || 'hero'}
      className="hero-root"
      style={{
        position: 'relative', minHeight, display: 'flex', alignItems: 'center',
        overflow: 'hidden', padding, backgroundColor: bgColor, color: textColor,
        fontFamily: fontFamilyBody,
        fontSize: `${fontSizeScale}rem`,
        '--acc': accentColor, '--acc2': '#a78bfa',
      }}

    >
      <div ref={scrollBarRef} style={{
        position: 'absolute', left: 0, top: 0,
        height: 2, borderRadius: '0 2px 2px 0',
        background: `linear-gradient(90deg,${accentColor},#a78bfa)`,
        width: '100%', scaleX: 0, transformOrigin: 'left center',
        zIndex: 10,
      }} />

      <BackgroundFX bgColor={bgColor} accentColor={accentColor}
        pattern={bgPattern} animated={animatedBg} particles={hasParticles} />

      {isEditing && (
        <>
          <div className="h-editor-ring" style={{ outline: `2px solid ${accentColor}`, outlineOffset: '-2px' }} />
          <div className="h-editor-badge" style={{ background: accentColor }}>Hero</div>
        </>
      )}

      {layoutMap[layout] || layoutMap.stacked}

      {content.showScroll !== false && (
        <div ref={scrollIndRef} className="h-scroll" style={{ color: textColor }}>
          <span>scroll</span>
          <Icons.ChevronDown />
        </div>
      )}
    </section>
  );
};

export default Hero;