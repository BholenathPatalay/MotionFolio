import React, { useState } from 'react';
import { ChevronIcon } from './icons';

export const Label = ({ children }) => (
  <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1 block">
    {children}
  </span>
);

export const Input = ({ ...props }) => (
  <input
    {...props}
    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200
      focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all"
  />
);

export const Textarea = ({ ...props }) => (
  <textarea
    {...props}
    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200
      focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all resize-none"
  />
);

export const Select = ({ children, ...props }) => (
  <select
    {...props}
    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200
      focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all appearance-none
      bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcgMTBsNSA1IDUtNXoiIGZpbGw9IiM5NGE3YjgiLz48L3N2Zz4=')] 
      bg-no-repeat bg-[right_0.5rem_center]"
  >
    {children}
  </select>
);

export const Toggle = ({ checked, onChange, label }) => (
  <div className="flex items-center justify-between py-1">
    <span className="text-sm text-slate-300">{label}</span>
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-all duration-300 focus:outline-none ${
        checked ? 'bg-indigo-500' : 'bg-slate-700'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);

export const ColorSwatch = ({ value, onChange, label }) => (
  <div className="flex items-center gap-2">
    <div
      className="w-8 h-8 rounded-md border border-slate-600 cursor-pointer overflow-hidden relative flex-shrink-0"
      style={{ background: value }}
    >
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
      />
    </div>
    <span className="text-sm text-slate-300 flex-1">{label}</span>
    <span className="text-xs text-slate-500 font-mono">{value}</span>
  </div>
);

export const Slider = ({ label, value, onChange, min = 0, max = 100, step = 1, unit = 'px' }) => (
  <div>
    <div className="flex justify-between mb-1">
      <Label>{label}</Label>
      <span className="text-xs text-indigo-400 font-mono">{value}{unit}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer
        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
        [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-500
        [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer accent-indigo-500"
    />
  </div>
);

export const Field = ({ label, children }) => (
  <div className="mb-4">
    <Label>{label}</Label>
    {children}
  </div>
);

export const Panel = ({ title, icon, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-700/60 rounded-xl overflow-hidden mb-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-800/60 hover:bg-slate-800 transition-colors"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
          {typeof icon === 'string' ? <span className="text-lg">{icon}</span> : icon}
          {title}
        </div>
        <ChevronIcon size={16} open={open} />
      </button>
      {open && (
        <div className="px-4 py-4 bg-slate-900/50 border-t border-slate-700/40 space-y-3 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
};

export const ChipGroup = ({ options, value, onChange }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((opt) => (
      <button
        key={opt.value}
        onClick={() => onChange(opt.value)}
        className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-200 ${
          value === opt.value
            ? 'bg-indigo-500 border-indigo-500 text-white shadow-lg shadow-indigo-500/30'
            : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
        }`}
      >
        {opt.label}
      </button>
    ))}
  </div>
);

export const TypeBadge = ({ type }) => {
  const colors = {
    navbar: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    hero: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    about: 'bg-green-500/20 text-green-300 border-green-500/30',
    projects: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    skills: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    contact: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    footer: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${colors[type] || colors.footer}`}>
      {type}
    </span>
  );
};