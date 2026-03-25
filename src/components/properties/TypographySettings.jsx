import React, { memo } from 'react';
import { Panel, Field, Select, Slider } from './atoms';
import { TypographyIcon } from './icons';

const FONT_OPTIONS = [
  { value: "'Inter', sans-serif", label: "Inter (Sans)" },
  { value: "'DM Sans', sans-serif", label: "DM Sans (Sans)" },
  { value: "'Space Grotesk', sans-serif", label: "Space Grotesk (Sans)" },
  { value: "'Playfair Display', serif", label: "Playfair Display (Serif)" },
  { value: "'Merriweather', serif", label: "Merriweather (Serif)" },
  { value: "'JetBrains Mono', monospace", label: "JetBrains Mono (Mono)" },
  { value: "'Syne', sans-serif", label: "Syne (Display)" },
  { value: "'Outfit', sans-serif", label: "Outfit (Modern)" },
];

export const TypographySettings = memo(({ styles, handleStyleChange }) => {
  return (
    <Panel title="Typography (Pro)" icon={<TypographyIcon size={18} />}>
      <Field label="Headline Font">
        <Select
          value={styles.fontFamilyHeadline || "'Playfair Display', serif"}
          onChange={(e) => handleStyleChange('fontFamilyHeadline', e.target.value)}
        >
          {FONT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </Select>
      </Field>
      
      <Field label="Body Font">
        <Select
          value={styles.fontFamilyBody || "'DM Sans', sans-serif"}
          onChange={(e) => handleStyleChange('fontFamilyBody', e.target.value)}
        >
          {FONT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </Select>
      </Field>

      <div className="mt-4">
        <Slider
          label="Font Size Scale"
          value={styles.fontSizeScale || 1}
          onChange={(v) => handleStyleChange('fontSizeScale', v)}
          min={0.75}
          max={1.5}
          step={0.05}
          unit="x"
        />
        <p className="text-xs text-slate-500 mt-2">
          Scales all text up or down for this section.
        </p>
      </div>
    </Panel>
  );
});

export default TypographySettings;
