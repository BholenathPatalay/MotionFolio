import React, { useState, useRef, useEffect, useCallback, useLayoutEffect, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../../store/useStore';

gsap.registerPlugin(ScrollTrigger);

const Navbar = ({ content = {}, styles = {}, isEditing = false }) => {
  const { sections, updateSection } = useStore();

  // Find the navbar section id – assumes only one navbar
  const navbarId = useMemo(() => {
    const navbar = sections.find(s => s.type === 'navbar');
    return navbar?.id;
  }, [sections]);

  // Helper to update navbar content
  const updateNavbarContent = (field, value) => {
    if (navbarId) {
      updateSection(navbarId, { content: { ...content, [field]: value } });
    }
  };

  // Destructure content with defaults
  const {
    logo = 'Portfolio',
    logoImage,
    logoGradient = false,
    links = [],
    activeLink,
    activeStyle = { type: 'pill', bgHex: '#6366f1' },
    linkHoverEffect = 'magnetic',
    mobileMenuEnabled = true,
    mobileBreakpoint = 'md',
    sticky = true,
    shrinkOnScroll = false,
    hideOnScroll = false,
    glassmorphism = true,
    entranceAnimation = { type: 'skew-up', duration: 1000, delay: 0, easing: 'power4.out' },
    mobileMenuAnimation = { drawer: 'liquid', item: 'stagger-skew', itemDelay: 60 },
    hamburgerAnimation = 'morph-cross',
    fontFamily: contentFontFamily,
    fontSize = '1rem',
    fontWeight = '500',
    letterSpacing = 'normal',
    textTransform = 'none',
    backgroundColor = '#ffffff',
    backgroundGradient = null,
    textColor = '#1e293b',
    activeColor = '#6366f1',
    hoverColor = '#6366f1',
    shadow = 'sm',
    borderRadius = 'none',
    padding = 'py-4 px-6',
    hamburgerColor = '#1e293b',
  } = content;

  // Global Typography from styles (passed via builder)
  const globalHeadlineFont = styles?.fontFamilyHeadline;
  const globalBodyFont = styles?.fontFamilyBody;

  // Final fonts: priority to global unless specific contentFontFamily is set and global is missing
  const activeNavFont = globalBodyFont || contentFontFamily || "'Inter', sans-serif";
  const activeLogoFont = globalHeadlineFont || activeNavFont;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  const navRef = useRef(null);
  const navContainerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileItemsRef = useRef([]);
  const linkRefs = useRef([]);
  const hamburgerRefs = useRef([]);
  const pillRef = useRef(null);

  // --- 1. Master Entrance Animations ---
  useLayoutEffect(() => {
    if (entranceAnimation.type === 'none') return;

    const ctx = gsap.context(() => {
      const { type, duration, delay, easing } = entranceAnimation;
      const t = duration / 1000;
      const d = delay / 1000;

      const animConfig = {
        'fade-down': { y: -50, opacity: 0 },
        'spring-drop': { y: -100, opacity: 0, ease: 'elastic.out(1, 0.4)', duration: t * 1.5 },
        'blur-reveal': { y: -20, opacity: 0, filter: 'blur(20px)', ease: 'power4.out' },
        '3d-flip': { rotateX: 90, transformOrigin: '50% 0%', opacity: 0, perspective: 1000 },
        'cinematic-pan': { scale: 1.1, opacity: 0, filter: 'blur(10px)', ease: 'power3.inOut' },
        'skew-up': { y: 40, skewY: 5, opacity: 0, ease: 'back.out(1.2)' },
      }[type] || { y: -20, opacity: 0 };

      gsap.fromTo(
        navContainerRef.current,
        animConfig,
        {
          y: 0,
          skewY: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          duration: t,
          delay: d,
          ease: animConfig.ease || easing,
          clearProps: 'transform,filter',
        }
      );

      // Stagger animate the list items
      if (linkRefs.current.length > 0) {
        gsap.fromTo(linkRefs.current.filter(Boolean),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: d + 0.2, clearProps: 'transform' }
        );
      }

      // Initial pill position
      const activeIdx = links.findIndex(l => l.label === activeLink);
      if (activeIdx !== -1 && linkRefs.current[activeIdx] && (activeStyle.type === 'pill' || activeStyle.type === 'underline')) {
        const el = linkRefs.current[activeIdx];
        gsap.set(pillRef.current, {
          x: el.offsetLeft,
          y: activeStyle.type === 'underline' ? el.offsetHeight - 2 : 0,
          width: el.offsetWidth,
          height: activeStyle.type === 'underline' ? 2 : el.offsetHeight,
          opacity: 1,
        });
      }
    }, navRef);

    return () => ctx.revert();
  }, [entranceAnimation, links]);

  // --- 2. Slidable Pill Geometry Tracking ---
  useEffect(() => {
    const activeIdx = links.findIndex(l => l.label === activeLink);
    const targetEl = linkRefs.current[activeIdx];

    if (targetEl && pillRef.current && (activeStyle.type === 'pill' || activeStyle.type === 'underline')) {
      gsap.to(pillRef.current, {
        x: targetEl.offsetLeft,
        y: activeStyle.type === 'underline' ? targetEl.offsetHeight - 2 : 0,
        width: targetEl.offsetWidth,
        height: activeStyle.type === 'underline' ? 2 : targetEl.offsetHeight,
        duration: 0.6,
        ease: 'power3.inOut',
        backgroundColor: activeStyle.bgHex || activeColor,
        opacity: 1,
      });
    }
  }, [activeLink, activeStyle, links, activeColor]);

  // --- 3. Scroll‑Spy Integration ---
  useEffect(() => {
    const triggers = links.map(link => {
      const section = document.getElementById(link.label.toLowerCase());
      if (section) {
        return ScrollTrigger.create({
          trigger: section,
          start: 'top 30%',
          end: 'bottom 30%',
          onEnter: () => updateNavbarContent('activeLink', link.label),
          onEnterBack: () => updateNavbarContent('activeLink', link.label),
        });
      }
      return null;
    });

    return () => triggers.forEach(t => t?.kill());
  }, [links]);

  // --- 4. Smooth Scroll Actions (Shrink & Hide) ---
  const handleScroll = useCallback(() => {
    const y = window.scrollY;

    if (shrinkOnScroll) {
      const isScrolled = y > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
        gsap.to(navContainerRef.current, {
          paddingTop: isScrolled ? '0.5rem' : '1rem',
          paddingBottom: isScrolled ? '0.5rem' : '1rem',
          duration: 0.5,
          ease: 'power3.out',
        });
      }
    }

    if (hideOnScroll) {
      const isHidden = y > lastScrollY.current && y > 100;
      if (isHidden !== hidden) {
        setHidden(isHidden);
        gsap.to(navRef.current, {
          yPercent: isHidden ? -100 : 0,
          duration: 0.6,
          ease: isHidden ? 'power4.inOut' : 'expo.out',
        });
      }
      lastScrollY.current = y;
    }
  }, [shrinkOnScroll, hideOnScroll, scrolled, hidden]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // --- 5. Mobile Menu & Hamburger Logic ---
  useEffect(() => {
    if (!mobileMenuEnabled) return;

    const ctx = gsap.context(() => {
      if (hamburgerRefs.current.length === 3) {
        const [top, mid, btm] = hamburgerRefs.current;
        if (mobileOpen) {
          if (hamburgerAnimation === 'morph-cross') {
            gsap.to(mid, { scaleX: 0, opacity: 0, duration: 0.2 });
            gsap.to(top, { y: 8, rotate: 45, duration: 0.5, ease: 'back.out(1.5)' });
            gsap.to(btm, { y: -8, rotate: -45, duration: 0.5, ease: 'back.out(1.5)' });
          } else if (hamburgerAnimation === 'spin-cross') {
            gsap.to(mid, { opacity: 0, duration: 0.2 });
            gsap.to(top, { y: 8, duration: 0.2, onComplete: () => gsap.to(top, { rotate: 225, duration: 0.4, ease: 'power3.out' }) });
            gsap.to(btm, { y: -8, duration: 0.2, onComplete: () => gsap.to(btm, { rotate: 135, duration: 0.4, ease: 'power3.out' }) });
          } else if (hamburgerAnimation === 'arrow-left') {
            gsap.to(mid, { scaleX: 1, x: -4, duration: 0.4, ease: 'power3.out' });
            gsap.to(top, { width: 12, x: -6, y: 5, rotate: -45, transformOrigin: 'left center', duration: 0.4, ease: 'back.out(1.5)' });
            gsap.to(btm, { width: 12, x: -6, y: -5, rotate: 45, transformOrigin: 'left center', duration: 0.4, ease: 'back.out(1.5)' });
          }
        } else {
          gsap.to([top, mid, btm], { y: 0, rotate: 0, scaleX: 1, opacity: 1, duration: 0.5, ease: 'power3.out' });
        }
      }

      const menu = mobileMenuRef.current;
      const items = mobileItemsRef.current.filter(Boolean);

      if (mobileOpen) {
        gsap.set(menu, { display: 'block' });

        if (mobileMenuAnimation.drawer === 'liquid') {
          gsap.fromTo(
            menu,
            { clipPath: 'circle(0% at 90% 10%)', opacity: 0 },
            { clipPath: 'circle(150% at 90% 10%)', opacity: 1, duration: 0.8, ease: 'power4.inOut' }
          );
        } else if (mobileMenuAnimation.drawer === '3d-fold') {
          gsap.fromTo(
            menu,
            { rotateX: -90, transformOrigin: 'top', opacity: 0 },
            { rotateX: 0, opacity: 1, duration: 0.7, ease: 'back.out(1)' }
          );
        } else {
          gsap.fromTo(
            menu,
            { height: 0, opacity: 0 },
            { height: 'auto', opacity: 1, duration: 0.5, ease: 'expo.out' }
          );
        }

        if (items.length) {
          const itemConfig = {
            'stagger-skew': { y: 30, skewY: 5, opacity: 0 },
            '3d-flip-in': { rotateX: 90, opacity: 0, transformOrigin: '50% 50% -20px' },
            'slide-up-fade': { y: 20, opacity: 0, filter: 'blur(5px)' },
            'bounce-in': { scale: 0.5, opacity: 0 },
          }[mobileMenuAnimation.item] || { x: -20, opacity: 0 };

          gsap.fromTo(
            items,
            itemConfig,
            {
              x: 0,
              y: 0,
              skewY: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              filter: 'blur(0px)',
              stagger: mobileMenuAnimation.itemDelay / 1000,
              duration: 0.6,
              ease: 'power3.out',
              delay: 0.2,
            }
          );
        }
      } else {
        gsap.to(items, {
          opacity: 0,
          y: -15,
          duration: 0.3,
          stagger: -0.03,
          ease: 'power2.in',
        });
        gsap.to(menu, {
          height: mobileMenuAnimation.drawer === 'liquid' || mobileMenuAnimation.drawer === '3d-fold' ? 'auto' : 0,
          opacity: 0,
          clipPath: mobileMenuAnimation.drawer === 'liquid' ? 'circle(0% at 90% 10%)' : undefined,
          rotateX: mobileMenuAnimation.drawer === '3d-fold' ? -90 : 0,
          duration: 0.5,
          ease: 'power3.inOut',
          delay: 0.1,
          onComplete: () => gsap.set(menu, { display: 'none' }),
        });
      }
    }, navRef);

    return () => ctx.revert();
  }, [mobileOpen, mobileMenuAnimation, hamburgerAnimation]);

  // --- 6. Hover Effects ---
  const handleMouseMove = e => {
    if (linkHoverEffect !== 'magnetic') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * 0.3,
      y: y * 0.3,
      scale: 1.1,
      color: hoverColor,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleLinkHover = (e, isActive) => {
    const el = e.currentTarget;
    if (linkHoverEffect === 'magnetic') return;

    const config = {
      scale: { scale: 1.05, color: hoverColor, duration: 0.2, ease: 'power2.out' },
      'elastic-pop': { scale: 1.15, color: hoverColor, duration: 0.6, ease: 'elastic.out(1.2, 0.4)' },
      '3d-rotate': { rotateY: 15, rotateX: 10, scale: 1.1, color: hoverColor, duration: 0.3 },
      glitch: {
        skewX: 10,
        x: 2,
        color: hoverColor,
        duration: 0.1,
        yoyo: true,
        repeat: 3,
        onComplete: () => gsap.set(el, { skewX: 0, x: 0 }),
      },
      'neon-pulse': {
        color: hoverColor,
        textShadow: `0 0 10px ${hoverColor}, 0 0 20px ${hoverColor}`,
        duration: 0.4,
        yoyo: true,
        repeat: -1,
      },
    }[linkHoverEffect] || { color: hoverColor };

    gsap.to(el, config);
  };

  const handleLinkLeave = (e, isActive) => {
    const el = e.currentTarget;
    gsap.killTweensOf(el);
    gsap.to(el, {
      scale: 1,
      x: 0,
      y: 0,
      skewX: 0,
      rotateX: 0,
      rotateY: 0,
      textShadow: 'none',
      color: activeStyle.type === 'pill' && isActive ? '#fff' : textColor,
      duration: 0.4,
      ease: 'power3.out',
    });
  };

  // --- Styles ---
  const navStyle = {
    fontFamily: activeNavFont,
    fontSize,
    fontWeight,
    letterSpacing,
    textTransform,
    color: textColor,
    ...(glassmorphism
      ? {}
      : {
          backgroundColor: backgroundGradient
            ? `linear-gradient(135deg, ${backgroundGradient.from}, ${backgroundGradient.to})`
            : backgroundColor,
        }),
  };
  const glassClass = glassmorphism ? 'bg-white/70 backdrop-blur-xl border-b border-white/20' : '';

  return (
    <nav
      ref={navRef}
      className={`${sticky ? 'fixed top-0 left-0 right-0 z-[100]' : 'relative'} ${
        shadow !== 'none' ? `shadow-${shadow}` : ''
      } ${glassClass} ${borderRadius !== 'none' ? borderRadius : ''} w-full transition-colors duration-300`}
      style={navStyle}
    >
      <div ref={navContainerRef} className={`max-w-7xl mx-auto flex items-center justify-between ${padding}`}>
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 relative group z-10"
          onMouseEnter={e => linkHoverEffect === 'elastic-pop' && gsap.to(e.currentTarget, { scale: 1.05, duration: 0.4, ease: 'elastic.out' })}
          onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, duration: 0.3 })}
        >
          {logoImage ? (
            <img src={logoImage} alt={logo} className="h-8 w-auto" />
          ) : (
            <span
              className={`text-xl font-bold tracking-tight ${
                logoGradient ? 'bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent' : ''
              }`}
              style={{ fontFamily: activeLogoFont }}
            >
              {logo}
            </span>
          )}
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex relative items-center bg-slate-100/50 dark:bg-black/10 p-1 rounded-full border border-black/5 z-10 perspective-[1000px]">
          {(activeStyle.type === 'pill' || activeStyle.type === 'underline') && (
            <div
              ref={pillRef}
              className={`absolute z-0 shadow-md pointer-events-none ${activeStyle.type === 'pill' ? 'rounded-full' : 'rounded-none'}`}
              style={{ opacity: 0 }}
            />
          )}
          <ul className="flex items-center gap-1 relative z-10">
            {links.map((link, idx) => {
              const isActive = link.label === activeLink;
              if (link.isButton) {
                return (
                  <li key={idx}>
                    <a
                      href={link.url || '#'}
                      className="inline-block px-6 py-2 rounded-full text-white text-sm font-semibold shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                      style={{ background: `linear-gradient(135deg, ${activeColor}, ${activeColor}dd)` }}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              }
              return (
                <li key={idx} style={{ perspective: 1000 }}>
                  <button
                    ref={el => (linkRefs.current[idx] = el)}
                    onClick={() => updateNavbarContent('activeLink', link.label)}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={e => handleLinkHover(e, isActive)}
                    onMouseLeave={e => handleLinkLeave(e, isActive)}
                    className="px-4 py-2 text-sm font-medium rounded-full block transition-colors will-change-transform"
                    style={{
                      color: isActive 
                        ? (activeStyle.type === 'pill' ? '#fff' : activeColor)
                        : textColor,
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Hamburger */}
        {mobileMenuEnabled && (
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 z-20 flex flex-col justify-center items-center gap-1.5 w-10 h-10"
            style={{ color: hamburgerColor }}
          >
            <span ref={el => (hamburgerRefs.current[0] = el)} className="w-6 h-0.5 bg-current block rounded-full" />
            <span ref={el => (hamburgerRefs.current[1] = el)} className="w-6 h-0.5 bg-current block rounded-full" />
            <span ref={el => (hamburgerRefs.current[2] = el)} className="w-6 h-0.5 bg-current block rounded-full" />
          </button>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuEnabled && (
        <div
          ref={mobileMenuRef}
          className="md:hidden absolute top-full left-0 w-full bg-inherit backdrop-blur-xl border-b border-white/10 shadow-2xl overflow-hidden perspective-[1000px]"
          style={{ display: 'none' }}
        >
          <ul className="flex flex-col space-y-2 pb-8 pt-4 px-6">
            {links.map((link, idx) => (
              <li key={idx} ref={el => (mobileItemsRef.current[idx] = el)}>
                <a
                  href={link.url || '#'}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-3 px-4 rounded-xl font-medium ${
                    link.isButton
                      ? 'text-center text-white shadow-lg mt-4'
                      : 'hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                  style={{
                    ...(link.isButton
                      ? { background: `linear-gradient(135deg, ${activeColor}, ${activeColor}cc)` }
                      : {}),
                    color:
                      !link.isButton && link.label === activeLink && activeStyle.type !== 'pill'
                        ? activeColor
                        : undefined,
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;