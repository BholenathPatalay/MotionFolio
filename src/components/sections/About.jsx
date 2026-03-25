import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════════════════════════
   REAL SVG TECH ICONS  — inline, no external deps
═══════════════════════════════════════════════════════════════════════ */
const Icons = {
  React: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB"/>
      <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" fill="none"/>
      <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" fill="none" transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" fill="none" transform="rotate(120 12 12)"/>
    </svg>
  ),
  Node: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="#68A063" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      <path d="M12 2v20M2 7l10 5M22 7l-10 5" stroke="#68A063" strokeWidth="1" opacity=".5" fill="none"/>
    </svg>
  ),
  MongoDB: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.5 6 7 9 7 12.5a5 5 0 0 0 10 0C17 9 15.5 6 12 2z" fill="#4DB33D"/>
      <path d="M12 3v18" stroke="#1e7b1a" strokeWidth="1.5"/>
    </svg>
  ),
  TypeScript: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6"/>
      <path d="M13 11h4m-2 0v6M6 11h3.5a1.5 1.5 0 0 1 0 3H6v3" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  Express: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 8h13M3 12h8M3 16h5" stroke="#888" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M19 9l3 3-3 3" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  JavaScript: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <rect width="20" height="20" x="2" y="2" rx="2" fill="#F7DF1E"/>
      <path d="M15 11v5a2 2 0 0 1-4 0M9 11v8" stroke="#1a1a1a" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  Socket: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#a78bfa" strokeWidth="1.4"/>
      <path d="M8.5 9.5C10 7 14 7 14 10s-5 3-5 6" stroke="#a78bfa" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      <circle cx="12" cy="17" r="1" fill="#a78bfa"/>
    </svg>
  ),
  Tailwind: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 6C9.6 6 8.1 7.2 7.5 9.6c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.174.668 1.715 1.215C13.313 10.48 14.388 11.6 16.5 11.6c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.174-.668-1.715-1.215C15.188 7.12 14.112 6 12 6z" fill="#06b6d4"/>
      <path d="M7.5 11.6C5.1 11.6 3.6 12.8 3 15.2c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.174.668 1.715 1.215C8.813 16.08 9.888 17.2 12 17.2c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.174-.668-1.715-1.215C10.688 12.72 9.612 11.6 7.5 11.6z" fill="#06b6d4"/>
    </svg>
  ),
  Auth: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.5C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#eb5424" strokeWidth="1.4" fill="none"/>
      <path d="M9 12l2 2 4-4" stroke="#eb5424" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  WebRTC: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M23 7l-7 5 7 5V7z" stroke="#f59e0b" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
      <rect x="1" y="5" width="15" height="14" rx="2" stroke="#f59e0b" strokeWidth="1.4" fill="none"/>
    </svg>
  ),
  Groq: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#f472b6" strokeWidth="1.4"/>
      <path d="M12 8v4l3 3" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <circle cx="12" cy="12" r="2" fill="#f472b6" opacity=".4"/>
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
  Download: ({ size = 15 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 15V3M8 11l4 4 4-4M3 19h18"/>
    </svg>
  ),
  Arrow: ({ size = 13 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  Chat: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  Star: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Vercel: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 22.525H0l12-21.05 12 21.05z"/>
    </svg>
  ),
};

const DEFAULT_TECH = [
  { label: 'React',       icon: 'React',      color: '#61DAFB' },
  { label: 'Node.js',     icon: 'Node',       color: '#68A063' },
  { label: 'MongoDB',     icon: 'MongoDB',    color: '#4DB33D' },
  { label: 'TypeScript',  icon: 'TypeScript', color: '#3178C6' },
  { label: 'TailwindCSS', icon: 'Tailwind',   color: '#06b6d4' },
  { label: 'Socket.io',   icon: 'Socket',     color: '#a78bfa' },
  { label: 'WebRTC',      icon: 'WebRTC',     color: '#f59e0b' },
  { label: 'Auth0 / JWT', icon: 'Auth',       color: '#eb5424' },
];

/* ═══════════════════════════════════════════════════════════════════════
   CSS — master stylesheet, injected once
═══════════════════════════════════════════════════════════════════════ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

  @keyframes about-float  {0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-16px) rotate(2deg)}}
  @keyframes about-floatB {0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  @keyframes about-orb    {0%,100%{opacity:.35;transform:scale(1)}50%{opacity:.6;transform:scale(1.12)}}
  @keyframes about-grad   {0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
  @keyframes about-scan   {from{transform:translateY(-100%)}to{transform:translateY(100%)}}
  @keyframes about-shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
  @keyframes about-rotate {from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
  @keyframes about-rotateR{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
  @keyframes about-borderR{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
  @keyframes about-lineGrow{from{width:0}to{width:100%}}
  @keyframes about-charIn {from{opacity:0;transform:translateY(110%) rotate(6deg)}to{opacity:1;transform:none}}
  @keyframes about-wordIn {from{opacity:0;transform:translateY(100%)}to{opacity:1;transform:none}}
  @keyframes about-slideR {from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
  @keyframes about-slideL {from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
  @keyframes about-scaleIn{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:none}}
  @keyframes about-fadeUp {from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
  @keyframes about-chipIn {from{opacity:0;transform:translateY(14px) scale(.88)}to{opacity:1;transform:none}}
  @keyframes about-count  {from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
  @keyframes about-prog   {from{width:0}to{width:100%}}

  .about-section{position:relative;overflow:hidden;font-family:'DM Sans',sans-serif;}
  .about-section *{box-sizing:border-box;}

  .about-grid{position:absolute;inset:0;pointer-events:none;
    background-image:linear-gradient(rgba(99,102,241,.04) 1px,transparent 1px),
      linear-gradient(90deg,rgba(99,102,241,.04) 1px,transparent 1px);
    background-size:48px 48px;}

  .about-orb1{position:absolute;top:-120px;right:-80px;width:600px;height:600px;border-radius:50%;pointer-events:none;
    background:radial-gradient(circle,var(--about-accent-15,rgba(99,102,241,.15)) 0%,transparent 70%);
    animation:about-orb 7s ease-in-out infinite;}
  .about-orb2{position:absolute;bottom:-150px;left:-100px;width:500px;height:500px;border-radius:50%;pointer-events:none;
    background:radial-gradient(circle,var(--about-accent-10,rgba(99,102,241,.1)) 0%,transparent 70%);
    animation:about-orb 9s ease-in-out infinite reverse;}

  .about-noise{position:absolute;inset:0;opacity:.03;pointer-events:none;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size:180px;}

  .about-scanline{position:absolute;left:0;right:0;height:2px;pointer-events:none;
    background:linear-gradient(90deg,transparent,rgba(99,102,241,.06),transparent);
    animation:about-scan 10s linear infinite;}

  .about-progress{position:absolute;left:0;top:0;height:2px;border-radius:0 2px 2px 0;
    background:linear-gradient(90deg,var(--about-accent),var(--about-accent-light,#a78bfa));
    transition:width .1s linear;}

  .about-editor-ring{position:absolute;inset:0;pointer-events:none;
    border:2px solid var(--about-accent);z-index:99;}
  .about-editor-badge{position:absolute;top:10px;left:10px;z-index:100;
    padding:3px 10px;border-radius:100px;font-size:10px;font-weight:700;letter-spacing:.15em;
    text-transform:uppercase;color:#fff;background:var(--about-accent);}

  .about-split{display:grid;grid-template-columns:1fr 420px;gap:80px;
    align-items:center;max-width:1100px;margin:0 auto;position:relative;z-index:2;}
  @media(max-width:900px){.about-split{grid-template-columns:1fr;gap:48px;}}
  .about-split.reversed{grid-template-columns:420px 1fr;}
  @media(max-width:900px){.about-split.reversed{grid-template-columns:1fr;}}

  .about-centered{max-width:760px;margin:0 auto;text-align:center;position:relative;z-index:2;}

  .about-bento{max-width:1100px;margin:0 auto;display:grid;
    grid-template-columns:3fr 2fr;grid-template-rows:auto auto;
    gap:16px;position:relative;z-index:2;}
  @media(max-width:800px){.about-bento{grid-template-columns:1fr;}}
  .bento-card{border-radius:24px;padding:32px;position:relative;overflow:hidden;
    transition:transform .3s cubic-bezier(.175,.885,.32,1.275);}
  .bento-card:hover{transform:translateY(-4px);}

  .about-timeline{max-width:1100px;margin:0 auto;display:grid;
    grid-template-columns:320px 1fr;gap:64px;align-items:start;
    position:relative;z-index:2;}
  @media(max-width:800px){.about-timeline{grid-template-columns:1fr;}}
  .tl-spine{position:relative;padding-left:40px;}
  .tl-line{position:absolute;left:11px;top:0;bottom:0;width:2px;
    background:linear-gradient(to bottom,var(--about-accent),transparent);}
  .tl-item{position:relative;margin-bottom:36px;}
  .tl-dot{position:absolute;left:-30px;top:4px;width:22px;height:22px;border-radius:50%;
    background:var(--about-bg,#060912);border:2px solid var(--about-accent);
    display:flex;align-items:center;justify-content:center;
    transition:transform .3s cubic-bezier(.175,.885,.32,1.275),box-shadow .3s ease;}
  .tl-dot:hover{transform:scale(1.4);}
  .tl-dot-inner{width:8px;height:8px;border-radius:50%;background:var(--about-accent);}
  .tl-year{font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;
    color:var(--about-accent);margin-bottom:6px;display:block;}

  .img-frame{position:relative;display:flex;align-items:center;
    justify-content:center;width:320px;height:320px;flex-shrink:0;margin:0 auto;}
  .img-ring{position:absolute;inset:-4px;border-radius:50%;
    background:linear-gradient(135deg,var(--about-accent),var(--about-accent-light,#a78bfa),var(--about-accent));
    background-size:200%;animation:about-borderR 3s ease-in-out infinite;padding:3px;}
  .img-ring-bg{width:100%;height:100%;border-radius:50%;background:var(--about-bg,#060912);}
  .img-dashed1{position:absolute;inset:-16px;border-radius:50%;
    border:1.5px dashed;opacity:.2;animation:about-rotate 22s linear infinite;}
  .img-dashed2{position:absolute;inset:-28px;border-radius:50%;
    border:1px dashed;opacity:.1;animation:about-rotateR 34s linear infinite;}
  .img-photo{position:absolute;inset:0;border-radius:50%;overflow:hidden;
    display:flex;align-items:center;justify-content:center;}
  .img-photo img{width:100%;height:100%;object-fit:cover;
    filter:contrast(1.05) saturate(1.1);}
  .img-placeholder{width:100%;height:100%;display:flex;align-items:center;
    justify-content:center;border-radius:50%;}
  .img-sheen{position:absolute;inset:0;border-radius:50%;pointer-events:none;
    background:linear-gradient(135deg,rgba(255,255,255,.07) 0%,transparent 55%);}
  .img-float{animation:about-floatB 6s ease-in-out infinite;}

  .img-badge{position:absolute;display:flex;align-items:center;gap:8px;
    padding:10px 16px;border-radius:14px;font-size:12px;font-weight:600;
    backdrop-filter:blur(16px);white-space:nowrap;z-index:5;
    box-shadow:0 16px 40px rgba(0,0,0,.4);
    background:rgba(15,20,40,.85);color:#e2e8f0;}
  .badge-dot{width:8px;height:8px;border-radius:50%;background:#22c55e;
    box-shadow:0 0 8px #22c55e;}
  .img-badge-tl{top:-18px;left:-44px;animation:about-float 5s ease-in-out infinite;}
  .img-badge-br{bottom:-8px;right:-52px;animation:about-floatB 7s ease-in-out 1s infinite;}

  .about-eyebrow{display:flex;align-items:center;gap:12px;margin-bottom:24px;}
  .eyebrow-bar{width:36px;height:2px;border-radius:2px;flex-shrink:0;}
  .eyebrow-label{font-size:11px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;}

  .char-wrap{display:inline-block;overflow:hidden;vertical-align:bottom;}
  .char-inner{display:inline-block;}

  .word-wrap{display:inline-block;overflow:hidden;vertical-align:bottom;}
  .word-inner{display:inline-block;}

  .about-divider{height:1px;margin:24px 0;}

  .chip-row{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 28px;}
  .tech-chip{display:inline-flex;align-items:center;gap:7px;
    padding:7px 14px;border-radius:100px;font-size:12px;font-weight:500;
    cursor:default;transition:transform .22s cubic-bezier(.175,.885,.32,1.275),
      border-color .2s,background .2s,box-shadow .2s;}
  .tech-chip:hover{transform:translateY(-3px) scale(1.06);}

  .about-ctas{display:flex;gap:12px;align-items:center;flex-wrap:wrap;}
  .cta-primary{display:inline-flex;align-items:center;gap:8px;padding:12px 26px;
    border-radius:100px;font-size:13px;font-weight:600;color:#fff;border:none;
    cursor:pointer;position:relative;overflow:hidden;
    transition:transform .25s ease,box-shadow .25s ease;}
  .cta-primary::before{content:'';position:absolute;inset:0;border-radius:inherit;
    background:rgba(255,255,255,.16);transform:translateX(-100%) skewX(-18deg);
    transition:transform .4s ease;}
  .cta-primary:hover{transform:translateY(-2px);}
  .cta-primary:hover::before{transform:translateX(120%) skewX(-18deg);}
  .cta-secondary{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;
    border-radius:100px;font-size:13px;font-weight:500;background:transparent;
    cursor:pointer;transition:all .22s ease;}

  .social-row{display:flex;gap:10px;margin-top:20px;}
  .social-btn{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;
    justify-content:center;cursor:pointer;transition:transform .22s ease,opacity .22s ease;}
  .social-btn:hover{transform:scale(1.15);}

  .stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:0;
    margin-top:48px;padding-top:36px;}
  @media(max-width:600px){.stats-row{grid-template-columns:repeat(2,1fr);gap:16px;}}
  .stat-item{text-align:center;padding:0 16px;position:relative;}
  .stat-item+.stat-item::before{content:'';position:absolute;left:0;top:10%;
    bottom:10%;width:1px;
    background:linear-gradient(to bottom,transparent,rgba(99,102,241,.2),transparent);}
  .stat-num{display:block;font-family:'Playfair Display',serif;
    font-size:2.2rem;font-weight:900;line-height:1;margin-bottom:6px;}
  .stat-bar{height:2px;width:28px;margin:6px auto;border-radius:2px;
    background-size:200%;animation:about-shimmer 2.2s linear infinite;}
  .stat-label{font-size:10px;font-weight:600;letter-spacing:.14em;
    text-transform:uppercase;opacity:.45;}
`;

let _injected = false;
const injectCSS = () => {
  if (_injected || typeof document === 'undefined') return;
  const s = document.createElement('style');
  s.textContent = CSS;
  document.head.prepend(s);
  _injected = true;
};

/* ═══════════════════════════════════════════════════════════════════════
   HOOKS
═══════════════════════════════════════════════════════════════════════ */
const useReveal = () => {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { top } = el.getBoundingClientRect();
    if (top < window.innerHeight * 0.92) { setV(true); return; }
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, v };
};

const useCountUp = (target, active, duration = 1300) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t0 = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 4);
    const raf = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setVal(Math.round(ease(p) * target));
      if (p < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [active, target, duration]);
  return val;
};

/* ═══════════════════════════════════════════════════════════════════════
   ATOMS
═══════════════════════════════════════════════════════════════════════ */
const SplitText = ({ text = '', visible, delay = 0, style = {}, className = '', tag: Tag = 'span' }) => {
  const chars = useMemo(() => [...text], [text]);
  return (
    <Tag className={className} style={{ display: 'block', ...style }}>
      {chars.map((ch, i) => (
        <span key={i} className="char-wrap">
          <span
            className="char-inner"
            style={{
              animation: visible
                ? `about-charIn .65s cubic-bezier(.16,1,.3,1) ${delay + i * 26}ms both`
                : 'none',
              opacity: visible ? undefined : 0,
              display: 'inline-block',
              whiteSpace: ch === ' ' ? 'pre' : undefined,
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        </span>
      ))}
    </Tag>
  );
};

const WordReveal = ({ text = '', visible, delay = 0, style = {}, className = '' }) => {
  const words = useMemo(() => text.split(' '), [text]);
  return (
    <p className={className} style={style}>
      {words.map((w, i) => (
        <span key={i} className="word-wrap">
          <span
            className="word-inner"
            style={{
              animation: visible
                ? `about-wordIn .55s cubic-bezier(.16,1,.3,1) ${delay + i * 36}ms both`
                : 'none',
              opacity: visible ? undefined : 0,
              display: 'inline-block',
            }}
          >
            {w}
          </span>
          {'\u00A0'}
        </span>
      ))}
    </p>
  );
};

const TechChip = ({ tag, accentColor, visible, delay, fontFamilyBody }) => {
  const IconComp = Icons[tag.icon];
  const c = tag.color || accentColor;
  return (
    <div
      className="tech-chip"
      style={{
        background: c + '10',
        border: `1px solid ${c}28`,
        color: c,
        animation: visible ? `about-chipIn .55s cubic-bezier(.175,.885,.32,1.275) ${delay}ms both` : 'none',
        opacity: visible ? undefined : 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = c + '22';
        e.currentTarget.style.borderColor = c + '60';
        e.currentTarget.style.boxShadow = `0 8px 24px ${c}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = c + '10';
        e.currentTarget.style.borderColor = c + '28';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {IconComp && <IconComp size={14} />}
      <span style={{ fontFamily: fontFamilyBody }}>{typeof tag === 'string' ? tag : tag.label}</span>
    </div>
  );
};

const StatCard = ({ number, suffix = '+', label, accentColor, visible, delay, fontFamilyHeadline, fontFamilyBody }) => {
  const v = useCountUp(number || 0, visible, 1300);
  return (
    <div
      className="stat-item"
      style={{
        animation: visible ? `about-count .65s cubic-bezier(.16,1,.3,1) ${delay}ms both` : 'none',
        opacity: visible ? undefined : 0,
      }}
    >
      <span
        className="stat-num"
        style={{
          background: `linear-gradient(135deg,${accentColor},${accentColor}99)`,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontFamily: fontFamilyHeadline,
        }}
      >
        {v}{suffix}
      </span>
      <div
        className="stat-bar"
        style={{
          background: `linear-gradient(90deg,${accentColor},${accentColor}80,${accentColor})`,
          backgroundSize: '200%',
        }}
      />
      <span className="stat-label" style={{ fontFamily: fontFamilyBody }}>{label}</span>
    </div>
  );
};

const ImageFrame = ({ src, shape, accentColor, bgColor, float: doFloat }) => {
  const radius = {
    circle: '50%',
    rounded: '2rem',
    square: '0.5rem',
    blob: '60% 40% 30% 70% / 60% 30% 70% 40%',
  }[shape] || '50%';

  const isBlobShape = shape === 'blob';

  return (
    <div className="img-frame" style={{ '--about-accent': accentColor }}>
      <div
        className="img-badge img-badge-tl"
        style={{ border: `1px solid ${accentColor}30` }}
      >
        <div className="badge-dot" />
        Available for work
      </div>
      <div
        className="img-badge img-badge-br"
        style={{ border: `1px solid ${accentColor}30`, color: accentColor }}
      >
        <Icons.Star size={13} />
        Top Rated
      </div>
      <div className="img-dashed1" style={{ borderColor: accentColor }} />
      <div className="img-dashed2" style={{ borderColor: accentColor }} />
      <div style={{
        position: 'absolute', top: '-32px', right: '-24px',
        width: '160px', height: '160px', borderRadius: '50%',
        background: `radial-gradient(circle,${accentColor}22,transparent 70%)`,
        animation: 'about-orb 6s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-24px', left: '-24px',
        width: '120px', height: '120px', borderRadius: '50%',
        background: `radial-gradient(circle,${accentColor}15,transparent 70%)`,
        animation: 'about-orb 8s ease-in-out 2s infinite',
        pointerEvents: 'none',
      }} />
      <div className="img-ring">
        <div className="img-ring-bg" style={{ background: bgColor }} />
      </div>
      <div className={doFloat ? 'img-float' : ''} style={{ position: 'absolute', inset: 0 }}>
        <div
          className="img-photo"
          style={{
            borderRadius: isBlobShape ? radius : radius,
            animation: isBlobShape ? 'about-float 10s ease-in-out infinite' : undefined,
          }}
        >
          {src ? (
            <img src={src} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div
              className="img-placeholder"
              style={{
                background: `linear-gradient(135deg,${accentColor}18,${accentColor}06)`,
                borderRadius: radius,
              }}
            >
              <svg viewBox="0 0 200 200" width="160" height="160">
                <defs>
                  <linearGradient id="ig" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={accentColor} stopOpacity=".9"/>
                    <stop offset="100%" stopColor={accentColor} stopOpacity=".4"/>
                  </linearGradient>
                </defs>
                <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle"
                  fontSize="80" fontFamily="monospace" fill="url(#ig)">&lt;/&gt;</text>
                <circle cx="100" cy="100" r="78" stroke={accentColor} strokeOpacity=".15"
                  strokeWidth="1" fill="none" strokeDasharray="4 6"/>
              </svg>
            </div>
          )}
          <div className="img-sheen" />
        </div>
      </div>
    </div>
  );
};

const TextBlock = ({
  content, accentColor, textColor, visible,
  align = 'left', bgColor, fontFamilyHeadline, fontFamilyBody
}) => {
  const tags = useMemo(
    () => (content.tags?.length ? content.tags : DEFAULT_TECH),
    [content.tags]
  );
  const socials = [
    { key: 'github',   Icon: Icons.GitHub,   color: '#e2e8f0', href: content.github },
    { key: 'linkedin', Icon: Icons.LinkedIn,  color: '#0A66C2', href: content.linkedin },
    { key: 'twitter',  Icon: Icons.Twitter,   color: '#1D9BF0', href: content.twitter },
  ].filter(s => s.href);

  const jc = align === 'center' ? 'center' : 'flex-start';

  return (
    <div style={{ textAlign: align }}>
      {/* Eyebrow */}
      <div
        className="about-eyebrow animate-text"
        style={{
          justifyContent: jc,
          animation: visible ? `about-slideR .6s cubic-bezier(.16,1,.3,1) 80ms both` : 'none',
          opacity: visible ? undefined : 0,
        }}
      >
        <div className="eyebrow-bar" style={{
          background: `linear-gradient(90deg,${accentColor},${accentColor}80)`,
          boxShadow: `0 0 12px ${accentColor}55`,
        }} />
        <span className="eyebrow-label" style={{ color: accentColor }}>About Me</span>
      </div>

      {/* Title first line */}
      <SplitText
        tag="h2"
        text={content.title || 'I Build Things'}
        visible={visible}
        delay={180}
        className="animate-text"
        style={{
          fontFamily: fontFamilyHeadline,
          fontSize: 'clamp(2.6rem,5vw,4rem)',
          fontWeight: 900,
          lineHeight: .92,
          color: textColor,
          marginBottom: '.06em',
        }}
      />

      {/* Title second line */}
      <SplitText
        tag="h2"
        text="for the Web."
        visible={visible}
        delay={400}
        className="animate-text"
        style={{
          fontFamily: fontFamilyHeadline,
          fontStyle: 'italic',
          fontSize: 'clamp(2.6rem,5vw,4rem)',
          fontWeight: 700,
          lineHeight: .92,
          background: `linear-gradient(135deg,${accentColor},${accentColor}aa)`,
          backgroundSize: '200%',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animation: `about-charIn .65s both, about-grad 4s ease-in-out infinite`,
        }}
      />

      {/* Divider */}
      <div
        className="about-divider animate-text"
        style={{
          background: `linear-gradient(90deg,${accentColor},${accentColor}30,transparent)`,
          maxWidth: '280px',
          marginLeft: align === 'center' ? 'auto' : 0,
          marginRight: align === 'center' ? 'auto' : 0,
          animation: visible ? `about-lineGrow .9s cubic-bezier(.16,1,.3,1) 700ms both` : 'none',
          width: visible ? undefined : 0,
        }}
      />

      {/* Description */}
      <WordReveal
        text={content.description || 'A passionate developer crafting high-performance applications. Tell your story here.'}
        visible={visible}
        delay={750}
        className="animate-text"
        style={{
          fontFamily: fontFamilyBody,
          fontSize: '1.05rem',
          lineHeight: 1.8,
          color: textColor,
          opacity: .72,
          maxWidth: '520px',
          marginLeft: align === 'center' ? 'auto' : 0,
          marginRight: align === 'center' ? 'auto' : 0,
        }}
      />

      {/* Chips */}
      <div className="chip-row animate-text" style={{ justifyContent: jc }}>
        {tags.map((t, i) => (
          <TechChip
            key={i}
            tag={typeof t === 'string' ? { label: t, icon: null, color: accentColor } : t}
            accentColor={accentColor}
            visible={visible}
            delay={920 + i * 65}
          />
        ))}
      </div>

      {/* CTAs */}
      <div
        className="about-ctas animate-text"
        style={{
          justifyContent: jc,
          animation: visible ? `about-fadeUp .65s cubic-bezier(.16,1,.3,1) 1.3s both` : 'none',
          opacity: visible ? undefined : 0,
        }}
      >
        {content.showResume && (
          <a
            href={content.resumeUrl || '#'}
            className="cta-primary"
            style={{
              background: `linear-gradient(135deg,${accentColor},${accentColor}bb)`,
              boxShadow: `0 14px 36px ${accentColor}38`,
            }}
          >
            <Icons.Download size={15} />
            Download Resume
          </a>
        )}
        <button
          className="cta-secondary"
          style={{
            color: accentColor,
            border: `1px solid ${accentColor}35`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = accentColor + '12';
            e.currentTarget.style.borderColor = accentColor + '60';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = accentColor + '35';
          }}
        >
          <Icons.Chat size={14} />
          Contact Me
        </button>
      </div>

      {/* Socials */}
      {socials.length > 0 && (
        <div
          className="social-row animate-text"
          style={{
            justifyContent: jc,
            animation: visible ? `about-fadeUp .6s cubic-bezier(.16,1,.3,1) 1.5s both` : 'none',
            opacity: visible ? undefined : 0,
          }}
        >
          {socials.map(({ key, Icon, color, href }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              style={{ background: color + '12', border: `1px solid ${color}25`, color }}
              onMouseEnter={(e) => { e.currentTarget.style.background = color + '22'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = color + '12'; }}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

const StatsRow = ({ content, accentColor, textColor, visible, fontFamilyHeadline, fontFamilyBody }) => {
  const stats = content.stats || [
    { number: 3,   suffix: '+', label: 'Years Exp.'   },
    { number: 20,  suffix: '+', label: 'Projects'     },
    { number: 10,  suffix: '+', label: 'Clients'      },
    { number: 100, suffix: '%', label: 'Dedication'   },
  ];
  return (
    <div
      className="stats-row"
      style={{
        borderTop: `1px solid ${accentColor}15`,
        color: textColor,
        animation: visible ? `about-fadeUp .7s cubic-bezier(.16,1,.3,1) 1.7s both` : 'none',
        opacity: visible ? undefined : 0,
      }}
    >
      {stats.map((s, i) => (
        <StatCard key={i} {...s} accentColor={accentColor} visible={visible} delay={180 + i * 100} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />
      ))}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   LAYOUT COMPONENTS
═══════════════════════════════════════════════════════════════════════ */

const SplitLayout = ({ side, content, accentColor, textColor, bgColor, visible, imageRef, textContainerRef, fontFamilyHeadline, fontFamilyBody }) => (
  <div className={`about-split${side === 'left' ? ' reversed' : ''}`}>
    {side === 'left' && (
      <div ref={imageRef}>
        <ImageFrame src={content.image} shape={content.imageShape || 'circle'} accentColor={accentColor} bgColor={bgColor} float />
      </div>
    )}
    <div ref={textContainerRef}>
      <TextBlock content={content} accentColor={accentColor} textColor={textColor} visible={visible} bgColor={bgColor} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />
    </div>
    {side !== 'left' && (
      <div ref={imageRef}>
        <ImageFrame src={content.image} shape={content.imageShape || 'circle'} accentColor={accentColor} bgColor={bgColor} float />
      </div>
    )}
  </div>
);

const CenteredLayout = ({ content, accentColor, textColor, bgColor, visible, imageRef, textContainerRef, fontFamilyHeadline, fontFamilyBody }) => (
  <div className="about-centered">
    <div ref={imageRef}>
      <ImageFrame src={content.image} shape={content.imageShape || 'circle'} accentColor={accentColor} bgColor={bgColor} />
    </div>
    <div ref={textContainerRef}>
      <TextBlock content={content} accentColor={accentColor} textColor={textColor} visible={visible} align="center" bgColor={bgColor} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />
    </div>
  </div>
);

const BentoLayout = ({ content, accentColor, textColor, bgColor, visible, imageRef, textContainerRef, statsContainerRef, timelineContainerRef, fontFamilyHeadline, fontFamilyBody }) => {
  const tags = content.tags?.length ? content.tags : DEFAULT_TECH;
  const card = (delay, extraStyle = {}) => ({
    background: `${accentColor}08`,
    border: `1px solid ${accentColor}18`,
    animation: visible ? `about-fadeUp .75s cubic-bezier(.16,1,.3,1) ${delay}ms both` : 'none',
    opacity: visible ? undefined : 0,
    ...extraStyle,
  });
  return (
    <div className="about-bento">
      <div className="bento-card" style={card(100)}>
        <div className="about-noise" />
        <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase', color: accentColor, display: 'block', marginBottom: '12px' }}>About</span>
        <div ref={textContainerRef}>
          <SplitText tag="h2" text={content.title || 'About Me'} visible={visible} delay={200} className="animate-text"
            style={{ fontFamily: fontFamilyHeadline, color: textColor, fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '16px' }} />
          <WordReveal text={content.description || 'Your story here.'} visible={visible} delay={380} className="animate-text"
            style={{ fontFamily: fontFamilyBody, fontSize: '.95rem', lineHeight: 1.8, color: textColor, opacity: .7 }} />
        </div>
      </div>
      <div className="bento-card" style={{ ...card(180), display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '280px' }}>
        <div ref={imageRef}>
          <ImageFrame src={content.image} shape={content.imageShape || 'rounded'} accentColor={accentColor} bgColor={bgColor} />
        </div>
      </div>
      <div className="bento-card" style={card(260)}>
        <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: accentColor, display: 'block', marginBottom: '14px' }}>Tech Stack</span>
        <div className="chip-row" style={{ margin: 0 }}>
          {tags.map((t, i) => (
            <TechChip key={i} tag={typeof t === 'string' ? { label: t, icon: null, color: accentColor } : t}
              accentColor={accentColor} visible={visible} delay={380 + i * 55} fontFamilyBody={fontFamilyBody} />
          ))}
        </div>
      </div>
      {content.showResume && (
        <div className="bento-card"
          style={{ ...card(340, { background: `linear-gradient(135deg,${accentColor},${accentColor}aa)`, border: 'none' }), display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '10px', fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', marginBottom: '6px', fontFamily: fontFamilyBody }}>Open to work</p>
            <p style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700, fontFamily: fontFamilyHeadline }}>Download My Resume</p>
          </div>
          <a href={content.resumeUrl || '#'}
            className="cta-primary"
            style={{ background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.2)', boxShadow: 'none', flexShrink: 0 }}>
            <Icons.Download size={14} />CV
          </a>
        </div>
      )}
    </div>
  );
};

const TimelineLayout = ({ content, accentColor, textColor, bgColor, visible, imageRef, textContainerRef, timelineContainerRef, fontFamilyHeadline, fontFamilyBody }) => {
  const items = content.timeline || [
    { year: '2024', title: 'Present', description: content.description || 'Currently building amazing things.' },
    { year: '2022', title: 'Went Professional', description: 'Launched freelance projects and joined product teams.' },
    { year: '2020', title: 'First Line of Code', description: 'Discovered a love for web development.' },
  ];
  return (
    <div className="about-timeline">
      <div style={{
        animation: visible ? `about-slideR .9s cubic-bezier(.16,1,.3,1) .1s both` : 'none',
        opacity: visible ? undefined : 0,
      }}>
        <div ref={imageRef}>
          <ImageFrame src={content.image} shape={content.imageShape || 'rounded'} accentColor={accentColor} bgColor={bgColor} />
        </div>
        <div style={{ textAlign: 'center', marginTop: '28px' }} ref={textContainerRef}>
          <SplitText tag="h2" text={content.title || 'My Journey'} visible={visible} delay={300} className="animate-text"
            style={{ fontFamily: fontFamilyHeadline, color: textColor, fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, textAlign: 'center' }} />
          <div style={{ height: '3px', width: '40px', margin: '10px auto 0', borderRadius: '2px', background: accentColor }} />
        </div>
      </div>
      <div className="tl-spine">
        <div className="tl-line" style={{ '--about-accent': accentColor }} />
        <div ref={timelineContainerRef}>
          {items.map((item, i) => (
            <div key={i} className="tl-item timeline-item"
              style={{
                animation: visible ? `about-slideL .7s cubic-bezier(.16,1,.3,1) ${200 + i * 140}ms both` : 'none',
                opacity: visible ? undefined : 0,
              }}>
              <div className="tl-dot" style={{ '--about-accent': accentColor, '--about-bg': bgColor }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 0 6px ${accentColor}22`; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = ''; }}>
                <div className="tl-dot-inner" style={{ background: accentColor }} />
              </div>
              <span className="tl-year" style={{ color: accentColor, fontFamily: fontFamilyHeadline }}>{item.year}</span>
              <h3 style={{ fontFamily: fontFamilyBody, color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '8px', lineHeight: 1.3 }}>{item.title}</h3>
              <p style={{ fontSize: '.9rem', lineHeight: 1.75, color: textColor, opacity: .6, fontFamily: fontFamilyBody }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   ABOUT SETTINGS (FIXED with safe animation defaults)
═══════════════════════════════════════════════════════════════════════ */
export const AboutSettings = ({ selected, handleContentChange, handleStyleChange, updateSectionAnimation }) => {
  // Stats
  const stats = selected.content.stats || [];
  const updateStat = (idx, field, value) => {
    const newStats = [...stats];
    newStats[idx] = { ...newStats[idx], [field]: value };
    handleContentChange('stats', newStats);
  };
  const addStat = () => handleContentChange('stats', [...stats, { number: 0, suffix: '+', label: 'New stat' }]);
  const removeStat = (idx) => {
    const newStats = [...stats];
    newStats.splice(idx, 1);
    handleContentChange('stats', newStats);
  };

  // Timeline
  const timeline = selected.content.timeline || [];
  const updateTimeline = (idx, field, value) => {
    const newTimeline = [...timeline];
    newTimeline[idx] = { ...newTimeline[idx], [field]: value };
    handleContentChange('timeline', newTimeline);
  };
  const addTimeline = () => handleContentChange('timeline', [...timeline, { year: '2024', title: 'New event', description: '' }]);
  const removeTimeline = (idx) => {
    const newTimeline = [...timeline];
    newTimeline.splice(idx, 1);
    handleContentChange('timeline', newTimeline);
  };

  // Tags
  const tagsArray = selected.content.tags || [];
  const tagsString = tagsArray.map(t => typeof t === 'string' ? t : t.label).join(', ');
  const handleTagsChange = (val) => {
    const newTags = val.split(',').map(s => s.trim()).filter(Boolean);
    handleContentChange('tags', newTags);
  };

  // Animation helpers
  const updateAnimation = (element, field, value) => {
    const current = selected.content.animations || {};
    handleContentChange('animations', {
      ...current,
      [element]: { ...current[element], [field]: value }
    });
  };

  const animationTypes = [
    { value: 'none', label: 'None' },
    { value: 'fade', label: 'Fade' },
    { value: 'slide-up', label: 'Slide Up' },
    { value: 'slide-down', label: 'Slide Down' },
    { value: 'slide-left', label: 'Slide Left' },
    { value: 'slide-right', label: 'Slide Right' },
    { value: 'scale', label: 'Scale' },
    { value: 'zoom', label: 'Zoom' },
    { value: 'rotate', label: 'Rotate' },
    { value: 'blur', label: 'Blur' },
    { value: 'flip', label: 'Flip' },
    { value: 'bounce', label: 'Bounce' },
  ];

  const easingOptions = [
    { value: 'power1.out', label: 'Power1 Out' },
    { value: 'power2.out', label: 'Power2 Out' },
    { value: 'power3.out', label: 'Power3 Out' },
    { value: 'back.out(1.2)', label: 'Back Out' },
    { value: 'elastic.out(1, 0.3)', label: 'Elastic Out' },
    { value: 'bounce.out', label: 'Bounce' },
    { value: 'linear', label: 'Linear' },
  ];

  // SAFE MERGE of animations with defaults
  const defaultAnimations = {
    image: { type: 'scale', duration: 0.8, delay: 0, easing: 'back.out(1.2)', scrollTrigger: true },
    text: { type: 'slide-up', duration: 0.6, delay: 0.2, easing: 'power2.out', stagger: 0.1, scrollTrigger: true },
    stats: { type: 'fade', duration: 0.5, delay: 0.4, easing: 'elastic.out(1, 0.3)', stagger: 0.15, scrollTrigger: true },
    timeline: { type: 'slide-left', duration: 0.6, delay: 0, easing: 'power2.out', stagger: 0.1, scrollTrigger: true },
  };

  const userAnimations = selected.content.animations || {};
  const animations = {
    image: { ...defaultAnimations.image, ...(userAnimations.image || {}) },
    text: { ...defaultAnimations.text, ...(userAnimations.text || {}) },
    stats: { ...defaultAnimations.stats, ...(userAnimations.stats || {}) },
    timeline: { ...defaultAnimations.timeline, ...(userAnimations.timeline || {}) },
  };

  // Ensure each animation object exists before accessing .type
  return (
    <>
      <Panel title="Content" icon={<AboutIcon size={18} />}>
        <Field label="Section Title"><Input value={selected.content.title || 'About Me'} onChange={(e) => handleContentChange('title', e.target.value)} /></Field>
        <Field label="Bio / Description"><Textarea rows={5} value={selected.content.description || ''} placeholder="Tell your story..." onChange={(e) => handleContentChange('description', e.target.value)} /></Field>
        <Field label="Profile Image URL"><Input value={selected.content.image || ''} placeholder="https://..." onChange={(e) => handleContentChange('image', e.target.value)} /></Field>
        <Field label="Image Shape"><ChipGroup options={[{ value: 'circle', label: 'Circle' }, { value: 'rounded', label: 'Rounded' }, { value: 'square', label: 'Square' }, { value: 'blob', label: 'Blob' }]} value={selected.content.imageShape || 'circle'} onChange={(v) => handleContentChange('imageShape', v)} /></Field>
        <Field label="Tech Tags (comma separated)"><Input value={tagsString} placeholder="React, Node.js, TypeScript, TailwindCSS" onChange={(e) => handleTagsChange(e.target.value)} /></Field>
        <Toggle label="Show Stats" checked={selected.content.showStats !== false} onChange={(v) => handleContentChange('showStats', v)} />
        <Toggle label="Show Resume Button" checked={selected.content.showResume || false} onChange={(v) => handleContentChange('showResume', v)} />
        {selected.content.showResume && (<Field label="Resume URL"><Input value={selected.content.resumeUrl || ''} placeholder="/resume.pdf or external link" onChange={(e) => handleContentChange('resumeUrl', e.target.value)} /></Field>)}
      </Panel>

      {selected.content.showStats !== false && (
        <Panel title="Stats" icon={<StatsIcon size={18} />}>
          <div className="space-y-2 mb-3">
            {stats.map((stat, idx) => (<StatItemEditor key={idx} stat={stat} index={idx} onUpdate={updateStat} onRemove={removeStat} />))}
          </div>
          <button onClick={addStat} className="w-full py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors">+ Add Stat</button>
        </Panel>
      )}

      <Panel title="Timeline" icon={<TimelineIcon size={18} />}>
        <div className="space-y-2 mb-3">
          {timeline.map((item, idx) => (<TimelineItemEditor key={idx} item={item} index={idx} onUpdate={updateTimeline} onRemove={removeTimeline} />))}
        </div>
        <button onClick={addTimeline} className="w-full py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors">+ Add Timeline Event</button>
      </Panel>

      <Panel title="Layout & Style" icon={<LayoutIcon size={18} />}>
        <Field label="Layout"><ChipGroup options={[{ value: 'image-right', label: 'Image Right' }, { value: 'image-left', label: 'Image Left' }, { value: 'centered', label: 'Centered' }, { value: 'bento', label: 'Bento Grid' }, { value: 'timeline', label: 'Timeline' }]} value={selected.styles?.layout || 'image-right'} onChange={(v) => handleStyleChange('layout', v)} /></Field>
        <Field label="Background Pattern"><ChipGroup options={[{ value: 'none', label: 'None' }, { value: 'dots', label: 'Dots' }, { value: 'grid', label: 'Grid' }, { value: 'waves', label: 'Waves' }, { value: 'noise', label: 'Noise' }]} value={selected.styles?.bgPattern || 'none'} onChange={(v) => handleStyleChange('bgPattern', v)} /></Field>
        <Field label="Min Height"><ChipGroup options={[{ value: 'auto', label: 'Auto' }, { value: '80vh', label: '80vh' }, { value: '100vh', label: '100vh' }]} value={selected.styles?.minHeight || '100vh'} onChange={(v) => handleStyleChange('minHeight', v)} /></Field>
        <Field label="Padding"><ChipGroup options={[{ value: 'p-8', label: 'Small' }, { value: 'p-12', label: 'Medium' }, { value: 'p-16', label: 'Large' }, { value: 'p-20', label: 'XL' }, { value: 'py-16 px-6', label: 'Vertical Large' }]} value={selected.styles?.padding || 'p-12'} onChange={(v) => handleStyleChange('padding', v)} /></Field>
        <Field label="Background Color"><ColorSwatch value={selected.styles?.bgColor || '#0f172a'} onChange={(v) => handleStyleChange('bgColor', v)} label="BG" /></Field>
        <Field label="Text Color"><ColorSwatch value={selected.styles?.textColor || '#f1f5f9'} onChange={(v) => handleStyleChange('textColor', v)} label="Text" /></Field>
        <Field label="Accent Color"><ColorSwatch value={selected.styles?.accentColor || '#6366f1'} onChange={(v) => handleStyleChange('accentColor', v)} label="Accent" /></Field>
      </Panel>

      {/* Animation Panel */}
      <Panel title="Animation" icon={<AnimationIcon size={18} />}>
        {/* Image Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Image Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.image.type}
              onChange={(v) => updateAnimation('image', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.image.duration}
                onChange={(e) => updateAnimation('image', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.image.delay}
                onChange={(e) => updateAnimation('image', 'delay', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.image.easing}
              onChange={(e) => updateAnimation('image', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        {/* Text Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Text Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.text.type}
              onChange={(v) => updateAnimation('text', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.text.duration}
                onChange={(e) => updateAnimation('text', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.text.delay}
                onChange={(e) => updateAnimation('text', 'delay', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Stagger (s)">
              <Input
                type="number"
                step="0.05"
                value={animations.text.stagger}
                onChange={(e) => updateAnimation('text', 'stagger', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.text.easing}
              onChange={(e) => updateAnimation('text', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        {/* Stats Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Stats Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.stats.type}
              onChange={(v) => updateAnimation('stats', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.stats.duration}
                onChange={(e) => updateAnimation('stats', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.stats.delay}
                onChange={(e) => updateAnimation('stats', 'delay', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Stagger (s)">
              <Input
                type="number"
                step="0.05"
                value={animations.stats.stagger}
                onChange={(e) => updateAnimation('stats', 'stagger', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.stats.easing}
              onChange={(e) => updateAnimation('stats', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        {/* Timeline Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Timeline Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.timeline.type}
              onChange={(v) => updateAnimation('timeline', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.timeline.duration}
                onChange={(e) => updateAnimation('timeline', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.timeline.delay}
                onChange={(e) => updateAnimation('timeline', 'delay', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Stagger (s)">
              <Input
                type="number"
                step="0.05"
                value={animations.timeline.stagger}
                onChange={(e) => updateAnimation('timeline', 'stagger', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.timeline.easing}
              onChange={(e) => updateAnimation('timeline', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        <Toggle
          label="Trigger on scroll"
          checked={animations.image.scrollTrigger !== false}
          onChange={(v) => {
            updateAnimation('image', 'scrollTrigger', v);
            updateAnimation('text', 'scrollTrigger', v);
            updateAnimation('stats', 'scrollTrigger', v);
            updateAnimation('timeline', 'scrollTrigger', v);
          }}
        />
      </Panel>

      <AnimationPanel selected={selected} updateSectionAnimation={updateSectionAnimation} />
    </>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN ABOUT COMPONENT
═══════════════════════════════════════════════════════════════════════ */
const About = ({ content = {}, styles = {}, isEditing = false }) => {
  const {
    fontFamilyHeadline = "'Playfair Display', serif",
    fontFamilyBody = "'DM Sans', sans-serif",
    fontSizeScale = 1
  } = styles;

  injectCSS();

  const { ref: revealRef, v: visible } = useReveal();
  const [scrollPct, setScrollPct] = useState(0);

  const imageRef = useRef(null);
  const textContainerRef = useRef(null);
  const statsContainerRef = useRef(null);
  const timelineContainerRef = useRef(null);

  // Scroll progress
  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    const tick = () => {
      const { top, height } = el.getBoundingClientRect();
      setScrollPct(
        Math.min(Math.max((-top / (height - window.innerHeight + 1)) * 100, 0), 100)
      );
    };
    window.addEventListener('scroll', tick, { passive: true });
    return () => window.removeEventListener('scroll', tick);
  }, []);

  // GSAP animations based on content.animations
  useEffect(() => {
    if (!visible || isEditing) return;

    const ctx = gsap.context(() => {
      // Merge user animations with defaults
      const userAnimations = content.animations || {};
      const animations = {
        image: { type: 'scale', duration: 0.8, delay: 0, easing: 'back.out(1.2)', scrollTrigger: true },
        text: { type: 'slide-up', duration: 0.6, delay: 0.2, easing: 'power2.out', stagger: 0.1, scrollTrigger: true },
        stats: { type: 'fade', duration: 0.5, delay: 0.4, easing: 'elastic.out(1, 0.3)', stagger: 0.15, scrollTrigger: true },
        timeline: { type: 'slide-left', duration: 0.6, delay: 0, easing: 'power2.out', stagger: 0.1, scrollTrigger: true },
        ...userAnimations,
      };

      // Helper to get from/to props
      const getProps = (type) => {
        const map = {
          fade: { from: { opacity: 0 }, to: { opacity: 1 } },
          'slide-up': { from: { y: 40, opacity: 0 }, to: { y: 0, opacity: 1 } },
          'slide-down': { from: { y: -40, opacity: 0 }, to: { y: 0, opacity: 1 } },
          'slide-left': { from: { x: -40, opacity: 0 }, to: { x: 0, opacity: 1 } },
          'slide-right': { from: { x: 40, opacity: 0 }, to: { x: 0, opacity: 1 } },
          scale: { from: { scale: 0.9, opacity: 0 }, to: { scale: 1, opacity: 1 } },
          zoom: { from: { scale: 1.2, opacity: 0 }, to: { scale: 1, opacity: 1 } },
          rotate: { from: { rotate: -10, opacity: 0 }, to: { rotate: 0, opacity: 1 } },
          blur: { from: { filter: 'blur(8px)', opacity: 0 }, to: { filter: 'blur(0px)', opacity: 1 } },
          flip: { from: { rotationY: -90, opacity: 0 }, to: { rotationY: 0, opacity: 1 } },
          bounce: { from: { y: 50, opacity: 0, scale: 0.95 }, to: { y: 0, scale: 1, opacity: 1, ease: 'back.out(1.2)' } },
        };
        return map[type] || map.fade;
      };

      const tl = gsap.timeline({
        scrollTrigger: animations.image?.scrollTrigger !== false ? {
          trigger: revealRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        } : undefined,
      });

      // Image animation
      if (imageRef.current && animations.image?.type && animations.image.type !== 'none') {
        const { from, to } = getProps(animations.image.type);
        tl.fromTo(imageRef.current, from, {
          ...to,
          duration: animations.image.duration || 0.8,
          delay: animations.image.delay || 0,
          ease: animations.image.easing || 'back.out(1.2)',
        }, 0);
      }

      // Text animation – target all elements with class 'animate-text' inside textContainerRef
      if (textContainerRef.current && animations.text?.type && animations.text.type !== 'none') {
        const textElements = textContainerRef.current.querySelectorAll('.animate-text');
        if (textElements.length) {
          const { from, to } = getProps(animations.text.type);
          tl.fromTo(textElements, from, {
            ...to,
            duration: animations.text.duration || 0.6,
            delay: animations.text.delay || 0.2,
            stagger: animations.text.stagger || 0.1,
            ease: animations.text.easing || 'power2.out',
          }, 0);
        }
      }

      // Stats animation
      if (statsContainerRef.current && content.showStats && animations.stats?.type && animations.stats.type !== 'none') {
        const statItems = statsContainerRef.current.querySelectorAll('.stat-item');
        if (statItems.length) {
          const { from, to } = getProps(animations.stats.type);
          tl.fromTo(statItems, from, {
            ...to,
            duration: animations.stats.duration || 0.5,
            delay: animations.stats.delay || 0.4,
            stagger: animations.stats.stagger || 0.15,
            ease: animations.stats.easing || 'elastic.out(1, 0.3)',
          }, 0);
        }
      }

      // Timeline animation
      if (timelineContainerRef.current && content.timeline?.length && animations.timeline?.type && animations.timeline.type !== 'none') {
        const timelineItems = timelineContainerRef.current.querySelectorAll('.timeline-item');
        if (timelineItems.length) {
          const { from, to } = getProps(animations.timeline.type);
          tl.fromTo(timelineItems, from, {
            ...to,
            duration: animations.timeline.duration || 0.6,
            delay: animations.timeline.delay || 0,
            stagger: animations.timeline.stagger || 0.1,
            ease: animations.timeline.easing || 'power2.out',
          }, 0);
        }
      }
    });

    return () => ctx.revert();
  }, [
    visible,
    content.showStats,
    content.timeline?.length,
    isEditing,
    JSON.stringify(content.animations)
  ]);

  const accentColor = styles?.accentColor || '#6366f1';
  const bgColor     = styles?.bgColor     || '#060912';
  const textColor   = styles?.textColor   || '#f1f5f9';
  const padding     = styles?.padding     || 'py-20 px-6';
  const layout      = styles?.layout      || 'image-right';
  const minHeight   = styles?.minHeight   || '100vh';

  const layoutMap = {
    'image-right': <SplitLayout side="right" content={content} accentColor={accentColor} textColor={textColor} bgColor={bgColor} visible={visible} imageRef={imageRef} textContainerRef={textContainerRef} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
    'image-left':  <SplitLayout side="left"  content={content} accentColor={accentColor} textColor={textColor} bgColor={bgColor} visible={visible} imageRef={imageRef} textContainerRef={textContainerRef} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
    centered:      <CenteredLayout content={content} accentColor={accentColor} textColor={textColor} bgColor={bgColor} visible={visible} imageRef={imageRef} textContainerRef={textContainerRef} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
    bento:         <BentoLayout    content={content} accentColor={accentColor} textColor={textColor} bgColor={bgColor} visible={visible} imageRef={imageRef} textContainerRef={textContainerRef} statsContainerRef={statsContainerRef} timelineContainerRef={timelineContainerRef} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
    timeline:      <TimelineLayout content={content} accentColor={accentColor} textColor={textColor} bgColor={bgColor} visible={visible} imageRef={imageRef} textContainerRef={textContainerRef} timelineContainerRef={timelineContainerRef} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />,
  };

  const paddingMap = {
    'p-8': '2rem', 'p-12': '3rem', 'p-16': '4rem', 'p-20': '5rem', 'p-24': '6rem',
    'py-16 px-6': '4rem 1.5rem', 'py-20 px-6': '5rem 1.5rem', 'py-24 px-6': '6rem 1.5rem',
  };

  return (
    <section
      ref={revealRef}
      id={content.anchorId || 'about'}
      className="about-section"
      style={{
        backgroundColor: bgColor,
        color: textColor,
        minHeight,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: paddingMap[padding] || '5rem 1.5rem',
        fontSize: `${fontSizeScale}rem`,
        fontFamily: fontFamilyBody,
        '--about-accent': accentColor,
        '--about-bg': bgColor,
      }}

    >
      {/* Scroll progress bar */}
      <div className="about-progress" style={{ width: `${scrollPct}%`, '--about-accent': accentColor }} />

      {/* Background layers */}
      <div className="about-grid" />
      <div className="about-orb1" style={{ '--about-accent-15': `${accentColor}26` }} />
      <div className="about-orb2" style={{ '--about-accent-10': `${accentColor}18` }} />
      <div className="about-noise" />
      <div className="about-scanline" />

      {/* Gradient vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at top right, ${accentColor}0e 0%, transparent 60%),
                     radial-gradient(ellipse at bottom left, ${accentColor}08 0%, transparent 55%)`,
      }} />

      {/* Editor indicators */}
      {isEditing && <div className="about-editor-ring" />}
      {isEditing && <div className="about-editor-badge">About</div>}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {layoutMap[layout] || layoutMap['image-right']}
        {content.showStats && (
          <div style={{ maxWidth: '1100px', margin: '0 auto' }} ref={statsContainerRef}>
            <StatsRow content={content} accentColor={accentColor} textColor={textColor} visible={visible} fontFamilyHeadline={fontFamilyHeadline} fontFamilyBody={fontFamilyBody} />
          </div>
        )}
      </div>
    </section>
  );
};

export default About;