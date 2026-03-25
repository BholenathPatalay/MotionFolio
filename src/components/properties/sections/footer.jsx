import React from 'react';
import { Field, Input, Toggle, ColorSwatch, Panel } from '../atoms';
import { FooterIcon } from '../icons';

export const FooterSettings = ({ selected, handleContentChange, handleStyleChange }) => (
  <>
    <Panel title="Content" icon={<FooterIcon size={18} />}>
      <Field label="Copyright Text"><Input value={selected.content.copyright || '© 2024 Your Name'} onChange={(e) => handleContentChange('copyright', e.target.value)} /></Field>
      <Toggle label="Show social icons" checked={selected.content.showSocial !== false} onChange={(v) => handleContentChange('showSocial', v)} />
      <Toggle label="Show back-to-top btn" checked={selected.content.backToTop !== false} onChange={(v) => handleContentChange('backToTop', v)} />
    </Panel>
    <Panel title="Style" icon={<FooterIcon size={18} />}>
      <Field label="Background">
        <ColorSwatch value={selected.styles?.bgColor || '#0f172a'} onChange={(v) => handleStyleChange('bgColor', v)} label="BG" />
      </Field>
      <Field label="Text Color">
        <ColorSwatch value={selected.styles?.textColor || '#94a3b8'} onChange={(v) => handleStyleChange('textColor', v)} label="Text" />
      </Field>
    </Panel>
  </>
);