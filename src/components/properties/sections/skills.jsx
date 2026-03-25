import React from 'react';
import { Field, Input, Toggle, ColorSwatch, ChipGroup, Panel, Slider } from '../atoms';
import { AnimationPanel } from '../animation';
import { TypographySettings } from '../TypographySettings';
import { SkillsIcon } from '../icons';

export const SkillsSettings = ({ selected, handleContentChange, handleStyleChange, updateSectionAnimation }) => {
  const skills = selected.content.skills || [];
  const updateSkill = (idx, field, value) => {
    const ns = [...skills]; ns[idx] = { ...ns[idx], [field]: value }; handleContentChange('skills', ns);
  };
  const addSkill = () => handleContentChange('skills', [...skills, { name: 'Skill', level: 80, icon: '' }]);
  const removeSkill = (idx) => { const ns = [...skills]; ns.splice(idx, 1); handleContentChange('skills', ns); };

  return (
    <>
      <Panel title="Section" icon={<SkillsIcon size={18} />}>
        <Field label="Title"><Input value={selected.content.title || 'Skills'} onChange={(e) => handleContentChange('title', e.target.value)} /></Field>
        <Field label="Display Style">
          <ChipGroup
            options={[{ value: 'bars', label: 'Bars' }, { value: 'circles', label: 'Circles' }, { value: 'tags', label: 'Tags' }, { value: 'grid', label: 'Grid' }]}
            value={selected.content.displayStyle || 'bars'}
            onChange={(v) => handleContentChange('displayStyle', v)}
          />
        </Field>
        <Toggle label="Show percentage" checked={selected.content.showPercentage !== false} onChange={(v) => handleContentChange('showPercentage', v)} />
        <Toggle label="Animate on scroll" checked={selected.content.animateBars !== false} onChange={(v) => handleContentChange('animateBars', v)} />
      </Panel>

      <Panel title="Skills" icon={<SkillsIcon size={18} />}>
        <div className="space-y-2">
          {skills.map((s, idx) => (
            <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-3">
              <div className="flex gap-2 mb-2">
                <Input placeholder="Skill name" value={s.name || ''} onChange={(e) => updateSkill(idx, 'name', e.target.value)} />
                <button onClick={() => removeSkill(idx)} className="text-xs text-red-400 px-2">✕</button>
              </div>
              <Slider label="Proficiency" value={s.level || 80} min={0} max={100} unit="%" onChange={(v) => updateSkill(idx, 'level', v)} />
              <div className="mt-2">
                <Input placeholder="Icon URL or emoji" value={s.icon || ''} onChange={(e) => updateSkill(idx, 'icon', e.target.value)} />
              </div>
            </div>
          ))}
        </div>
        <button onClick={addSkill}
          className="w-full mt-3 py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors">
          + Add Skill
        </button>
      </Panel>

      <TypographySettings styles={selected.styles || {}} handleStyleChange={handleStyleChange} />

      <Panel title="Style Settings" icon={<SkillsIcon size={18} />}>
        <Field label="Bar Color">
          <ColorSwatch value={selected.styles?.barColor || '#6366f1'} onChange={(v) => handleStyleChange('barColor', v)} label="Bar Fill" />
        </Field>
        <Field label="Title Color">
          <ColorSwatch value={selected.styles?.titleColor || '#111111'} onChange={(v) => handleStyleChange('titleColor', v)} label="Title" />
        </Field>
        <Field label="Text Color">
          <ColorSwatch value={selected.styles?.textColor || '#374151'} onChange={(v) => handleStyleChange('textColor', v)} label="Text" />
        </Field>
        <Field label="Background">
          <ColorSwatch value={selected.styles?.bgColor || '#ffffff'} onChange={(v) => handleStyleChange('bgColor', v)} label="Section BG" />
        </Field>
      </Panel>

      <AnimationPanel selected={selected} updateSectionAnimation={updateSectionAnimation} />
    </>
  );
};