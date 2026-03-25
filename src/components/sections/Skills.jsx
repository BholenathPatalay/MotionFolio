import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Full GSAP entrance presets (mirrors Hero)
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

const DEFAULT_SKILLS = [
  { name: 'React', level: 90, icon: '⚛️' },
  { name: 'JavaScript', level: 85, icon: '🟨' },
  { name: 'Node.js', level: 80, icon: '🟢' },
  { name: 'TypeScript', level: 75, icon: '🔷' },
  { name: 'CSS / Tailwind', level: 85, icon: '🎨' },
  { name: 'MongoDB', level: 70, icon: '🍃' },
];

const Skills = ({ content = {}, styles = {}, isEditing = false, animation = {} }) => {
  const skills = content.skills?.length ? content.skills : DEFAULT_SKILLS;
  const displayStyle = content.displayStyle || 'bars';
  const showPercentage = content.showPercentage !== false;

  const sectionRef = useRef(null);
  const itemsRef   = useRef([]);

  // Typography from styles
  const titleFont   = styles.fontFamilyHeadline || 'inherit';
  const bodyFont    = styles.fontFamilyBody     || 'inherit';
  const fontScale   = styles.fontSizeScale      || 1;
  const titleColor  = styles.titleColor  || styles.textColor || 'inherit';
  const textColor   = styles.textColor   || 'inherit';
  const barColor    = styles.barColor    || '#6366f1';
  const bgColor     = styles.bgColor     || '#ffffff';

  // Section-level entrance animation
  useLayoutEffect(() => {
    if (animation?.enabled === false || animation?.type === 'none') return;
    const animType = animation?.type || 'slide-up';
    if (!GSAP_ENTRANCE[animType]) return;

    const fromVars = { ...GSAP_ENTRANCE[animType] };
    const dur   = (Number(animation?.duration)  || 700) / 1000;
    const delay = (Number(animation?.delay)     || 0)   / 1000;
    const ease  = animation?.ease || fromVars.ease;

    const ctx = gsap.context(() => {
      // Stagger items if stagger > 0
      const stagger = Number(animation?.stagger) || 0;
      const targets = stagger > 0 && itemsRef.current.length
        ? itemsRef.current
        : sectionRef.current;

      const tween = gsap.from(targets, {
        ...fromVars,
        duration: dur,
        delay,
        ease,
        stagger: stagger > 0 ? stagger : 0,
        clearProps: 'all',
      });

      if (animation?.scrollTrigger?.enabled !== false) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: animation?.scrollTrigger?.start || 'top 88%',
          animation: tween,
          once: true,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [
    animation?.enabled,
    animation?.type,
    animation?.duration,
    animation?.delay,
    animation?.stagger,
    animation?.ease,
    JSON.stringify(animation?.scrollTrigger)
  ]);

  // Bar progress animation
  useLayoutEffect(() => {
    if (displayStyle !== 'bars' || content.animateBars === false) return;
    const ctx = gsap.context(() => {
      gsap.from('.skill-bar-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [displayStyle, content.animateBars]);

  const renderBars = () => (
    <div className="space-y-4">
      {skills.map((skill, idx) => (
        <div
          key={idx}
          ref={(el) => (itemsRef.current[idx] = el)}
        >
          <div className="flex justify-between mb-1">
            <span className="font-medium" style={{ color: textColor, fontFamily: bodyFont, fontSize: `${0.9 * fontScale}rem` }}>
              {skill.icon && <span className="mr-2">{skill.icon}</span>}
              {skill.name}
            </span>
            {showPercentage && (
              <span className="text-sm" style={{ color: barColor }}>
                {skill.level}%
              </span>
            )}
          </div>
          <div className="w-full h-2 rounded-full" style={{ backgroundColor: `${barColor}25` }}>
            <div
              className="skill-bar-fill h-2 rounded-full"
              style={{ width: `${skill.level}%`, backgroundColor: barColor }}
            />
          </div>
        </div>
      ))}
    </div>
  );

  const renderCircles = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {skills.map((skill, idx) => (
        <div
          key={idx}
          ref={(el) => (itemsRef.current[idx] = el)}
          className="flex flex-col items-center gap-2"
        >
          <div className="relative w-20 h-20">
            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke={`${barColor}25`} strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15.9" fill="none"
                stroke={barColor} strokeWidth="3"
                strokeDasharray={`${skill.level}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold" style={{ color: barColor, fontFamily: bodyFont }}>
              {skill.level}%
            </span>
          </div>
          <span className="text-sm font-medium text-center" style={{ color: textColor, fontFamily: bodyFont }}>
            {skill.icon && <span className="mr-1">{skill.icon}</span>}
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );

  const renderTags = () => (
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, idx) => (
        <span
          key={idx}
          ref={(el) => (itemsRef.current[idx] = el)}
          className="px-4 py-2 rounded-full text-sm font-medium border transition-all hover:scale-105"
          style={{
            backgroundColor: `${barColor}18`,
            borderColor: `${barColor}50`,
            color: barColor,
            fontFamily: bodyFont,
            fontSize: `${0.875 * fontScale}rem`,
          }}
        >
          {skill.icon && <span className="mr-1">{skill.icon}</span>}
          {skill.name} {showPercentage && `· ${skill.level}%`}
        </span>
      ))}
    </div>
  );

  const renderGrid = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {skills.map((skill, idx) => (
        <div
          key={idx}
          ref={(el) => (itemsRef.current[idx] = el)}
          className="flex flex-col items-center gap-2 p-4 rounded-xl border text-center transition-all hover:shadow-md"
          style={{
            borderColor: `${barColor}30`,
            backgroundColor: `${barColor}08`,
          }}
        >
          {skill.icon && <span className="text-2xl">{skill.icon}</span>}
          <span className="text-sm font-semibold" style={{ color: textColor, fontFamily: bodyFont }}>{skill.name}</span>
          {showPercentage && (
            <span className="text-xs font-bold" style={{ color: barColor, fontFamily: bodyFont }}>{skill.level}%</span>
          )}
        </div>
      ))}
    </div>
  );

  const renderMap = { bars: renderBars, circles: renderCircles, tags: renderTags, grid: renderGrid };
  const renderSkills = renderMap[displayStyle] || renderBars;

  return (
    <section
      ref={sectionRef}
      id={content.anchorId}
      className={`relative py-16 px-6 ${isEditing ? 'ring-2 ring-blue-500' : ''}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: titleFont, color: titleColor, fontSize: `${2.25 * fontScale}rem` }}
          >
            {content.title || 'Skills'}
          </h2>
          {content.subtitle && (
            <p className="opacity-70 max-w-xl mx-auto" style={{ fontFamily: bodyFont }}>
              {content.subtitle}
            </p>
          )}
          {!content.skills?.length && (
            <p className="text-sm opacity-50 mt-2 italic">⚡ Example skills shown. Add your own in the settings panel.</p>
          )}
        </div>
        {renderSkills()}
      </div>
    </section>
  );
};

export default Skills;