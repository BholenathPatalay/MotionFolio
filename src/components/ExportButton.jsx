import React, { useState, useCallback } from 'react';
import { useStore } from '../store/useStore';

/* ═══════════════════════════════════════════════════════════════════════
   XSS‑SAFE ESCAPE
═══════════════════════════════════════════════════════════════════════ */
const esc = (str) => {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

const escAttr = (str) => String(str || '').replace(/"/g, '&quot;');

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATION DATA-ATTRIBUTE  (read by inline scroll observer)
═══════════════════════════════════════════════════════════════════════ */
const animAttr = (animation) => {
  if (!animation) return '';
  const type = typeof animation === 'string' ? animation : animation?.type;
  const duration = animation?.duration || 700;
  const delay = animation?.delay || 0;
  const easing = animation?.easing || 'ease-out';
  if (!type || type === 'none') return '';
  return `data-anim="${escAttr(type)}" data-dur="${duration}" data-delay="${delay}" data-ease="${escAttr(easing)}"`;
};

/* ═══════════════════════════════════════════════════════════════════════
   COLOR HELPERS
═══════════════════════════════════════════════════════════════════════ */
const hex = (color, fallback = '#0f172a') => (color && color.startsWith('#') ? color : fallback);
const rgba = (h, a) => {
  const r = parseInt(h.slice(1, 3), 16);
  const g = parseInt(h.slice(3, 5), 16);
  const b = parseInt(h.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

/* ═══════════════════════════════════════════════════════════════════════
   SHARED SECTION WRAPPER STYLES
═══════════════════════════════════════════════════════════════════════ */
const sectionStyle = (styles, defaults = {}) => {
  const bg = hex(styles?.bgColor, defaults.bg || '#ffffff');
  const color = hex(styles?.textColor, defaults.text || '#1e293b');
  const pad = styles?.padding;
  const padMap = {
    'p-8': '2rem', 'p-12': '3rem', 'p-16': '4rem', 'p-20': '5rem', 'p-24': '6rem',
    'py-12 px-6': '3rem 1.5rem', 'py-16 px-6': '4rem 1.5rem',
    'py-20 px-6': '5rem 1.5rem', 'py-24 px-6': '6rem 1.5rem',
    'py-28 px-6': '7rem 1.5rem',
  };
  const padding = padMap[pad] || '4rem 1.5rem';
  return `background-color:${bg};color:${color};padding:${padding};`;
};

/* ═══════════════════════════════════════════════════════════════════════
   BACKGROUND PATTERN SVGs
═══════════════════════════════════════════════════════════════════════ */
const bgPatternCSS = (pattern, accent) => {
  const a = hex(accent, '#6366f1');
  if (pattern === 'dots')
    return `background-image:radial-gradient(${rgba(a, 0.12)} 1px,transparent 1px);background-size:28px 28px;`;
  if (pattern === 'grid')
    return `background-image:linear-gradient(${rgba(a, 0.08)} 1px,transparent 1px),linear-gradient(90deg,${rgba(a, 0.08)} 1px,transparent 1px);background-size:40px 40px;`;
  if (pattern === 'diagonal')
    return `background-image:repeating-linear-gradient(45deg,${rgba(a, 0.06)} 0,${rgba(a, 0.06)} 1px,transparent 0,transparent 50%);background-size:18px 18px;`;
  return '';
};

/* ═══════════════════════════════════════════════════════════════════════
   SECTION GENERATORS
═══════════════════════════════════════════════════════════════════════ */

// ── NAVBAR ──────────────────────────────────────────────────────────────
const genNavbar = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#ffffff');
  const tc = hex(st.textColor, '#1e293b');
  const accent = hex(st.accentColor, '#6366f1');
  const pad = st.padding === 'py-2 px-4' ? '0.5rem 1rem' : st.padding === 'py-6 px-8' ? '1.5rem 2rem' : '1rem 1.5rem';
  const glass = c.glassmorphism;
  const shadow = c.shadow !== 'none' ? 'box-shadow:0 1px 20px rgba(0,0,0,.08);' : '';
  const sticky = c.sticky ? 'position:sticky;top:0;z-index:100;' : '';
  const navStyle = glass
    ? `${sticky}backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);background:${rgba(bg, 0.8)};border-bottom:1px solid ${rgba(tc, 0.08)};`
    : `${sticky}background-color:${bg};${shadow}`;

  const getActiveLinkStyle = (label) => {
    if (label !== c.activeLink) return '';
    const as = c.activeStyle || {};
    if (as.type === 'pill') return `background:${as.bgHex || accent};color:#fff;padding:4px 14px;border-radius:9999px;`;
    if (as.type === 'underline') return `border-bottom:2px solid ${accent};padding-bottom:2px;`;
    if (as.type === 'bold') return `font-weight:700;`;
    if (as.type === 'glow') return `color:${accent};text-shadow:0 0 12px ${rgba(accent, 0.6)};`;
    if (as.type === 'dot') return `color:${accent};font-weight:600;position:relative;`;
    if (as.type === 'gradient') return `background:linear-gradient(135deg,${accent},${as.gradTo || '#a78bfa'});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;`;
    return `color:${accent};font-weight:600;`;
  };

  const hoverClass = { underline: 'nv-ul', scale: 'nv-sc', color: 'nv-cl', glow: 'nv-gw', slide: 'nv-sl' }[c.linkHoverEffect] || '';

  const linksHTML = (c.links || []).map((link) => {
    if (link.isButton)
      return `<li><a href="${escAttr(link.url)}" class="nav-cta">${esc(link.label)}</a></li>`;
    return `<li><a href="${escAttr(link.url)}" class="nav-link ${hoverClass}" style="${getActiveLinkStyle(link.label)}">${esc(link.label)}</a></li>`;
  }).join('');

  return `
<nav style="${navStyle}padding:${pad};" id="site-nav">
  <div style="max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;">
    <a href="#" style="font-size:${c.logoFontSize === 'text-3xl' ? '1.875rem' : c.logoFontSize === 'text-2xl' ? '1.5rem' : c.logoFontSize === 'text-lg' ? '1.125rem' : '1.25rem'};font-weight:700;color:${tc};text-decoration:none;${c.logoGradient ? `background:linear-gradient(135deg,${accent},${rgba(accent, 0.7)});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;` : ''}">
      ${c.logoImage ? `<img src="${escAttr(c.logoImage)}" alt="${esc(c.logo)}" style="height:32px;width:auto;object-fit:contain;">` : esc(c.logo || 'Portfolio')}
    </a>
    <ul class="nav-links" style="display:flex;align-items:center;gap:4px;list-style:none;margin:0;padding:0;">
      ${linksHTML}
    </ul>
    ${c.mobileMenuEnabled !== false ? `
    <button id="ham-btn" aria-label="Menu" style="display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px;color:${tc};">
      <span class="hb"></span><span class="hb"></span><span class="hb"></span>
    </button>` : ''}
  </div>
  ${c.mobileMenuEnabled !== false ? `
  <div id="mob-menu" style="display:none;padding:8px 0;">
    <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px;">
      ${(c.links || []).map((l) =>
        `<li><a href="${escAttr(l.url)}" class="mob-link" style="color:${tc};">${esc(l.label)}</a></li>`
      ).join('')}
    </ul>
  </div>` : ''}
</nav>`;
};

// ── HERO ────────────────────────────────────────────────────────────────
const genHero = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#060912');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#6366f1');
  const align = st.textAlign || 'center';
  const minH = st.minHeight || '100vh';
  const pattern = bgPatternCSS(st.bgPattern, accent);
  const gradOverlay = st.gradient
    ? `background:linear-gradient(135deg,${hex(st.gradFrom, accent)},${hex(st.gradTo, '#8b5cf6')});`
    : '';
  const hlSize = { 'text-4xl': '2.25rem', 'text-5xl': '3rem', 'text-6xl': '3.75rem', 'text-7xl': '4.5rem', 'text-8xl': '6rem' }[st.headlineSize] || '3.75rem';
  const fw = { 'font-light': 300, 'font-normal': 400, 'font-semibold': 600, 'font-bold': 700, 'font-black': 900 }[st.fontWeight] || 700;
  const hlColor = st.gradientText
    ? `background:linear-gradient(135deg,${accent},${rgba(accent, 0.7)});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;`
    : `color:${tc};`;

  const layoutSplit = st.layout === 'split';
  const aAttr = animAttr(s.animation);

  const ctaBtns = `
    <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:${align === 'center' ? 'center' : 'flex-start'};margin-top:2rem;">
      ${c.ctaText ? `<a href="${escAttr(c.ctaUrl || '#')}" class="btn-primary" style="background:linear-gradient(135deg,${accent},${rgba(accent, 0.8)});box-shadow:0 12px 32px ${rgba(accent, 0.35)};">${esc(c.ctaText)}</a>` : ''}
      ${c.cta2Text ? `<a href="${escAttr(c.cta2Url || '#')}" class="btn-secondary" style="color:${accent};border-color:${rgba(accent, 0.4)};">${esc(c.cta2Text)}</a>` : ''}
    </div>`;

  const scrollIndicator = c.showScroll !== false ? `
    <div style="position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;opacity:.4;">
      <span style="font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:${tc};">scroll</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${tc}" stroke-width="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
    </div>` : '';

  if (layoutSplit) {
    return `
<section ${aAttr} style="${sectionStyle(st, { bg: '#060912', text: '#f1f5f9' })}${pattern}position:relative;min-height:${minH};display:flex;align-items:center;overflow:hidden;">
  <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;width:100%;">
    <div>
      ${c.subtitle ? `<p class="hero-eyebrow" style="color:${accent};">${esc(c.subtitle)}</p>` : ''}
      <h1 style="font-size:${hlSize};font-weight:${fw};line-height:1;margin:0 0 1rem;${hlColor}">${esc(c.title || 'Hello World')}</h1>
      ${c.description ? `<p style="font-size:1.1rem;line-height:1.8;opacity:.72;margin:0 0 1.5rem;">${esc(c.description)}</p>` : ''}
      ${ctaBtns}
    </div>
    <div style="display:flex;justify-content:center;">
      <div class="hero-img-placeholder" style="width:320px;height:320px;border-radius:50%;background:${rgba(accent, 0.12)};border:2px solid ${rgba(accent, 0.25)};display:flex;align-items:center;justify-content:center;">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="${rgba(accent, 0.5)}" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </div>
    </div>
  </div>
  ${scrollIndicator}
</section>`;
  }

  return `
<section ${aAttr} style="${gradOverlay || `background-color:${bg};`}${pattern}color:${tc};padding:${st.padding ? (() => {
    const padMap = {
      'p-8': '2rem', 'p-12': '3rem', 'p-16': '4rem', 'p-20': '5rem', 'p-24': '6rem',
      'py-12 px-6': '3rem 1.5rem', 'py-16 px-6': '4rem 1.5rem',
      'py-20 px-6': '5rem 1.5rem', 'py-24 px-6': '6rem 1.5rem',
      'py-28 px-6': '7rem 1.5rem',
    };
    return padMap[st.padding] || '5rem 1.5rem';
  })() : '5rem 1.5rem'};position:relative;min-height:${minH};display:flex;align-items:center;overflow:hidden;">
  <div style="max-width:900px;margin:0 auto;text-align:${align};width:100%;">
    ${c.subtitle ? `<p class="hero-eyebrow" style="color:${accent};">${esc(c.subtitle)}</p>` : ''}
    <h1 style="font-size:${hlSize};font-weight:${fw};line-height:.95;margin:0 0 1rem;${hlColor}">${esc(c.title || 'Hello World')}</h1>
    ${c.description ? `<p style="font-size:1.15rem;line-height:1.8;opacity:.72;max-width:600px;margin:0 auto 0;">${esc(c.description)}</p>` : ''}
    ${ctaBtns}
  </div>
  <div style="position:absolute;top:-100px;right:-100px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,${rgba(accent, 0.12)} 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:absolute;bottom:-120px;left:-80px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,${rgba(accent, 0.07)} 0%,transparent 70%);pointer-events:none;"></div>
  ${scrollIndicator}
</section>`;
};

// ── ABOUT ───────────────────────────────────────────────────────────────
const genAbout = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#060912');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#6366f1');
  const pattern = bgPatternCSS(st.bgPattern, accent);
  const aAttr = animAttr(s.animation);
  const layout = st.layout || 'image-right';

  const tags = (c.tags || []);
  const tagsHTML = tags.length > 0
    ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin:1.5rem 0;">
        ${tags.map((t) => {
          const label = typeof t === 'string' ? t : (t.label || t);
          const color = t.color || accent;
          return `<span style="padding:5px 14px;border-radius:100px;font-size:12px;font-weight:500;background:${rgba(color, 0.1)};border:1px solid ${rgba(color, 0.25)};color:${color};">${esc(label)}</span>`;
        }).join('')}
       </div>` : '';

  const resumeBtn = c.showResume
    ? `<a href="${escAttr(c.resumeUrl || '#')}" class="btn-primary" style="background:linear-gradient(135deg,${accent},${rgba(accent, 0.8)});box-shadow:0 12px 28px ${rgba(accent, 0.3)};display:inline-flex;align-items:center;gap:8px;margin-top:1rem;">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15V3M8 11l4 4 4-4M3 19h18"/></svg>
        Download Resume
       </a>` : '';

  const textContent = `
    <div>
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:16px;">About Me</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;line-height:1;margin:0 0 1rem;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'About Me')}</h2>
      <div style="height:2px;width:60px;background:linear-gradient(90deg,${accent},transparent);margin-bottom:1.5rem;border-radius:2px;"></div>
      <p style="font-size:1.05rem;line-height:1.85;opacity:.75;margin:0;">${esc(c.description || 'Add your bio here...')}</p>
      ${tagsHTML}
      ${resumeBtn}
    </div>`;

  const imgContent = c.image
    ? `<div style="flex-shrink:0;display:flex;justify-content:center;">
        <div style="position:relative;width:280px;height:280px;">
          <div style="position:absolute;inset:-3px;border-radius:50%;background:conic-gradient(${accent},${rgba(accent, 0.3)},${accent});animation:about-ring 4s linear infinite;"></div>
          <img src="${escAttr(c.image)}" alt="${esc(c.title || '')}" style="position:absolute;inset:3px;border-radius:50%;width:calc(100% - 6px);height:calc(100% - 6px);object-fit:cover;">
        </div>
       </div>`
    : `<div style="flex-shrink:0;display:flex;justify-content:center;">
        <div style="width:280px;height:280px;border-radius:50%;background:${rgba(accent, 0.08)};border:2px dashed ${rgba(accent, 0.25)};display:flex;align-items:center;justify-content:center;">
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="${rgba(accent, 0.4)}" stroke-width="1.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
       </div>`;

  const stats = c.showStats ? `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:3rem;padding-top:2.5rem;border-top:1px solid ${rgba(accent, 0.12)};">
      ${(c.stats || [{ number: 3, suffix: '+', label: 'Years' }, { number: 20, suffix: '+', label: 'Projects' }, { number: 10, suffix: '+', label: 'Clients' }, { number: 100, suffix: '%', label: 'Dedication' }]).map((st2) =>
        `<div class="stat-item" style="text-align:center;padding:0 16px;">
          <span style="display:block;font-size:2rem;font-weight:900;font-family:'Playfair Display',Georgia,serif;color:${accent};line-height:1;margin-bottom:4px;" data-count="${st2.number}" data-suffix="${esc(st2.suffix || '+')}">${st2.number}${st2.suffix || '+'}</span>
          <div style="height:2px;width:24px;margin:6px auto;border-radius:2px;background:${accent};"></div>
          <span style="font-size:10px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;opacity:.45;">${esc(st2.label)}</span>
        </div>`
      ).join('')}
    </div>` : '';

  if (layout === 'centered') {
    return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}${pattern}position:relative;overflow:hidden;">
  <div style="max-width:780px;margin:0 auto;text-align:center;">
    <div style="display:flex;justify-content:center;margin-bottom:3rem;">${imgContent}</div>
    ${textContent}
    ${stats}
  </div>
</section>`;
  }

  if (layout === 'image-left') {
    return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}${pattern}position:relative;overflow:hidden;">
  <div style="max-width:1100px;margin:0 auto;display:flex;gap:4rem;align-items:center;">
    ${imgContent}
    ${textContent}
  </div>
  ${stats ? `<div style="max-width:1100px;margin:0 auto;">${stats}</div>` : ''}
</section>`;
  }

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}${pattern}position:relative;overflow:hidden;">
  <div style="max-width:1100px;margin:0 auto;display:flex;gap:4rem;align-items:center;">
    ${textContent}
    ${imgContent}
  </div>
  ${stats ? `<div style="max-width:1100px;margin:0 auto;">${stats}</div>` : ''}
</section>`;
};

// ── PROJECTS ────────────────────────────────────────────────────────────
const genProjects = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#0a0f1a');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#f59e0b');
  const aAttr = animAttr(s.animation);
  const cols = c.columns || 3;
  const cardStyle2 = {
    shadow: `background:${hex(st.cardBg, '#0d1220')};box-shadow:0 20px 48px rgba(0,0,0,.4);`,
    border: `background:${hex(st.cardBg, '#0d1220')};border:1px solid ${rgba(accent, 0.2)};`,
    glass: `background:${rgba(bg, 0.6)};backdrop-filter:blur(12px);border:1px solid ${rgba(accent, 0.15)};`,
    flat:  `background:${rgba(accent, 0.05)};`,
  }[st.cardStyle || 'shadow'] || `background:${hex(st.cardBg, '#0d1220')};box-shadow:0 20px 48px rgba(0,0,0,.4);`;

  const projects = (c.projects || []);
  const cards = projects.map((p) => {
    const tagsHTML = (p.tags || []).map((t) =>
      `<span style="padding:3px 10px;border-radius:100px;font-size:11px;background:${rgba(accent, 0.12)};color:${accent};border:1px solid ${rgba(accent, 0.2)};">${esc(t)}</span>`
    ).join('');
    return `
    <div class="proj-card" style="${cardStyle2}border-radius:16px;overflow:hidden;transition:transform .3s ease,box-shadow .3s ease;">
      ${p.image
        ? `<div style="height:200px;overflow:hidden;"><img src="${escAttr(p.image)}" alt="${esc(p.title)}" style="width:100%;height:100%;object-fit:cover;transition:transform .4s ease;"></div>`
        : `<div style="height:160px;display:flex;align-items:center;justify-content:center;background:${rgba(accent, 0.06)};">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${rgba(accent, 0.4)}" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
           </div>`
      }
      <div style="padding:1.25rem;">
        ${p.featured ? `<span style="font-size:10px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:${accent};margin-bottom:8px;display:block;">Featured</span>` : ''}
        <h3 style="font-size:1.1rem;font-weight:700;margin:0 0 8px;color:${tc};">${esc(p.title)}</h3>
        <p style="font-size:.875rem;line-height:1.7;opacity:.65;margin:0 0 1rem;">${esc(p.description)}</p>
        ${tagsHTML ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:1rem;">${tagsHTML}</div>` : ''}
        <div style="display:flex;gap:10px;align-items:center;">
          ${p.liveUrl ? `<a href="${escAttr(p.liveUrl)}" class="btn-primary" target="_blank" style="padding:7px 16px;font-size:12px;background:linear-gradient(135deg,${accent},${rgba(accent, 0.8)});box-shadow:none;">Live →</a>` : ''}
          ${p.githubUrl ? `<a href="${escAttr(p.githubUrl)}" target="_blank" style="font-size:12px;color:${rgba(tc, 0.6)};text-decoration:none;display:flex;align-items:center;gap:4px;transition:color .2s;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
            Code
           </a>` : ''}
        </div>
      </div>
    </div>`;
  }).join('');

  const emptyState = projects.length === 0
    ? `<div style="text-align:center;padding:4rem;opacity:.3;"><p style="font-size:1.1rem;">No projects added yet</p></div>`
    : `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:24px;">${cards}</div>`;

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:3rem;">
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:12px;">Portfolio</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0 0 1rem;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'Projects')}</h2>
      ${c.subtitle ? `<p style="font-size:1.05rem;opacity:.6;">${esc(c.subtitle)}</p>` : ''}
    </div>
    ${emptyState}
  </div>
</section>`;
};

// ── SKILLS ──────────────────────────────────────────────────────────────
const genSkills = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#0f172a');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.barColor || st.accentColor, '#6366f1');
  const aAttr = animAttr(s.animation);
  const skills = (c.skills || []);

  const renderBars = () => skills.map((sk) => {
    const color = sk.color || accent;
    return `
    <div style="margin-bottom:1.25rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:.9rem;font-weight:600;color:${tc};">${esc(sk.name)}</span>
        ${c.showPercentage !== false ? `<span style="font-size:.75rem;color:${color};font-family:monospace;">${sk.level || 0}%</span>` : ''}
      </div>
      <div style="height:6px;border-radius:6px;background:rgba(255,255,255,.06);overflow:hidden;">
        <div class="skill-bar" style="height:100%;border-radius:6px;background:linear-gradient(90deg,${color},${rgba(color, 0.7)});width:0;transition:width 1.2s cubic-bezier(.16,1,.3,1);box-shadow:0 0 12px ${rgba(color, 0.4)};" data-width="${sk.level || 0}%"></div>
      </div>
    </div>`;
  }).join('');

  const renderTags = () => `
    <div style="display:flex;flex-wrap:wrap;gap:10px;">
      ${skills.map((sk) => {
        const color = sk.color || accent;
        return `<div style="display:flex;align-items:center;gap:8px;padding:8px 16px;border-radius:100px;border:1px solid ${rgba(color, 0.25)};background:${rgba(color, 0.08)};color:${color};">
          ${sk.icon ? `<span>${sk.icon}</span>` : ''}
          <span style="font-size:.875rem;font-weight:600;">${esc(sk.name)}</span>
          ${c.showPercentage !== false ? `<span style="font-size:.75rem;opacity:.6;font-family:monospace;">${sk.level}%</span>` : ''}
        </div>`;
      }).join('')}
    </div>`;

  const renderCircles = () => `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:24px;">
      ${skills.map((sk) => {
        const color = sk.color || accent;
        const r = 38; const circ = 2 * Math.PI * r;
        const dash = (sk.level / 100) * circ;
        return `
        <div style="text-align:center;">
          <div style="position:relative;width:96px;height:96px;margin:0 auto 10px;">
            <svg viewBox="0 0 96 96" width="96" height="96" style="transform:rotate(-90deg);">
              <circle cx="48" cy="48" r="${r}" fill="none" stroke="${rgba(color, 0.12)}" stroke-width="7"/>
              <circle class="skill-circle" cx="48" cy="48" r="${r}" fill="none" stroke="${color}" stroke-width="7"
                stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ}" data-dash="${circ - dash}"
                style="transition:stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1);filter:drop-shadow(0 0 6px ${rgba(color, 0.5)})"/>
            </svg>
            <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.9rem;font-weight:700;color:${color};">${sk.level}%</span>
          </div>
          <p style="font-size:.8rem;font-weight:600;margin:0;color:${tc};">${esc(sk.name)}</p>
        </div>`;
      }).join('')}
    </div>`;

  const content = c.displayStyle === 'tags' ? renderTags() :
                  c.displayStyle === 'circles' ? renderCircles() : renderBars();

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}">
  <div style="max-width:900px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:3rem;">
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:12px;">My Stack</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'Skills')}</h2>
    </div>
    ${content}
  </div>
</section>`;
};

// ── CONTACT ─────────────────────────────────────────────────────────────
const genContact = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#060912');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#6366f1');
  const aAttr = animAttr(s.animation);

  const contactInfo = [
    c.email && { icon: `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>`, label: 'Email', value: c.email, href: `mailto:${c.email}` },
    c.phone && { icon: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.12 6.12l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>`, label: 'Phone', value: c.phone, href: `tel:${c.phone}` },
    c.location && { icon: `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>`, label: 'Location', value: c.location, href: null },
  ].filter(Boolean);

  const socialLinks = ['github', 'linkedin', 'twitter', 'instagram', 'dribbble', 'youtube']
    .filter((k) => c[k])
    .map((k) => {
      const icons = {
        github: `<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>`,
        linkedin: `<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>`,
        twitter: `<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>`,
        instagram: `<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>`,
        dribbble: `<circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>`,
        youtube: `<path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>`,
      };
      return `<a href="${escAttr(c[k])}" target="_blank" rel="noopener" style="width:42px;height:42px;border-radius:50%;background:${rgba(accent, 0.1)};border:1px solid ${rgba(accent, 0.2)};display:flex;align-items:center;justify-content:center;color:${accent};text-decoration:none;transition:all .2s;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">${icons[k] || ''}</svg>
      </a>`;
    }).join('');

  const formHTML = c.showForm !== false ? `
    <form style="display:flex;flex-direction:column;gap:14px;" onsubmit="return false;">
      <input type="text" placeholder="Your Name" style="padding:12px 16px;border-radius:10px;border:1px solid ${rgba(accent, 0.2)};background:${rgba(accent, 0.05)};color:${tc};font-size:.9rem;outline:none;transition:border-color .2s;" onfocus="this.style.borderColor='${accent}'" onblur="this.style.borderColor='${rgba(accent, 0.2)}'">
      <input type="email" placeholder="Your Email" style="padding:12px 16px;border-radius:10px;border:1px solid ${rgba(accent, 0.2)};background:${rgba(accent, 0.05)};color:${tc};font-size:.9rem;outline:none;transition:border-color .2s;" onfocus="this.style.borderColor='${accent}'" onblur="this.style.borderColor='${rgba(accent, 0.2)}'">
      <textarea placeholder="Your Message" rows="5" style="padding:12px 16px;border-radius:10px;border:1px solid ${rgba(accent, 0.2)};background:${rgba(accent, 0.05)};color:${tc};font-size:.9rem;outline:none;resize:vertical;transition:border-color .2s;" onfocus="this.style.borderColor='${accent}'" onblur="this.style.borderColor='${rgba(accent, 0.2)}'"></textarea>
      <button type="submit" class="btn-primary" style="background:linear-gradient(135deg,${accent},${rgba(accent, 0.8)});box-shadow:0 12px 28px ${rgba(accent, 0.3)};">Send Message →</button>
    </form>` : '';

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}position:relative;overflow:hidden;">
  <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:start;">
    <div>
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:16px;">Get In Touch</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0 0 1rem;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || "Let's Talk")}</h2>
      ${c.subtitle ? `<p style="font-size:1.05rem;line-height:1.8;opacity:.65;margin:0 0 2rem;">${esc(c.subtitle)}</p>` : ''}
      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:2rem;">
        ${contactInfo.map((info) => `
          <div style="display:flex;align-items:center;gap:14px;">
            <div style="width:44px;height:44px;border-radius:12px;background:${rgba(accent, 0.1)};border:1px solid ${rgba(accent, 0.2)};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${info.icon}</svg>
            </div>
            <div>
              <p style="font-size:10px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;opacity:.4;margin:0 0 2px;">${esc(info.label)}</p>
              ${info.href
                ? `<a href="${escAttr(info.href)}" style="font-size:.9rem;color:${tc};text-decoration:none;">${esc(info.value)}</a>`
                : `<span style="font-size:.9rem;">${esc(info.value)}</span>`
              }
            </div>
          </div>`
        ).join('')}
      </div>
      ${c.showSocial !== false && socialLinks ? `<div style="display:flex;gap:10px;">${socialLinks}</div>` : ''}
    </div>
    <div>${formHTML}</div>
  </div>
</section>`;
};

// ── TESTIMONIALS ──────────────────────────────────────────────────────
const genTestimonials = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#0a0f1a');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#a855f7');
  const aAttr = animAttr(s.animation);
  const items = c.testimonials || [];
  const stars = (n) => Array.from({ length: 5 }, (_, i) =>
    `<svg width="14" height="14" viewBox="0 0 24 24" fill="${i < n ? accent : 'none'}" stroke="${accent}" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  ).join('');

  const cards = items.map((t) => `
    <div style="background:${rgba(accent, 0.04)};border:1px solid ${rgba(accent, 0.12)};border-radius:16px;padding:1.75rem;">
      <div style="display:flex;gap:4px;margin-bottom:14px;">${stars(t.rating || 5)}</div>
      <p style="font-size:.95rem;line-height:1.8;opacity:.75;margin:0 0 1.25rem;font-style:italic;">"${esc(t.quote)}"</p>
      <div style="display:flex;align-items:center;gap:12px;">
        ${t.avatar
          ? `<img src="${escAttr(t.avatar)}" alt="${esc(t.name)}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;">`
          : `<div style="width:44px;height:44px;border-radius:50%;background:${rgba(accent, 0.15)};display:flex;align-items:center;justify-content:center;font-weight:700;color:${accent};font-size:1rem;">${esc((t.name || 'A').charAt(0))}</div>`
        }
        <div>
          <p style="font-size:.9rem;font-weight:700;margin:0;color:${tc};">${esc(t.name)}</p>
          <p style="font-size:.8rem;opacity:.5;margin:0;">${esc(t.role)}${t.company ? ` · ${esc(t.company)}` : ''}</p>
        </div>
      </div>
    </div>`).join('');

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:3rem;">
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:12px;">Testimonials</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'What People Say')}</h2>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px;">${cards || '<p style="text-align:center;opacity:.4;">No testimonials yet</p>'}</div>
  </div>
</section>`;
};

// ── EXPERIENCE ────────────────────────────────────────────────────────
const genExperience = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#0a0f1a');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#f97316');
  const aAttr = animAttr(s.animation);
  const items = c.items || [];

  const cards = items.map((item, i) => `
    <div style="position:relative;padding-left:2.5rem;margin-bottom:2.5rem;">
      <div style="position:absolute;left:0;top:4px;width:22px;height:22px;border-radius:50%;background:${rgba(bg, 1)};border:2px solid ${accent};display:flex;align-items:center;justify-content:center;">
        <div style="width:8px;height:8px;border-radius:50%;background:${accent};"></div>
      </div>
      ${i < items.length - 1 ? `<div style="position:absolute;left:10px;top:26px;width:2px;height:calc(100% + 8px);background:linear-gradient(${accent},transparent);"></div>` : ''}
      <div>
        <span style="font-size:11px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:${accent};margin-bottom:6px;display:block;">${esc(item.period)}</span>
        <h3 style="font-size:1.1rem;font-weight:700;margin:0 0 4px;color:${tc};">${esc(item.role)}</h3>
        <p style="font-size:.9rem;opacity:.6;margin:0 0 10px;font-weight:500;">${esc(item.company)}</p>
        ${item.description ? `<p style="font-size:.875rem;line-height:1.75;opacity:.65;margin:0 0 10px;">${esc(item.description)}</p>` : ''}
        ${(item.tech || []).length > 0
          ? `<div style="display:flex;flex-wrap:wrap;gap:6px;">${item.tech.map((t) => `<span style="padding:3px 10px;border-radius:100px;font-size:11px;background:${rgba(accent, 0.1)};color:${accent};border:1px solid ${rgba(accent, 0.2)};">${esc(t)}</span>`).join('')}</div>`
          : ''}
      </div>
    </div>`).join('');

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}">
  <div style="max-width:800px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:3rem;">
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:12px;">Work History</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'Experience')}</h2>
    </div>
    ${cards || '<p style="text-align:center;opacity:.4;">No experience added yet</p>'}
  </div>
</section>`;
};

// ── EDUCATION ─────────────────────────────────────────────────────────
const genEducation = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#0f172a');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#84cc16');
  const aAttr = animAttr(s.animation);
  const items = c.items || [];

  const cards = items.map((item) => `
    <div style="background:${rgba(accent, 0.04)};border:1px solid ${rgba(accent, 0.15)};border-radius:16px;padding:1.5rem;display:flex;gap:1rem;align-items:flex-start;">
      <div style="width:48px;height:48px;border-radius:12px;background:${rgba(accent, 0.12)};border:1px solid ${rgba(accent, 0.2)};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${item.logo ? `<img src="${escAttr(item.logo)}" alt="" style="width:32px;height:32px;object-fit:contain;">` : `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`}
      </div>
      <div>
        <h3 style="font-size:1rem;font-weight:700;margin:0 0 4px;color:${tc};">${esc(item.degree)}${item.field ? ` in ${esc(item.field)}` : ''}</h3>
        <p style="font-size:.875rem;font-weight:600;color:${accent};margin:0 0 4px;">${esc(item.institution)}</p>
        <p style="font-size:.8rem;opacity:.5;margin:0 0 6px;">${esc(item.period)}${item.gpa ? ` · ${esc(item.gpa)}` : ''}</p>
      </div>
    </div>`).join('');

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}">
  <div style="max-width:900px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:3rem;">
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:12px;">Academic Background</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'Education')}</h2>
    </div>
    <div style="display:flex;flex-direction:column;gap:16px;">${cards || '<p style="text-align:center;opacity:.4;">No education added yet</p>'}</div>
  </div>
</section>`;
};

// ── SERVICES ─────────────────────────────────────────────────────────
const genServices = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#0a0f1a');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#eab308');
  const aAttr = animAttr(s.animation);
  const services = c.services || [];

  const cards = services.map((svc) => `
    <div class="svc-card" style="background:${rgba(accent, 0.04)};border:1px solid ${rgba(accent, 0.15)};border-radius:16px;padding:2rem;transition:transform .3s ease,border-color .3s ease;">
      ${svc.icon ? `<div style="font-size:2rem;margin-bottom:1rem;">${esc(svc.icon)}</div>` : `<div style="width:48px;height:48px;border-radius:14px;background:${rgba(accent, 0.12)};border:1px solid ${rgba(accent, 0.2)};display:flex;align-items:center;justify-content:center;margin-bottom:1rem;"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>`}
      <h3 style="font-size:1.1rem;font-weight:700;margin:0 0 10px;color:${tc};">${esc(svc.title)}</h3>
      ${svc.price ? `<p style="font-size:.875rem;font-weight:700;color:${accent};margin:0 0 10px;">${esc(svc.price)}</p>` : ''}
      <p style="font-size:.875rem;line-height:1.75;opacity:.65;margin:0 0 1rem;">${esc(svc.description)}</p>
      ${(svc.features || []).length > 0
        ? `<ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px;">
            ${svc.features.map((f) => `<li style="font-size:.8rem;opacity:.7;display:flex;align-items:center;gap:6px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>${esc(f)}</li>`).join('')}
           </ul>`
        : ''}
    </div>`).join('');

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:3rem;">
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:12px;">What I Offer</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'Services')}</h2>
      ${c.subtitle ? `<p style="font-size:1.05rem;opacity:.6;margin-top:1rem;">${esc(c.subtitle)}</p>` : ''}
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px;">${cards || '<p style="text-align:center;opacity:.4;">No services added yet</p>'}</div>
  </div>
</section>`;
};

// ── BLOG ─────────────────────────────────────────────────────────────
const genBlog = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#0f172a');
  const tc = hex(st.textColor, '#f1f5f9');
  const accent = hex(st.accentColor, '#14b8a6');
  const aAttr = animAttr(s.animation);
  const posts = c.posts || [];

  const cards = posts.map((p) => `
    <a href="${escAttr(p.url || '#')}" style="text-decoration:none;display:block;background:${rgba(accent, 0.04)};border:1px solid ${rgba(accent, 0.12)};border-radius:16px;overflow:hidden;transition:transform .3s ease;">
      ${p.image ? `<div style="height:180px;overflow:hidden;"><img src="${escAttr(p.image)}" alt="${esc(p.title)}" style="width:100%;height:100%;object-fit:cover;transition:transform .4s ease;"></div>` : `<div style="height:120px;background:${rgba(accent, 0.06)};display:flex;align-items:center;justify-content:center;"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="${rgba(accent, 0.4)}" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg></div>`}
      <div style="padding:1.25rem;">
        ${(p.tags || []).length > 0 ? `<div style="display:flex;gap:6px;margin-bottom:10px;">${p.tags.slice(0, 2).map((t) => `<span style="padding:2px 8px;border-radius:100px;font-size:10px;font-weight:600;background:${rgba(accent, 0.12)};color:${accent};">${esc(t)}</span>`).join('')}</div>` : ''}
        <h3 style="font-size:1rem;font-weight:700;margin:0 0 8px;color:${tc};">${esc(p.title)}</h3>
        <p style="font-size:.85rem;line-height:1.7;opacity:.6;margin:0 0 12px;">${esc(p.excerpt)}</p>
        ${p.date ? `<span style="font-size:.75rem;opacity:.4;">${esc(p.date)}</span>` : ''}
      </div>
    </a>`).join('');

  return `
<section ${aAttr} style="${sectionStyle(st, { bg, text: tc })}">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:3rem;">
      <p style="font-size:11px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:${accent};margin-bottom:12px;">Writing</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;margin:0;color:${tc};font-family:'Playfair Display',Georgia,serif;">${esc(c.title || 'Blog')}</h2>
      ${c.subtitle ? `<p style="font-size:1.05rem;opacity:.6;margin-top:1rem;">${esc(c.subtitle)}</p>` : ''}
    </div>
    <div style="display:grid;grid-template-columns:repeat(${c.columns || 3},1fr);gap:24px;">${cards || '<p style="text-align:center;opacity:.4;">No posts added yet</p>'}</div>
  </div>
</section>`;
};

// ── FOOTER ───────────────────────────────────────────────────────────
const genFooter = (s) => {
  const c = s.content || {};
  const st = s.styles || {};
  const bg = hex(st.bgColor, '#060912');
  const tc = hex(st.textColor, '#94a3b8');
  const accent = hex(st.accentColor, '#6366f1');

  return `
<footer style="background-color:${bg};color:${tc};padding:2.5rem 1.5rem;border-top:1px solid rgba(255,255,255,.05);">
  <div style="max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
    <p style="font-size:.875rem;opacity:.6;margin:0;">${esc(c.copyright || '© 2024 Your Name. All rights reserved.')}</p>
    ${c.backToTop !== false ? `<a href="#" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;" style="display:flex;align-items:center;gap:6px;color:${accent};font-size:.8rem;font-weight:600;text-decoration:none;opacity:.7;transition:opacity .2s;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      Back to top
    </a>` : ''}
  </div>
</footer>`;
};

/* ═══════════════════════════════════════════════════════════════════════
   MASTER HTML GENERATOR
═══════════════════════════════════════════════════════════════════════ */
const GENERATORS = {
  hero:         genHero,
  navbar:       genNavbar,
  about:        genAbout,
  projects:     genProjects,
  skills:       genSkills,
  contact:      genContact,
  footer:       genFooter,
  testimonials: genTestimonials,
  experience:   genExperience,
  education:    genEducation,
  services:     genServices,
  blog:         genBlog,
};

const buildHTML = (sections) => {
  const visibleSections = sections.filter((s) => s.visible !== false);
  const body = visibleSections.map((s) => {
    const gen = GENERATORS[s.type];
    if (!gen) return `<!-- Unknown section type: ${esc(s.type)} -->`;
    try { return gen(s); } catch (e) { return `<!-- Error rendering ${esc(s.type)}: ${esc(e.message)} -->`; }
  }).join('\n');

  const title = visibleSections.find((s) => s.type === 'hero')?.content?.title || 'My Portfolio';
  const accent = visibleSections[0]?.styles?.accentColor || '#6366f1';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    /* ── Reset ── */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', system-ui, sans-serif; overflow-x: hidden; }
    img { max-width: 100%; display: block; }

    /* ── Typography ── */
    h1,h2,h3 { font-family: 'Playfair Display', Georgia, serif; }

    /* ── Buttons ── */
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 12px 26px; border-radius: 100px;
      font-size: 13px; font-weight: 600; color: #fff;
      text-decoration: none; border: none; cursor: pointer;
      position: relative; overflow: hidden;
      transition: transform .25s ease, box-shadow .25s ease;
    }
    .btn-primary:hover { transform: translateY(-2px); }
    .btn-primary::after {
      content: ''; position: absolute; inset: 0;
      background: rgba(255,255,255,.12);
      transform: translateX(-100%) skewX(-18deg);
      transition: transform .4s ease;
    }
    .btn-primary:hover::after { transform: translateX(120%) skewX(-18deg); }
    .btn-secondary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 11px 22px; border-radius: 100px;
      font-size: 13px; font-weight: 500;
      text-decoration: none; background: transparent;
      border: 1px solid; cursor: pointer;
      transition: all .22s ease;
    }
    .btn-secondary:hover { opacity: .85; transform: translateY(-1px); }

    /* ── Navbar ── */
    .nav-link {
      color: inherit; text-decoration: none;
      padding: 6px 10px; border-radius: 7px; font-size: 14px;
      transition: all .2s ease;
    }
    .nav-link:hover { opacity: .7; }
    .nav-cta {
      color: #fff; text-decoration: none;
      padding: 8px 20px; border-radius: 100px; font-size: 13px; font-weight: 600;
      background: linear-gradient(135deg, ${accent}, ${rgba(accent, 0.75)});
      transition: transform .2s ease, box-shadow .2s ease;
    }
    .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 20px ${rgba(accent, 0.35)}; }
    .nv-ul:hover { text-decoration: underline; }
    .nv-sc { transition: transform .2s ease !important; }
    .nv-sc:hover { transform: scale(1.06) !important; }
    .nv-cl:hover { color: ${accent} !important; }
    .hb { display: block; width: 22px; height: 2px; background: currentColor; border-radius: 2px; transition: all .3s ease; }
    .mob-link { display: block; padding: 10px 14px; text-decoration: none; border-radius: 8px; font-size: 15px; transition: background .2s; }
    .mob-link:hover { background: rgba(255,255,255,.06); }

    /* ── Eyebrow ── */
    .hero-eyebrow {
      font-size: 11px; font-weight: 700;
      letter-spacing: .26em; text-transform: uppercase;
      margin-bottom: 16px;
    }

    /* ── Project cards ── */
    .proj-card:hover { transform: translateY(-6px); box-shadow: 0 32px 64px rgba(0,0,0,.5) !important; }
    .proj-card:hover img { transform: scale(1.05); }

    /* ── Service cards ── */
    .svc-card:hover { transform: translateY(-4px) !important; border-color: ${rgba(accent, 0.35)} !important; }

    /* ── Scroll animations ── */
    [data-anim] { opacity: 0; }
    [data-anim].anim-done { opacity: 1; }

    @keyframes aFade        { from{ opacity:0; transform:translateY(28px) } to{ opacity:1; transform:none } }
    @keyframes aSlideUp     { from{ opacity:0; transform:translateY(56px) } to{ opacity:1; transform:none } }
    @keyframes aSlideLeft   { from{ opacity:0; transform:translateX(-48px) } to{ opacity:1; transform:none } }
    @keyframes aSlideRight  { from{ opacity:0; transform:translateX(48px)  } to{ opacity:1; transform:none } }
    @keyframes aSlideDown   { from{ opacity:0; transform:translateY(-40px) } to{ opacity:1; transform:none } }
    @keyframes aZoom        { from{ opacity:0; transform:scale(.88) } to{ opacity:1; transform:none } }
    @keyframes aZoomOut     { from{ opacity:0; transform:scale(1.1) } to{ opacity:1; transform:none } }
    @keyframes aBounce      { 0%{opacity:0;transform:translateY(64px)} 55%{transform:translateY(-10px)} 75%{transform:translateY(5px)} 100%{opacity:1;transform:none} }
    @keyframes aElastic     { 0%{opacity:0;transform:scale(.5)} 55%{transform:scale(1.08)} 80%{transform:scale(.97)} 100%{opacity:1;transform:none} }
    @keyframes aFlipX       { from{opacity:0;transform:perspective(600px) rotateX(70deg)} to{opacity:1;transform:none} }
    @keyframes aFlipY       { from{opacity:0;transform:perspective(600px) rotateY(70deg)} to{opacity:1;transform:none} }
    @keyframes aBlur        { from{opacity:0;filter:blur(14px)} to{opacity:1;filter:none} }
    @keyframes aRotate      { from{opacity:0;transform:rotate(-9deg) scale(.9)} to{opacity:1;transform:none} }
    @keyframes about-ring   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

    /* ── Responsive ── */
    @media (max-width: 900px) {
      .nav-links { display: none !important; }
      #ham-btn { display: flex !important; }
      [style*="grid-template-columns: 1fr 1fr"],
      [style*="grid-template-columns:1fr 1fr"] { grid-template-columns: 1fr !important; gap: 2rem !important; }
    }
    @media (max-width: 700px) {
      [style*="grid-template-columns: repeat(3"],
      [style*="grid-template-columns:repeat(3"] { grid-template-columns: 1fr !important; }
      [style*="grid-template-columns: repeat(2"],
      [style*="grid-template-columns:repeat(2"] { grid-template-columns: 1fr !important; }
    }
  </style>
</head>
<body>

${body}

<script>
/* ── Scroll-reveal ── */
const animMap = {
  fade:'aFade',
  'slide-up':'aSlideUp', 'slide-down':'aSlideDown',
  'slide-left':'aSlideLeft', 'slide-right':'aSlideRight',
  zoom:'aZoom','zoom-out':'aZoomOut',
  bounce:'aBounce',elastic:'aElastic',
  'flip-x':'aFlipX','flip-y':'aFlipY',
  blur:'aBlur',rotate:'aRotate',
};
const animated = document.querySelectorAll('[data-anim]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const kf = animMap[el.dataset.anim] || 'aFade';
    const dur = el.dataset.dur || 700;
    const delay = el.dataset.delay || 0;
    const ease = el.dataset.ease || 'cubic-bezier(.16,1,.3,1)';
    el.style.animation = kf + ' ' + dur + 'ms ' + ease + ' ' + delay + 'ms both';
    el.classList.add('anim-done');
    observer.unobserve(el);
  });
}, { threshold: 0.1 });
animated.forEach(el => observer.observe(el));

/* ── Skill bars ── */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.skill-bar').forEach(b => { b.style.width = b.dataset.width; });
    e.target.querySelectorAll('.skill-circle').forEach(c => { c.style.strokeDashoffset = c.dataset.dash; });
    barObs.unobserve(e.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll('section').forEach(s => barObs.observe(s));

/* ── Mobile nav ── */
const ham = document.getElementById('ham-btn');
const mob = document.getElementById('mob-menu');
if (ham && mob) {
  ham.addEventListener('click', () => {
    const open = mob.style.display === 'block';
    mob.style.display = open ? 'none' : 'block';
    ham.classList.toggle('open', !open);
  });
}
/* ── Navbar shrink ── */
const nav = document.getElementById('site-nav');
if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.boxShadow = '0 4px 24px rgba(0,0,0,.2)';
      nav.style.backdropFilter = 'blur(20px)';
    } else {
      nav.style.boxShadow = '';
      nav.style.backdropFilter = '';
    }
  }, { passive: true });
}
/* ── Stat count-up ── */
const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const ease = t => 1 - Math.pow(1 - t, 4);
      const raf = now => {
        const p = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(ease(p) * target) + suffix;
        if (p < 1) requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    });
    statObs.unobserve(e.target);
  });
}, { threshold: 0.4 });
document.querySelectorAll('section').forEach(s => statObs.observe(s));
</script>
</body>
</html>`;
};

/* ═══════════════════════════════════════════════════════════════════════
   EXPORT BUTTON UI
═══════════════════════════════════════════════════════════════════════ */
const BTN_CSS = `
  @keyframes eb-pulse { 0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,.4)} 50%{box-shadow:0 0 0 10px rgba(99,102,241,0)} }
  @keyframes eb-spin  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes eb-slide { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
  @keyframes eb-check { from{stroke-dashoffset:24} to{stroke-dashoffset:0} }
  .eb-root * { box-sizing: border-box; }
  .eb-root { position: fixed; bottom: 24px; right: 24px; z-index: 9999; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; font-family: 'DM Sans', system-ui, sans-serif; }
  .eb-pill { display: flex; align-items: center; gap: 10px; padding: 13px 22px; border-radius: 100px;
    background: #0d1220; border: 1px solid #1e2a3a; color: #e2e8f0;
    cursor: pointer; font-size: 13px; font-weight: 600;
    transition: all .25s cubic-bezier(.175,.885,.32,1.275); white-space: nowrap; outline: none; }
  .eb-pill:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,0,0,.5), 0 0 0 1px #243044; }
  .eb-pill.active { background: linear-gradient(135deg,#6366f1,#8b5cf6);
    border-color: transparent; box-shadow: 0 12px 32px rgba(99,102,241,.45); animation: eb-pulse 2s ease-in-out infinite; }
  .eb-pill.success { background: #052e16; border-color: #166534; color: #4ade80; animation: none; }
  .eb-icon { width: 16px; height: 16px; flex-shrink: 0; }
  .eb-spin { animation: eb-spin .8s linear infinite; }
  .eb-secondary { padding: 8px 16px; font-size: 12px; background: transparent;
    border: 1px solid #1e2a3a; border-radius: 100px; color: #64748b;
    cursor: pointer; font-family: inherit; font-weight: 500; transition: all .2s ease; outline: none; }
  .eb-secondary:hover { border-color: #334155; color: #94a3b8; transform: translateY(-1px); }
  .eb-badge { background: #0d1220; border: 1px solid #1e2a3a; border-radius: 8px;
    padding: 8px 14px; font-size: 11px; color: #475569; animation: eb-slide .3s ease both; }
  .eb-check { stroke-dasharray: 24; stroke-dashoffset: 24; animation: eb-check .4s ease .1s forwards; }
`;

let _btnCSSInjected = false;
const injectBtnCSS = () => {
  if (_btnCSSInjected || typeof document === 'undefined') return;
  const el = document.createElement('style');
  el.textContent = BTN_CSS;
  document.head.appendChild(el);
  _btnCSSInjected = true;
};

export const ExportButton = () => {
  injectBtnCSS();

  const { sections } = useStore();
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const visible = sections.filter((s) => s.visible !== false);

  const doExport = useCallback(() => {
    setStatus('loading');
    setTimeout(() => {
      try {
        const html = buildHTML(sections);
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'portfolio.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setStatus('success');
        setTimeout(() => setStatus('idle'), 2800);
      } catch (e) {
        console.error('Export failed:', e);
        setStatus('idle');
      }
    }, 400);
  }, [sections]);

  const doPreview = useCallback(() => {
    try {
      const html = buildHTML(sections);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (e) {
      console.error('Preview failed:', e);
    }
  }, [sections]);

  return (
    <div className="eb-root">
      {/* Section count badge */}
      {visible.length > 0 && status === 'idle' && (
        <div className="eb-badge">
          {visible.length} section{visible.length !== 1 ? 's' : ''} · ready to export
        </div>
      )}

      {/* Preview button */}
      {status === 'idle' && (
        <button className="eb-secondary" onClick={doPreview} title="Open live preview in new tab">
          <svg className="eb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display:'inline',verticalAlign:'middle',marginRight:5 }}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
          </svg>
          Preview
        </button>
      )}

      {/* Main export button */}
      <button
        className={`eb-pill${status === 'loading' ? ' active' : ''}${status === 'success' ? ' success' : ''}`}
        onClick={doExport}
        disabled={status === 'loading' || sections.length === 0}
      >
        {status === 'loading' && (
          <svg className="eb-icon eb-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
        )}
        {status === 'success' && (
          <svg className="eb-icon" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polyline className="eb-check" points="7 13 10 16 17 9"/>
          </svg>
        )}
        {status === 'idle' && (
          <svg className="eb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        )}
        {status === 'loading' ? 'Building…' : status === 'success' ? 'Downloaded!' : 'Export HTML'}
      </button>
    </div>
  );
};