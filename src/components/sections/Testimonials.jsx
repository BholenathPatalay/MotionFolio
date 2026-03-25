import React, { useRef, useLayoutEffect } from 'react';
import { Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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

const Testimonials = ({ content = {}, styles = {}, isEditing = false, animation = {} }) => {
  const testimonials = content.testimonials || [];
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  // Typography
  const {
    fontFamilyHeadline = "'Playfair Display', serif",
    fontFamilyBody = "'DM Sans', sans-serif",
    fontSizeScale = 1
  } = styles;

  const titleColor = styles.titleColor || styles.textColor || 'inherit';
  const textColor  = styles.textColor || 'inherit';
  const accentColor = styles.accentColor || '#6366f1';
  const bgColor    = styles.bgColor || '#f9fafb';

  useLayoutEffect(() => {
    if (animation?.enabled === false || animation?.type === 'none') return;
    const animType = animation?.type || 'slide-up';
    if (!GSAP_ENTRANCE[animType]) return;

    const fromVars = { ...GSAP_ENTRANCE[animType] };
    const dur   = (Number(animation?.duration) || 800) / 1000;
    const delay = (Number(animation?.delay)    || 0)   / 1000;
    const ease  = animation?.ease || fromVars.ease;
    const stagger = Number(animation?.stagger) || 0.15;

    const ctx = gsap.context(() => {
      const targets = cardsRef.current.filter(Boolean);
      const tl = gsap.timeline({
        scrollTrigger: animation?.scrollTrigger?.enabled !== false ? {
          trigger: sectionRef.current,
          start: animation?.scrollTrigger?.start || 'top 85%',
          once: true,
        } : undefined
      });

      tl.from(sectionRef.current.querySelector('h2'), {
        y: 30, opacity: 0, duration: 0.6, ease: 'power3.out'
      })
      .from(targets, {
        ...fromVars,
        duration: dur,
        stagger,
        ease,
        clearProps: 'all'
      }, "-=0.3");
    }, sectionRef);

    return () => ctx.revert();
  }, [
    animation?.enabled,
    animation?.type,
    animation?.duration,
    animation?.delay,
    animation?.stagger,
    animation?.ease,
    JSON.stringify(animation?.scrollTrigger),
    testimonials
  ]);

  return (
    <section
      ref={sectionRef}
      id={content.anchorId}
      className={`py-16 px-6 ${isEditing ? 'ring-2 ring-blue-500' : ''}`}
      style={{ backgroundColor: bgColor, color: textColor, fontFamily: fontFamilyBody }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          style={{ fontFamily: fontFamilyHeadline, color: titleColor, fontSize: `${2.25 * fontSizeScale}rem` }}
        >
          {content.title || 'Testimonials'}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div 
              key={idx} 
              ref={el => cardsRef.current[idx] = el}
              className="p-6 rounded-xl shadow-md transition-all duration-300 hover:shadow-xl"
              style={{ backgroundColor: `${accentColor}05`, border: `1px solid ${accentColor}10` }}
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="italic mb-4 opacity-80" style={{ fontSize: `${1 * fontSizeScale}rem`, fontFamily: fontFamilyBody }}>"{item.text}"</p>
              <div>
                <p className="font-bold" style={{ fontFamily: fontFamilyHeadline, color: accentColor }}>{item.author}</p>
                <p className="text-sm opacity-60" style={{ fontFamily: fontFamilyBody }}>{item.role}</p>
              </div>
            </div>
          ))}
        </div>
        {testimonials.length === 0 && (
          <div className="text-center py-12 opacity-50">No testimonials added yet.</div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;