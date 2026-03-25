import React from 'react';
import { Field, Panel, Select, Toggle, ChipGroup, Label } from './atoms';
import { AnimationIcon } from './icons';

export const ANIMATIONS = [
  { value: 'none', label: 'None' },
  { value: 'fade', label: 'Fade In' },
  { value: 'slide-up', label: 'Slide Up' },
  { value: 'slide-down', label: 'Slide Down' },
  { value: 'slide-left', label: 'Slide Left' },
  { value: 'slide-right', label: 'Slide Right' },
  { value: 'zoom', label: 'Zoom In' },
  { value: 'zoom-out', label: 'Zoom Out' },
  { value: 'flip-x', label: 'Flip X' },
  { value: 'flip-y', label: 'Flip Y' },
  { value: 'bounce', label: 'Bounce' },
  { value: 'rotate', label: 'Rotate In' },
  { value: 'blur', label: 'Blur In' },
  { value: 'elastic', label: 'Elastic' },
];

export const DURATIONS = [
  { value: '300', label: '0.3s Fast' },
  { value: '500', label: '0.5s Normal' },
  { value: '700', label: '0.7s Smooth' },
  { value: '1000', label: '1s Slow' },
  { value: '1500', label: '1.5s Cinematic' },
];

export const EASINGS = [
  { value: 'power1.out', label: 'Ease Out (Smooth)' },
  { value: 'power1.in', label: 'Ease In (Accelerate)' },
  { value: 'power1.inOut', label: 'Ease In-Out' },
  { value: 'power2.out', label: 'Strong Ease Out' },
  { value: 'power2.in', label: 'Strong Ease In' },
  { value: 'power2.inOut', label: 'Strong Ease In-Out' },
  { value: 'power3.out', label: 'Very Strong Ease Out' },
  { value: 'power3.in', label: 'Very Strong Ease In' },
  { value: 'power3.inOut', label: 'Very Strong Ease In-Out' },
  { value: 'back.out(1.7)', label: 'Back Out (Overshoot)' },
  { value: 'back.in(1.7)', label: 'Back In' },
  { value: 'elastic.out(1, 0.3)', label: 'Elastic Out' },
  { value: 'bounce.out', label: 'Bounce Out' },
  { value: 'linear', label: 'Linear' },
];

export const AnimationPanel = ({ selected, updateSectionAnimation }) => (
  <Panel title="Animation" icon={<AnimationIcon size={18} />}>
    <Field label="Entrance Effect">
      <ChipGroup
        options={ANIMATIONS}
        value={selected.animation?.type || selected.animation || 'none'}
        onChange={(v) => updateSectionAnimation(selected.id, { ...(selected.animation || {}), type: v })}
      />
    </Field>
    <Field label="Duration">
      <ChipGroup
        options={DURATIONS}
        value={String(selected.animation?.duration || '500')}
        onChange={(v) => updateSectionAnimation(selected.id, { ...(selected.animation || {}), duration: v })}
      />
    </Field>
    <Field label="Easing">
      <Select
        value={selected.animation?.easing || 'power1.out'}
        onChange={(e) => updateSectionAnimation(selected.id, { ...(selected.animation || {}), easing: e.target.value })}
      >
        {EASINGS.map((e) => <option key={e.value} value={e.value}>{e.label}</option>)}
      </Select>
    </Field>
    <div>
      <div className="flex justify-between mb-1">
        <Label>Delay</Label>
        <span className="text-xs text-indigo-400 font-mono">{selected.animation?.delay || 0}ms</span>
      </div>
      <input
        type="range" min={0} max={2000} step={100}
        value={selected.animation?.delay || 0}
        onChange={(e) => updateSectionAnimation(selected.id, { ...(selected.animation || {}), delay: Number(e.target.value) })}
        className="w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
      />
    </div>
    <div>
      <div className="flex justify-between mb-1">
        <Label>Stagger</Label>
        <span className="text-xs text-indigo-400 font-mono">{selected.animation?.stagger || 0}s</span>
      </div>
      <input
        type="range" min={0} max={1} step={0.1}
        value={selected.animation?.stagger || 0}
        onChange={(e) => updateSectionAnimation(selected.id, { ...(selected.animation || {}), stagger: Number(e.target.value) })}
        className="w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
      />
    </div>
    <Toggle
      label="Trigger on scroll"
      checked={selected.animation?.scrollTrigger !== false}
      onChange={(v) => updateSectionAnimation(selected.id, { ...(selected.animation || {}), scrollTrigger: v })}
    />
    <Toggle
      label="Repeat on re-enter"
      checked={selected.animation?.repeat || false}
      onChange={(v) => updateSectionAnimation(selected.id, { ...(selected.animation || {}), repeat: v })}
    />
  </Panel>
);