import React, { useState, useRef, useLayoutEffect } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from 'lucide-react';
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

const Contact = ({ content = {}, styles = {}, isEditing = false, animation = {} }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const sectionRef = useRef(null);

  // Typography
  const titleFont  = styles.fontFamilyHeadline || 'inherit';
  const bodyFont   = styles.fontFamilyBody     || 'inherit';
  const fontScale  = styles.fontSizeScale      || 1;
  const titleColor = styles.titleColor  || (styles.textColor || '#ffffff');
  const textColor  = styles.textColor   || '#ffffff';
  const accentColor = styles.accentColor || '#6366f1';
  const bgColor    = styles.bgColor || '#0f172a';

  useLayoutEffect(() => {
    if (animation?.enabled === false || animation?.type === 'none') return;
    const animType = animation?.type || 'fade';
    if (!GSAP_ENTRANCE[animType]) return;

    const fromVars = { ...GSAP_ENTRANCE[animType] };
    const dur   = (Number(animation?.duration) || 700) / 1000;
    const delay = (Number(animation?.delay)    || 0)   / 1000;
    const ease  = animation?.ease || fromVars.ease;

    const ctx = gsap.context(() => {
      const tween = gsap.from(sectionRef.current, {
        ...fromVars,
        duration: dur,
        delay,
        ease,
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
    animation?.ease,
    JSON.stringify(animation?.scrollTrigger)
  ]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const socialLinks = [
    { icon: Github,   href: content.github,    label: 'GitHub' },
    { icon: Linkedin, href: content.linkedin,  label: 'LinkedIn' },
    { icon: Twitter,  href: content.twitter,   label: 'Twitter' },
  ].filter((s) => s.href);

  const isSplit = styles?.layout !== 'centered';

  return (
    <section
      ref={sectionRef}
      id={content.anchorId}
      className={`relative py-16 px-6 ${isEditing ? 'ring-2 ring-blue-500' : ''}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="font-bold mb-2"
            style={{
              fontFamily: titleFont,
              color: titleColor,
              fontSize: `${2.25 * fontScale}rem`,
            }}
          >
            {content.title || "Let's Talk"}
          </h2>
          {content.subtitle && (
            <p className="opacity-80" style={{ fontFamily: bodyFont, fontSize: `${1 * fontScale}rem` }}>
              {content.subtitle}
            </p>
          )}
        </div>

        <div className={`grid gap-12 ${isSplit ? 'md:grid-cols-2' : 'grid-cols-1 max-w-2xl mx-auto'}`}>
          {/* Contact Info */}
          <div className="space-y-6">
            {content.email && (
              <div className="flex items-center gap-4">
                <Mail size={24} style={{ color: accentColor }} />
                <div>
                  <p className="font-semibold" style={{ fontFamily: bodyFont }}>Email</p>
                  <a href={`mailto:${content.email}`} className="hover:underline opacity-80" style={{ fontFamily: bodyFont }}>
                    {content.email}
                  </a>
                </div>
              </div>
            )}
            {content.phone && (
              <div className="flex items-center gap-4">
                <Phone size={24} style={{ color: accentColor }} />
                <div>
                  <p className="font-semibold" style={{ fontFamily: bodyFont }}>Phone</p>
                  <a href={`tel:${content.phone}`} className="opacity-80" style={{ fontFamily: bodyFont }}>{content.phone}</a>
                </div>
              </div>
            )}
            {content.location && (
              <div className="flex items-center gap-4">
                <MapPin size={24} style={{ color: accentColor }} />
                <div>
                  <p className="font-semibold" style={{ fontFamily: bodyFont }}>Location</p>
                  <p className="opacity-80" style={{ fontFamily: bodyFont }}>{content.location}</p>
                </div>
              </div>
            )}
            {content.showSocial !== false && socialLinks.length > 0 && (
              <div className="flex gap-4 pt-4">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full transition hover:scale-110"
                    style={{ backgroundColor: `${accentColor}25` }}
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Contact Form */}
          {content.showForm !== false && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text" name="name" placeholder="Your name"
                value={formData.name} onChange={handleChange} required
                className="w-full px-4 py-2 rounded-lg border focus:outline-none"
                style={{
                  backgroundColor: `${textColor}10`,
                  borderColor: `${textColor}25`,
                  color: textColor,
                  fontFamily: bodyFont,
                }}
              />
              <input
                type="email" name="email" placeholder="Your email"
                value={formData.email} onChange={handleChange} required
                className="w-full px-4 py-2 rounded-lg border focus:outline-none"
                style={{
                  backgroundColor: `${textColor}10`,
                  borderColor: `${textColor}25`,
                  color: textColor,
                  fontFamily: bodyFont,
                }}
              />
              <textarea
                name="message" rows={4} placeholder="Your message"
                value={formData.message} onChange={handleChange} required
                className="w-full px-4 py-2 rounded-lg border focus:outline-none resize-none"
                style={{
                  backgroundColor: `${textColor}10`,
                  borderColor: `${textColor}25`,
                  color: textColor,
                  fontFamily: bodyFont,
                }}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2 rounded-lg font-semibold transition hover:opacity-90 hover:scale-105"
                style={{ backgroundColor: accentColor, color: '#fff', fontFamily: bodyFont }}
              >
                Send Message <Send size={16} />
              </button>
              {submitted && <p className="text-green-400 text-sm">Message sent successfully!</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;