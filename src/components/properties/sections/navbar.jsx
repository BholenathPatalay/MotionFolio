import React from 'react';
import { Field, Input, Select, Toggle, ChipGroup, Panel } from '../atoms';
import ColorPicker from '../ColorPicker';
import { AnimationPanel } from '../animation';
import {
  AnimationIcon, MobileIcon, TypographyIcon, ColorIcon,
  BrandIcon, LinksIcon, StyleIcon, HoverIcon, BehaviourIcon
} from '../icons';

// Google Fonts – all widely available and loaded via @import in index.css
const PORTFOLIO_FONTS = [
  { label: 'Inter (Modern Sans)', value: "'Inter', sans-serif" },
  { label: 'Poppins (Clean Geometric)', value: "'Poppins', sans-serif" },
  { label: 'Roboto (Android Standard)', value: "'Roboto', sans-serif" },
  { label: 'Montserrat (Bold Friendly)', value: "'Montserrat', sans-serif" },
  { label: 'Open Sans (Readable)', value: "'Open Sans', sans-serif" },
  { label: 'Playfair Display (Elegant Serif)', value: "'Playfair Display', serif" },
  { label: 'Merriweather (Traditional Serif)', value: "'Merriweather', serif" },
  { label: 'Space Grotesk (Modern Tech)', value: "'Space Grotesk', sans-serif" },
  { label: 'Plus Jakarta Sans (Trendy)', value: "'Plus Jakarta Sans', sans-serif" },
  { label: 'DM Sans (Clean Minimalist)', value: "'DM Sans', sans-serif" },
  { label: 'Outfit (Sleek Geometric)', value: "'Outfit', sans-serif" },
  { label: 'Manrope (Readable UI)', value: "'Manrope', sans-serif" },
  { label: 'Urbanist (Geometric)', value: "'Urbanist', sans-serif" },
  { label: 'Lexend (Accessible)', value: "'Lexend', sans-serif" },
  { label: 'Syne (Artistic Display)', value: "'Syne', sans-serif" },
  { label: 'JetBrains Mono (Code)', value: "'JetBrains Mono', monospace" },
  { label: 'Fira Code (Dev Font)', value: "'Fira Code', monospace" },
];

export const NavbarSettings = ({ selected, handleContentChange, handleStyleChange, updateSectionAnimation }) => {
  const handleLinkChange = (idx, field, value) => {
    const newLinks = [...(selected.content.links || [])];
    newLinks[idx] = { ...newLinks[idx], [field]: value };
    handleContentChange('links', newLinks);
  };

  const addLink = () => {
    handleContentChange('links', [...(selected.content.links || []), { label: 'Link', url: '#' }]);
  };

  const removeLink = (idx) => {
    const newLinks = [...(selected.content.links || [])];
    newLinks.splice(idx, 1);
    handleContentChange('links', newLinks);
  };

  const content = selected.content;
  const styles = selected.styles;

  return (
    <>
      {/* Brand Panel */}
      <Panel title="Brand" icon={<BrandIcon size={18} />}>
        <Field label="Logo Text">
          <Input
            value={content.logo || ''}
            onChange={(e) => handleContentChange('logo', e.target.value)}
            placeholder="Your Brand"
          />
        </Field>
        <Field label="Logo Image URL">
          <Input
            value={content.logoImage || ''}
            onChange={(e) => handleContentChange('logoImage', e.target.value)}
            placeholder="https://..."
          />
        </Field>
        <Toggle
          label="Gradient Logo"
          checked={content.logoGradient || false}
          onChange={(v) => handleContentChange('logoGradient', v)}
        />
      </Panel>

      {/* Navigation Links Panel */}
      <Panel title="Navigation Links" icon={<LinksIcon size={18} />}>
        <div className="space-y-2 mb-3">
          {(content.links || []).map((link, idx) => (
            <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-3">
              <div className="flex gap-2 mb-2">
                <Input
                  placeholder="Label"
                  value={link.label}
                  onChange={(e) => handleLinkChange(idx, 'label', e.target.value)}
                />
                <Input
                  placeholder="URL"
                  value={link.url}
                  onChange={(e) => handleLinkChange(idx, 'url', e.target.value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={link.isButton || false}
                    onChange={(e) => handleLinkChange(idx, 'isButton', e.target.checked)}
                    className="accent-indigo-500"
                  />
                  CTA Button
                </label>
                <button
                  onClick={() => removeLink(idx)}
                  className="text-xs text-red-400 hover:text-red-300 transition-colors"
                >
                  ✕ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addLink}
          className="w-full py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors"
        >
          + Add Link
        </button>
        <Field label="Active Link">
          <Select
            value={content.activeLink || ''}
            onChange={(e) => handleContentChange('activeLink', e.target.value)}
          >
            <option value="">None</option>
            {(content.links || []).map((l) => (
              <option key={l.label} value={l.label}>{l.label}</option>
            ))}
          </Select>
        </Field>
      </Panel>

      {/* Active Link Style Panel */}
      <Panel title="Active Link Style" icon={<StyleIcon size={18} />}>
        <Field label="Style Type">
          <ChipGroup
            options={[
              { value: 'none', label: 'None' },
              { value: 'pill', label: 'Moving Pill' },
              { value: 'underline', label: 'Simple Accent' },
            ]}
            value={content.activeStyle?.type || 'pill'}
            onChange={(v) => handleContentChange('activeStyle', { ...content.activeStyle, type: v })}
          />
        </Field>
        {content.activeStyle?.type === 'pill' && (
          <Field label="Pill Background Accent">
            <ColorPicker
              value={content.activeStyle?.bgHex || '#6366f1'}
              onChange={(v) => handleContentChange('activeStyle', { ...content.activeStyle, bgHex: v })}
            />
          </Field>
        )}
      </Panel>

      {/* Hover Effects Panel */}
      <Panel title="Hover Effects (Pro GSAP)" icon={<HoverIcon size={18} />}>
        <Field label="Link Hover Physics">
          <Select
            value={content.linkHoverEffect || 'magnetic'}
            onChange={(e) => handleContentChange('linkHoverEffect', e.target.value)}
          >
            <option value="magnetic">Magnetic Pull (Track Mouse)</option>
            <option value="elastic-pop">Elastic Pop (Bounce)</option>
            <option value="3d-rotate">3D Axis Rotate</option>
            <option value="glitch">Cyberpunk Glitch</option>
            <option value="neon-pulse">Neon Pulse</option>
            <option value="scale">Smooth Scale</option>
            <option value="none">None</option>
          </Select>
        </Field>
      </Panel>

      {/* Entrance Animation Panel */}
      <Panel title="Entrance Animation" icon={<AnimationIcon size={18} />}>
        <Field label="Effect Type">
          <Select
            value={content.entranceAnimation?.type || 'skew-up'}
            onChange={(e) => handleContentChange('entranceAnimation', { ...content.entranceAnimation, type: e.target.value })}
          >
            <option value="skew-up">Skew & Stagger Up</option>
            <option value="3d-flip">3D Perspective Flip</option>
            <option value="blur-reveal">Blur Reveal</option>
            <option value="spring-drop">Spring Drop (Elastic)</option>
            <option value="cinematic-pan">Cinematic Pan Scale</option>
            <option value="fade-down">Classic Fade Down</option>
            <option value="none">None</option>
          </Select>
        </Field>
      </Panel>

      {/* Mobile Menu Panel */}
      <Panel title="Mobile Menu Setup" icon={<MobileIcon size={18} />}>
        <Field label="Drawer Reveal">
          <Select
            value={content.mobileMenuAnimation?.drawer || 'liquid'}
            onChange={(e) => handleContentChange('mobileMenuAnimation', { ...content.mobileMenuAnimation, drawer: e.target.value })}
          >
            <option value="liquid">Liquid Expand (Clip‑Path)</option>
            <option value="3d-fold">3D Fold Down</option>
            <option value="slide-down">Slide Down</option>
          </Select>
        </Field>
        <Field label="Item Stagger Anim">
          <Select
            value={content.mobileMenuAnimation?.item || 'stagger-skew'}
            onChange={(e) => handleContentChange('mobileMenuAnimation', { ...content.mobileMenuAnimation, item: e.target.value })}
          >
            <option value="stagger-skew">Skew Up Stagger</option>
            <option value="3d-flip-in">3D Flip In</option>
            <option value="slide-up-fade">Slide Up & Blur Fade</option>
            <option value="bounce-in">Bounce In</option>
          </Select>
        </Field>
        <Field label="Hamburger Morph">
          <Select
            value={content.hamburgerAnimation || 'morph-cross'}
            onChange={(e) => handleContentChange('hamburgerAnimation', e.target.value)}
          >
            <option value="morph-cross">Morph to Cross</option>
            <option value="spin-cross">Spin & Cross</option>
            <option value="arrow-left">Arrow Left</option>
          </Select>
        </Field>
      </Panel>

      {/* Behaviour Panel */}
      <Panel title="Behaviour" icon={<BehaviourIcon size={18} />}>
        <Toggle
          label="Sticky / Fixed Top"
          checked={content.sticky || true}
          onChange={(v) => handleContentChange('sticky', v)}
        />
        <Toggle
          label="Smooth Shrink on Scroll"
          checked={content.shrinkOnScroll || false}
          onChange={(v) => handleContentChange('shrinkOnScroll', v)}
        />
        <Toggle
          label="Glassmorphism (Blur Background)"
          checked={content.glassmorphism || false}
          onChange={(v) => handleContentChange('glassmorphism', v)}
        />
        <Toggle
          label="Hide on scroll down"
          checked={content.hideOnScroll || false}
          onChange={(v) => handleContentChange('hideOnScroll', v)}
        />
      </Panel>

      {/* Colors & Typography Panel */}
      <Panel title="Colors & Typography" icon={<TypographyIcon size={18} />}>
        <div className="space-y-4">
          <Field label="Active Context Text Font Family">
            <Select
              value={content.fontFamily || "'Inter', sans-serif"}
              onChange={(e) => handleContentChange('fontFamily', e.target.value)}
            >
              {PORTFOLIO_FONTS.map((font, idx) => (
                <option key={idx} value={font.value}>
                  {font.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Foreground / Text Component Active Primary Context">
            <ColorPicker
              value={content.textColor || '#1e293b'}
              onChange={(v) => handleContentChange('textColor', v)}
            />
          </Field>

          <Field label="Theme Default Context Navbar (Visual Container Accent Palette)">
            <ColorPicker
              value={content.backgroundColor || '#ffffff'}
              onChange={(v) => handleContentChange('backgroundColor', v)}
            />
          </Field>
        </div>
      </Panel>

      {/* Global Animation Panel (section‑level animation) */}
      <AnimationPanel selected={selected} updateSectionAnimation={updateSectionAnimation} />
    </>
  );
};