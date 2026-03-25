import React from 'react';
import { Field, Input, Textarea, Toggle, ColorSwatch, ChipGroup, Panel, Select } from '../atoms';
import TypographySettings from '../TypographySettings';
import { AnimationPanel } from '../animation';
import { AboutIcon, StatsIcon, TimelineIcon, LayoutIcon, AnimationIcon } from '../icons';

// Timeline Item Editor (unchanged)
const TimelineItemEditor = ({ item, index, onUpdate, onRemove }) => (
  <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 mb-2">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm font-medium text-slate-200">#{index + 1}</span>
      <button onClick={() => onRemove(index)} className="text-xs text-red-400 hover:text-red-300">✕</button>
    </div>
    <div className="space-y-2">
      <Input placeholder="Year (e.g., 2024)" value={item.year || ''} onChange={(e) => onUpdate(index, 'year', e.target.value)} />
      <Input placeholder="Title" value={item.title || ''} onChange={(e) => onUpdate(index, 'title', e.target.value)} />
      <Textarea placeholder="Description" rows={2} value={item.description || ''} onChange={(e) => onUpdate(index, 'description', e.target.value)} />
    </div>
  </div>
);

// Stat Item Editor (unchanged)
const StatItemEditor = ({ stat, index, onUpdate, onRemove }) => (
  <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 mb-2">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm font-medium text-slate-200">Stat #{index + 1}</span>
      <button onClick={() => onRemove(index)} className="text-xs text-red-400 hover:text-red-300">✕</button>
    </div>
    <div className="space-y-2">
      <Input placeholder="Number" value={stat.number || ''} onChange={(e) => onUpdate(index, 'number', e.target.value)} />
      <Input placeholder="Suffix (e.g., +, %, x)" value={stat.suffix || ''} onChange={(e) => onUpdate(index, 'suffix', e.target.value)} />
      <Input placeholder="Label" value={stat.label || ''} onChange={(e) => onUpdate(index, 'label', e.target.value)} />
    </div>
  </div>
);

export const AboutSettings = ({ selected, handleContentChange, handleStyleChange, updateSectionAnimation }) => {
  // Stats
  const stats = selected.content.stats || [];
  const updateStat = (idx, field, value) => {
    const newStats = [...stats];
    newStats[idx] = { ...newStats[idx], [field]: value };
    handleContentChange('stats', newStats);
  };
  const addStat = () => handleContentChange('stats', [...stats, { number: 0, suffix: '+', label: 'New stat' }]);
  const removeStat = (idx) => {
    const newStats = [...stats];
    newStats.splice(idx, 1);
    handleContentChange('stats', newStats);
  };

  // Timeline
  const timeline = selected.content.timeline || [];
  const updateTimeline = (idx, field, value) => {
    const newTimeline = [...timeline];
    newTimeline[idx] = { ...newTimeline[idx], [field]: value };
    handleContentChange('timeline', newTimeline);
  };
  const addTimeline = () => handleContentChange('timeline', [...timeline, { year: '2024', title: 'New event', description: '' }]);
  const removeTimeline = (idx) => {
    const newTimeline = [...timeline];
    newTimeline.splice(idx, 1);
    handleContentChange('timeline', newTimeline);
  };

  // Tags
  const tagsArray = selected.content.tags || [];
  const tagsString = tagsArray.map(t => typeof t === 'string' ? t : t.label).join(', ');
  const handleTagsChange = (val) => {
    const newTags = val.split(',').map(s => s.trim()).filter(Boolean);
    handleContentChange('tags', newTags);
  };

  // Animation helpers
  const updateAnimation = (element, field, value) => {
    const current = selected.content.animations || {};
    handleContentChange('animations', {
      ...current,
      [element]: { ...current[element], [field]: value }
    });
  };

  const animationTypes = [
    { value: 'none', label: 'None' },
    { value: 'fade', label: 'Fade' },
    { value: 'slide-up', label: 'Slide Up' },
    { value: 'slide-down', label: 'Slide Down' },
    { value: 'slide-left', label: 'Slide Left' },
    { value: 'slide-right', label: 'Slide Right' },
    { value: 'scale', label: 'Scale' },
    { value: 'zoom', label: 'Zoom' },
    { value: 'rotate', label: 'Rotate' },
    { value: 'blur', label: 'Blur' },
    { value: 'flip', label: 'Flip' },
    { value: 'bounce', label: 'Bounce' },
  ];

  const easingOptions = [
    { value: 'power1.out', label: 'Power1 Out' },
    { value: 'power2.out', label: 'Power2 Out' },
    { value: 'power3.out', label: 'Power3 Out' },
    { value: 'back.out(1.2)', label: 'Back Out' },
    { value: 'elastic.out(1, 0.3)', label: 'Elastic Out' },
    { value: 'bounce.out', label: 'Bounce' },
    { value: 'linear', label: 'Linear' },
  ];

  // ✅ SAFE MERGE: ensure all four animation elements exist with defaults
  const defaultAnimations = {
    image: { type: 'scale', duration: 0.8, delay: 0, easing: 'back.out(1.2)', scrollTrigger: true },
    text: { type: 'slide-up', duration: 0.6, delay: 0.2, easing: 'power2.out', stagger: 0.1, scrollTrigger: true },
    stats: { type: 'fade', duration: 0.5, delay: 0.4, easing: 'elastic.out(1, 0.3)', stagger: 0.15, scrollTrigger: true },
    timeline: { type: 'slide-left', duration: 0.6, delay: 0, easing: 'power2.out', stagger: 0.1, scrollTrigger: true },
  };

  const userAnimations = selected.content.animations || {};
  const animations = {
    image: { ...defaultAnimations.image, ...(userAnimations.image || {}) },
    text: { ...defaultAnimations.text, ...(userAnimations.text || {}) },
    stats: { ...defaultAnimations.stats, ...(userAnimations.stats || {}) },
    timeline: { ...defaultAnimations.timeline, ...(userAnimations.timeline || {}) },
  };

  return (
    <>
      <Panel title="Content" icon={<AboutIcon size={18} />}>
        <Field label="Section Title"><Input value={selected.content.title || 'About Me'} onChange={(e) => handleContentChange('title', e.target.value)} /></Field>
        <Field label="Bio / Description"><Textarea rows={5} value={selected.content.description || ''} placeholder="Tell your story..." onChange={(e) => handleContentChange('description', e.target.value)} /></Field>
        <Field label="Profile Image URL"><Input value={selected.content.image || ''} placeholder="https://..." onChange={(e) => handleContentChange('image', e.target.value)} /></Field>
        <Field label="Image Shape"><ChipGroup options={[{ value: 'circle', label: 'Circle' }, { value: 'rounded', label: 'Rounded' }, { value: 'square', label: 'Square' }, { value: 'blob', label: 'Blob' }]} value={selected.content.imageShape || 'circle'} onChange={(v) => handleContentChange('imageShape', v)} /></Field>
        <Field label="Tech Tags (comma separated)"><Input value={tagsString} placeholder="React, Node.js, TypeScript, TailwindCSS" onChange={(e) => handleTagsChange(e.target.value)} /></Field>
        <Toggle label="Show Stats" checked={selected.content.showStats !== false} onChange={(v) => handleContentChange('showStats', v)} />
        <Toggle label="Show Resume Button" checked={selected.content.showResume || false} onChange={(v) => handleContentChange('showResume', v)} />
        {selected.content.showResume && (<Field label="Resume URL"><Input value={selected.content.resumeUrl || ''} placeholder="/resume.pdf or external link" onChange={(e) => handleContentChange('resumeUrl', e.target.value)} /></Field>)}
      </Panel>

      {selected.content.showStats !== false && (
        <Panel title="Stats" icon={<StatsIcon size={18} />}>
          <div className="space-y-2 mb-3">
            {stats.map((stat, idx) => (<StatItemEditor key={idx} stat={stat} index={idx} onUpdate={updateStat} onRemove={removeStat} />))}
          </div>
          <button onClick={addStat} className="w-full py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors">+ Add Stat</button>
        </Panel>
      )}

      <Panel title="Timeline" icon={<TimelineIcon size={18} />}>
        <div className="space-y-2 mb-3">
          {timeline.map((item, idx) => (<TimelineItemEditor key={idx} item={item} index={idx} onUpdate={updateTimeline} onRemove={removeTimeline} />))}
        </div>
        <button onClick={addTimeline} className="w-full py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors">+ Add Timeline Event</button>
      </Panel>

      <Panel title="Layout & Style" icon={<LayoutIcon size={18} />}>
        <Field label="Layout"><ChipGroup options={[{ value: 'image-right', label: 'Image Right' }, { value: 'image-left', label: 'Image Left' }, { value: 'centered', label: 'Centered' }, { value: 'bento', label: 'Bento Grid' }, { value: 'timeline', label: 'Timeline' }]} value={selected.styles?.layout || 'image-right'} onChange={(v) => handleStyleChange('layout', v)} /></Field>
        <Field label="Background Pattern"><ChipGroup options={[{ value: 'none', label: 'None' }, { value: 'dots', label: 'Dots' }, { value: 'grid', label: 'Grid' }, { value: 'waves', label: 'Waves' }, { value: 'noise', label: 'Noise' }]} value={selected.styles?.bgPattern || 'none'} onChange={(v) => handleStyleChange('bgPattern', v)} /></Field>
        <Field label="Min Height"><ChipGroup options={[{ value: 'auto', label: 'Auto' }, { value: '80vh', label: '80vh' }, { value: '100vh', label: '100vh' }]} value={selected.styles?.minHeight || '100vh'} onChange={(v) => handleStyleChange('minHeight', v)} /></Field>
        <Field label="Padding"><ChipGroup options={[{ value: 'p-8', label: 'Small' }, { value: 'p-12', label: 'Medium' }, { value: 'p-16', label: 'Large' }, { value: 'p-20', label: 'XL' }, { value: 'py-16 px-6', label: 'Vertical Large' }]} value={selected.styles?.padding || 'p-12'} onChange={(v) => handleStyleChange('padding', v)} /></Field>
        <Field label="Background Color"><ColorSwatch value={selected.styles?.bgColor || '#0f172a'} onChange={(v) => handleStyleChange('bgColor', v)} label="BG" /></Field>
        <Field label="Text Color"><ColorSwatch value={selected.styles?.textColor || '#f1f5f9'} onChange={(v) => handleStyleChange('textColor', v)} label="Text" /></Field>
        <Field label="Accent Color"><ColorSwatch value={selected.styles?.accentColor || '#6366f1'} onChange={(v) => handleStyleChange('accentColor', v)} label="Accent" /></Field>
      </Panel>

      {/* Animation Panel */}
      <Panel title="Animation" icon={<AnimationIcon size={18} />}>
        {/* Image Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Image Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.image.type}
              onChange={(v) => updateAnimation('image', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.image.duration}
                onChange={(e) => updateAnimation('image', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.image.delay}
                onChange={(e) => updateAnimation('image', 'delay', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.image.easing}
              onChange={(e) => updateAnimation('image', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        {/* Text Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Text Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.text.type}
              onChange={(v) => updateAnimation('text', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.text.duration}
                onChange={(e) => updateAnimation('text', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.text.delay}
                onChange={(e) => updateAnimation('text', 'delay', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Stagger (s)">
              <Input
                type="number"
                step="0.05"
                value={animations.text.stagger}
                onChange={(e) => updateAnimation('text', 'stagger', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.text.easing}
              onChange={(e) => updateAnimation('text', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        {/* Stats Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Stats Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.stats.type}
              onChange={(v) => updateAnimation('stats', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.stats.duration}
                onChange={(e) => updateAnimation('stats', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.stats.delay}
                onChange={(e) => updateAnimation('stats', 'delay', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Stagger (s)">
              <Input
                type="number"
                step="0.05"
                value={animations.stats.stagger}
                onChange={(e) => updateAnimation('stats', 'stagger', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.stats.easing}
              onChange={(e) => updateAnimation('stats', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        {/* Timeline Animation */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Timeline Animation</h4>
          <Field label="Effect">
            <ChipGroup
              options={animationTypes}
              value={animations.timeline.type}
              onChange={(v) => updateAnimation('timeline', 'type', v)}
            />
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Duration (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.timeline.duration}
                onChange={(e) => updateAnimation('timeline', 'duration', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Delay (s)">
              <Input
                type="number"
                step="0.1"
                value={animations.timeline.delay}
                onChange={(e) => updateAnimation('timeline', 'delay', parseFloat(e.target.value))}
              />
            </Field>
            <Field label="Stagger (s)">
              <Input
                type="number"
                step="0.05"
                value={animations.timeline.stagger}
                onChange={(e) => updateAnimation('timeline', 'stagger', parseFloat(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Easing">
            <Select
              value={animations.timeline.easing}
              onChange={(e) => updateAnimation('timeline', 'easing', e.target.value)}
            >
              {easingOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </Select>
          </Field>
        </div>

        <Toggle
          label="Trigger on scroll"
          checked={animations.image.scrollTrigger !== false}
          onChange={(v) => {
            updateAnimation('image', 'scrollTrigger', v);
            updateAnimation('text', 'scrollTrigger', v);
            updateAnimation('stats', 'scrollTrigger', v);
            updateAnimation('timeline', 'scrollTrigger', v);
          }}
        />
      </Panel>

      <TypographySettings styles={selected.styles || {}} handleStyleChange={handleStyleChange} />
      <AnimationPanel selected={selected} updateSectionAnimation={updateSectionAnimation} />
    </>
  );
};