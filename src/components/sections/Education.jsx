import React, { useRef, useLayoutEffect } from "react";
import { Calendar, MapPin } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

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

const DEFAULT_EDUCATION = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Stanford University",
    year: "2018 - 2022",
    location: "Stanford, CA",
    description: "Graduated with honors. Coursework: Data Structures, Algorithms, Artificial Intelligence, Web Development.",
    image: "",
  },
  {
    degree: "Master of Business Administration",
    institution: "Harvard Business School",
    year: "2023 - 2025",
    location: "Boston, MA",
    description: "Specialization in Technology Management and Innovation.",
    image: "",
  },
];

const Education = ({ content = {}, styles = {}, isEditing = false, animation = {} }) => {
  const sectionRef = useRef();
  const cardsRef = useRef([]);

  const educationItems = content?.education?.length ? content.education : DEFAULT_EDUCATION;

  // Typography & Colors
  const titleFont  = styles.fontFamilyHeadline || 'inherit';
  const bodyFont   = styles.fontFamilyBody     || 'inherit';
  const fontScale  = styles.fontSizeScale      || 1;
  const titleColor = styles.titleColor    || "#111111";
  const textColor  = styles.textColor     || "#374151";
  const bgColor    = styles.bgColor       || "#f9fafb";
  const bgGradient = styles.bgGradient    || "";
  const cardBg     = styles.cardBg        || "#ffffff";
  const cardRadius = styles.cardRadius    || 16;
  const timelineColor = styles.timelineColor || "#cbd5e1";
  const theme = styles.theme || "default";

  useLayoutEffect(() => {
    if (animation?.enabled === false || animation?.type === 'none') return;
    const animType = animation?.type || 'slide-up';
    if (!GSAP_ENTRANCE[animType]) return;

    const fromVars = { ...GSAP_ENTRANCE[animType] };
    const dur   = (Number(animation?.duration) || 700) / 1000;
    const delay = (Number(animation?.delay)    || 0)   / 1000;
    const ease  = animation?.ease || fromVars.ease;
    const stagger = Number(animation?.stagger) || 0;

    const ctx = gsap.context(() => {
      const targets = stagger > 0 && cardsRef.current.length ? cardsRef.current : sectionRef.current;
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
          start: animation?.scrollTrigger?.start || 'top 85%',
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

  const getCardStyle = () => {
    const base = {
      background: cardBg,
      borderRadius: `${cardRadius}px`,
      padding: "24px",
      transition: "all 0.3s ease",
      color: textColor,
      fontFamily: bodyFont,
    };
    if (theme === "glass") {
      return {
        ...base,
        backdropFilter: "blur(12px)",
        background: "rgba(255,255,255,0.1)",
        border: "1px solid rgba(255,255,255,0.2)",
      };
    }
    if (theme === "neumorphism") {
      return {
        ...base,
        background: cardBg,
        boxShadow: "8px 8px 15px #bebebe, -8px -8px 15px #ffffff",
      };
    }
    return base;
  };

  const sectionBg = bgGradient ? { background: bgGradient } : { background: bgColor };

  return (
    <section
      ref={sectionRef}
      id={content.anchorId}
      className={`relative ${isEditing ? 'ring-2 ring-blue-500' : ''}`}
      style={{ padding: "80px 24px", ...sectionBg }}
    >
      <h2
        style={{
          textAlign: "center",
          fontWeight: "bold",
          fontFamily: titleFont,
          fontSize: `${2.5 * fontScale}rem`,
          color: titleColor,
          marginBottom: "64px",
        }}
      >
        {content?.title || "Education"}
      </h2>

      {!content?.education?.length && (
        <div style={{ textAlign: "center", fontSize: "14px", color: textColor, marginBottom: "24px", fontStyle: "italic", opacity: 0.7 }}>
          ⚡ Example items shown. Add your own education in the settings panel.
        </div>
      )}

      <div style={{ position: "relative", maxWidth: "1024px", margin: "0 auto" }}>
        {/* Timeline line */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            width: "4px",
            height: "100%",
            background: timelineColor,
            transform: "translateX(-50%)",
          }}
        />

        {educationItems.map((item, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            style={{ position: "relative", width: "100%", marginBottom: "48px" }}
          >
            <div
              style={{
                width: "calc(50% - 32px)",
                marginLeft: idx % 2 === 0 ? "auto" : 0,
                marginRight: idx % 2 === 0 ? 0 : "auto",
              }}
            >
              <div style={getCardStyle()}>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.institution}
                    style={{ width: "48px", height: "48px", objectFit: "contain", marginBottom: "12px" }}
                  />
                )}
                <h3 style={{ fontWeight: "bold", fontSize: `${1.125 * fontScale}rem`, marginBottom: "4px", fontFamily: titleFont }}>
                  {item.degree}
                </h3>
                <p style={{ opacity: 0.8, marginBottom: "8px", fontFamily: bodyFont }}>{item.institution}</p>

                <div style={{ display: "flex", gap: "16px", fontSize: `${0.875 * fontScale}rem`, opacity: 0.7, marginBottom: "12px", fontFamily: bodyFont }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Calendar size={14} /> {item.year}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <MapPin size={14} /> {item.location}
                  </span>
                </div>

                <p style={{ opacity: 0.9, fontFamily: bodyFont }}>{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;