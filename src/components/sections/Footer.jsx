import React from 'react';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = ({ content = {}, styles = {}, isEditing = false }) => {
  const {
    fontFamilyHeadline = "'Playfair Display', serif",
    fontFamilyBody = "'DM Sans', sans-serif",
    fontSizeScale = 1
  } = styles;

  const textColor = styles.textColor || '#9ca3af';
  const bgColor   = styles.bgColor   || '#0f172a';

  const socialLinks = [
    { icon: Github, href: content.github },
    { icon: Linkedin, href: content.linkedin },
    { icon: Twitter, href: content.twitter },
  ].filter(s => s.href);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id={content.anchorId}
      className={`relative py-8 px-6 ${isEditing ? 'ring-2 ring-blue-500' : ''}`}
      style={{ backgroundColor: bgColor, color: textColor, fontFamily: fontFamilyBody }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm" style={{ fontSize: `${0.875 * fontSizeScale}rem` }}>
          {content.copyright || `© ${new Date().getFullYear()} Your Name. All rights reserved.`}
        </div>

        {content.showSocial !== false && socialLinks.length > 0 && (
          <div className="flex gap-4">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        )}

        {content.backToTop !== false && (
          <button
            onClick={scrollToTop}
            className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        )}
      </div>
    </footer>
  );
};

export default Footer;