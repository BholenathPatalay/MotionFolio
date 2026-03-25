import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Expanded Pro Palette (18 Colors)
const PRESET_COLORS = [
  // Row 1: Brand & Vibrants
  '#6366f1', '#8b5cf6', '#d946ef', '#f43f5e', '#f59e0b', '#10b981',
  // Row 2: Deep Tones & Ocean
  '#4338ca', '#6d28d9', '#be185d', '#e11d48', '#d97706', '#059669',
  // Row 3: Grays & Professional Neutrals
  '#f8fafc', '#cbd5e1', '#64748b', '#334155', '#1e293b', '#0f172a'
];

const ColorPicker = ({ value, onChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localColor, setLocalColor] = useState(value);
  const [isValidHex, setIsValidHex] = useState(true);
  const pickerRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    setLocalColor(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const debouncedUpdate = useCallback((color) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      onChange(color);
    }, 10);
  }, [onChange]);

  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setLocalColor(newColor);
    setIsValidHex(true);
    debouncedUpdate(newColor);
  };

  const handleHexInput = (e) => {
    let val = e.target.value;
    if (!val.startsWith('#')) val = '#' + val;
    
    setLocalColor(val);
    
    // Validate Hex (Supports #FFF and #FFFFFF)
    const valid = /^#([0-9A-Fa-f]{3}){1,2}$/.test(val);
    setIsValidHex(valid);
    
    if (valid) {
      onChange(val);
    }
  };

  return (
    <div className="relative" ref={pickerRef}>
      {/* Trigger Button */}
      <div
        className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-indigo-500/50 transition-all cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div
          className="w-9 h-9 rounded-lg shadow-lg border border-white/10 ring-2 ring-transparent group-hover:ring-indigo-500/20 transition-all"
          style={{ backgroundColor: localColor }}
        />
        <div className="flex flex-col flex-1">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label || 'Select Color'}</span>
          <span className="text-sm text-slate-200 font-mono font-medium">{localColor.toUpperCase()}</span>
        </div>
        <div className={`w-1.5 h-1.5 rounded-full ${isValidHex ? 'bg-emerald-500' : 'bg-rose-500'} shadow-[0_0_8px_rgba(16,185,129,0.4)]`} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="absolute z-[100] mt-3 p-4 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-[300px]"
          >
            <div className="space-y-4">
              {/* Spectrum Picker Section */}
              <div className="group relative h-24 w-full rounded-xl overflow-hidden border border-slate-700/50">
                <input
                  type="color"
                  value={localColor.length === 7 ? localColor : '#6366f1'} // Guard for short hex
                  onChange={handleColorChange}
                  className="absolute -inset-4 w-[120%] h-[150%] cursor-crosshair bg-transparent"
                />
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-gradient-to-t from-black/20 to-transparent">
                   <span className="text-[10px] text-white/70 font-bold uppercase tracking-tighter">Click for Spectrum</span>
                </div>
              </div>

              {/* Preset Grids */}
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase mb-2 ml-1">Professional Presets</p>
                <div className="grid grid-cols-6 gap-2">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => { setLocalColor(color); onChange(color); setIsValidHex(true); }}
                      className="w-full aspect-square rounded-lg border border-slate-800 hover:scale-110 hover:z-10 transition-all duration-200 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Advanced Hex Input */}
              <div className="pt-2 border-t border-slate-800">
                <div className={`flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl border transition-colors ${isValidHex ? 'border-slate-800 focus-within:border-indigo-500' : 'border-rose-500/50'}`}>
                  <span className="text-slate-500 font-mono text-sm font-bold">#</span>
                  <input
                    type="text"
                    value={localColor.replace('#', '')}
                    onChange={handleHexInput}
                    className="bg-transparent w-full text-sm text-slate-100 font-mono focus:outline-none uppercase"
                    placeholder="FFFFFF"
                    maxLength={6}
                  />
                  {!isValidHex && <span className="text-[10px] text-rose-400 font-bold">INVALID</span>}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ColorPicker;