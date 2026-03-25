import React from 'react';
import { Field, Input, Textarea, Toggle, ColorSwatch, ChipGroup, Panel } from '../atoms';
import { AnimationPanel } from '../animation';
import { TypographySettings } from '../TypographySettings';
import { ContactIcon } from '../icons';

export const ContactSettings = ({ selected, handleContentChange, handleStyleChange, updateSectionAnimation }) => (
  <>
    <Panel title="Content" icon={<ContactIcon size={18} />}>
      <Field label="Title"><Input value={selected.content.title || "Let's Talk"} onChange={(e) => handleContentChange('title', e.target.value)} /></Field>
      <Field label="Subtitle"><Textarea rows={2} value={selected.content.subtitle || ''} placeholder="I'm open to opportunities..." onChange={(e) => handleContentChange('subtitle', e.target.value)} /></Field>
      <Field label="Email"><Input value={selected.content.email || ''} placeholder="you@email.com" onChange={(e) => handleContentChange('email', e.target.value)} /></Field>
      <Field label="Phone"><Input value={selected.content.phone || ''} placeholder="+91 xxxx xxxxxx" onChange={(e) => handleContentChange('phone', e.target.value)} /></Field>
      <Field label="Location"><Input value={selected.content.location || ''} placeholder="City, Country" onChange={(e) => handleContentChange('location', e.target.value)} /></Field>
      <Toggle label="Show contact form" checked={selected.content.showForm !== false} onChange={(v) => handleContentChange('showForm', v)} />
      <Toggle label="Show social links" checked={selected.content.showSocial !== false} onChange={(v) => handleContentChange('showSocial', v)} />
    </Panel>

    <Panel title="Social Links" icon={<ContactIcon size={18} />}>
      {['github', 'linkedin', 'twitter', 'instagram', 'youtube', 'dribbble'].map((s) => (
        <Field key={s} label={s.charAt(0).toUpperCase() + s.slice(1)}>
          <Input value={selected.content[s] || ''} placeholder={`https://${s}.com/...`}
            onChange={(e) => handleContentChange(s, e.target.value)} />
        </Field>
      ))}
    </Panel>

    <TypographySettings styles={selected.styles || {}} handleStyleChange={handleStyleChange} />

    <Panel title="Style Settings" icon={<ContactIcon size={18} />}>
      <Field label="Layout">
        <ChipGroup
          options={[{ value: 'split', label: 'Split' }, { value: 'centered', label: 'Centered' }, { value: 'card', label: 'Card' }]}
          value={selected.styles?.layout || 'split'}
          onChange={(v) => handleStyleChange('layout', v)}
        />
      </Field>
      <Field label="Title Color">
        <ColorSwatch value={selected.styles?.titleColor || '#ffffff'} onChange={(v) => handleStyleChange('titleColor', v)} label="Title" />
      </Field>
      <Field label="Text Color">
        <ColorSwatch value={selected.styles?.textColor || '#ffffff'} onChange={(v) => handleStyleChange('textColor', v)} label="Text" />
      </Field>
      <Field label="Accent Color">
        <ColorSwatch value={selected.styles?.accentColor || '#6366f1'} onChange={(v) => handleStyleChange('accentColor', v)} label="Accent" />
      </Field>
      <Field label="Background">
        <ColorSwatch value={selected.styles?.bgColor || '#0f172a'} onChange={(v) => handleStyleChange('bgColor', v)} label="BG" />
      </Field>
    </Panel>

    <AnimationPanel selected={selected} updateSectionAnimation={updateSectionAnimation} />
  </>
);