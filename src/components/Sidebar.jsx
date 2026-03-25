import React, { useState, useRef, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useStore } from '../store/useStore';

// ─── Section Registry ──────────────────────────────────────────────────────────
const SECTION_TYPES = [
  {
    type: 'navbar',
    label: 'Navbar',
    icon: '🧭',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.25)',
    description: 'Navigation bar with logo & links',
    defaults: {
      content: {
        logo: 'MyPortfolio',
        links: [
          { label: 'About', url: '#about' },
          { label: 'Projects', url: '#projects' },
          { label: 'Contact', url: '#contact', isButton: true },
        ],
        sticky: true,
        mobileMenuEnabled: true,
        mobileBreakpoint: 'md',
        shadow: 'sm',
        fontWeight: 'font-medium',
      },
      styles: { bgColor: '#ffffff', textColor: '#1e293b', padding: 'py-4 px-6' },
    },
  },
  {
    type: 'hero',
    label: 'Hero',
    icon: '🚀',
    color: '#3b82f6',
    glow: 'rgba(59,130,246,0.25)',
    description: 'Full-screen intro with headline & CTA',
    defaults: {
      content: {
        title: 'Hi, I\'m Your Name',
        subtitle: 'Full Stack Developer',
        description: 'I build things for the web.',
        ctaText: 'View My Work',
        ctaUrl: '#projects',
        cta2Text: 'Download CV',
        showScroll: true,
        showSocial: false,
      },
      styles: {
        bgColor: '#0f172a', textColor: '#ffffff', accentColor: '#6366f1',
        minHeight: '100vh', textAlign: 'center', headlineSize: 'text-6xl',
        fontWeight: 'font-bold',
      },
    },
  },
  {
    type: 'about',
    label: 'About',
    icon: '👤',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.25)',
    description: 'Bio, photo and personal details',
    defaults: {
      content: {
        title: 'About Me',
        description: 'I\'m a passionate developer who loves building beautiful, functional web applications.',
        imageShape: 'circle',
        showStats: false,
        showResume: true,
      },
      styles: { bgColor: '#ffffff', textColor: '#1e293b', layout: 'image-right', padding: 'p-12' },
    },
  },
  {
    type: 'projects',
    label: 'Projects',
    icon: '🗂️',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.25)',
    description: 'Portfolio grid with cards',
    defaults: {
      content: {
        title: 'My Projects',
        subtitle: 'Things I\'ve built',
        layout: 'grid',
        columns: 3,
        showFilter: true,
        hoverOverlay: true,
        projects: [],
      },
      styles: { bgColor: '#f8fafc', cardStyle: 'shadow' },
    },
  },
  {
    type: 'skills',
    label: 'Skills',
    icon: '💪',
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.25)',
    description: 'Tech stack & proficiency bars',
    defaults: {
      content: {
        title: 'Skills',
        displayStyle: 'bars',
        showPercentage: true,
        animateBars: true,
        skills: [
          { name: 'React', level: 90, icon: '⚛️' },
          { name: 'Node.js', level: 85, icon: '🟢' },
          { name: 'MongoDB', level: 80, icon: '🍃' },
        ],
      },
      styles: { bgColor: '#ffffff', barColor: '#6366f1' },
    },
  },
  {
    type: 'testimonials',
    label: 'Testimonials',
    icon: '💬',
    color: '#a855f7',
    glow: 'rgba(168,85,247,0.25)',
    description: 'Client quotes & reviews',
    defaults: {
      content: { title: 'What People Say', testimonials: [] },
      styles: { bgColor: '#f8fafc' },
    },
  },
  {
    type: 'experience',
    label: 'Experience',
    icon: '🏢',
    color: '#f97316',
    glow: 'rgba(249,115,22,0.25)',
    description: 'Work history & timeline',
    defaults: {
      content: { title: 'Experience', timeline: [] },
      styles: { bgColor: '#ffffff' },
    },
  },
  {
    type: 'education',
    label: 'Education',
    icon: '🎓',
    color: '#84cc16',
    glow: 'rgba(132,204,22,0.25)',
    description: 'Degrees & certifications',
    defaults: {
      content: { title: 'Education', items: [] },
      styles: { bgColor: '#f8fafc' },
    },
  },
  {
    type: 'services',
    label: 'Services',
    icon: '⚡',
    color: '#eab308',
    glow: 'rgba(234,179,8,0.25)',
    description: 'What you offer / freelance services',
    defaults: {
      content: { title: 'Services', services: [] },
      styles: { bgColor: '#ffffff' },
    },
  },
  {
    type: 'blog',
    label: 'Blog',
    icon: '📝',
    color: '#14b8a6',
    glow: 'rgba(20,184,166,0.25)',
    description: 'Latest articles or posts',
    defaults: {
      content: { title: 'Latest Posts', posts: [] },
      styles: { bgColor: '#f8fafc' },
    },
  },
  {
    type: 'contact',
    label: 'Contact',
    icon: '✉️',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.25)',
    description: 'Contact form & social links',
    defaults: {
      content: {
        title: "Let's Talk",
        subtitle: "I'm open to new opportunities.",
        showForm: true,
        showSocial: true,
      },
      styles: { bgColor: '#0f172a', accentColor: '#6366f1', layout: 'split' },
    },
  },
  {
    type: 'footer',
    label: 'Footer',
    icon: '📋',
    color: '#64748b',
    glow: 'rgba(100,116,139,0.25)',
    description: 'Copyright and footer links',
    defaults: {
      content: {
        copyright: '© 2024 Your Name. All rights reserved.',
        showSocial: true,
        backToTop: true,
      },
      styles: { bgColor: '#0f172a', textColor: '#94a3b8' },
    },
  },
];

const sectionMeta = Object.fromEntries(SECTION_TYPES.map((s) => [s.type, s]));

// ─── Inline styles injected once ─────────────────────────────────────────────
const SIDEBAR_CSS = `
  @keyframes sidebarFadeIn   { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
  @keyframes drawerSlideUp   { from { opacity:0; transform:translateY(16px) scale(0.97); } to { opacity:1; transform:translateY(0) scale(1); } }
  @keyframes itemEntrance    { from { opacity:0; transform:translateX(-10px); } to { opacity:1; transform:translateX(0); } }
  @keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }

  .sidebar-item-entrance { animation: itemEntrance 0.3s cubic-bezier(0.16,1,0.3,1) both; }
  .add-drawer             { animation: drawerSlideUp 0.35s cubic-bezier(0.16,1,0.3,1) both; }
  .section-card:hover .section-actions { opacity:1; }
  .section-card .section-actions { opacity:0; transition: opacity 0.2s ease; }
  .drag-handle { cursor:grab; }
  .drag-handle:active { cursor:grabbing; }
  
  .sidebar-scroll::-webkit-scrollbar { width:4px; }
  .sidebar-scroll::-webkit-scrollbar-track { background:transparent; }
  .sidebar-scroll::-webkit-scrollbar-thumb { background:#334155; border-radius:4px; }
  .sidebar-scroll::-webkit-scrollbar-thumb:hover { background:#475569; }

  .type-card {
    transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
  }
  .type-card:hover {
    transform: translateY(-2px);
  }
`;

let cssInjected = false;
const injectCSS = () => {
  if (cssInjected) return;
  const el = document.createElement('style');
  el.textContent = SIDEBAR_CSS;
  document.head.appendChild(el);
  cssInjected = true;
};

// ─── SortableSectionItem ──────────────────────────────────────────────────────
export const SortableSectionItem = ({
  id, type, label, isSelected, onClick, onDelete, onDuplicate, onToggleVisible, visible,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const meta = sectionMeta[type] || { icon: '⚙️', color: '#64748b', label: type };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : 'auto',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`section-card group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 cursor-pointer
        transition-all duration-200 border sidebar-item-entrance
        ${isSelected
          ? 'bg-slate-800 border-slate-600 shadow-lg'
          : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/70 hover:border-slate-700'
        }
        ${!visible ? 'opacity-50' : ''}
      `}
      onClick={onClick}
    >
      {/* Left accent bar */}
      {isSelected && (
        <div
          className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full"
          style={{ background: meta.color }}
        />
      )}

      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="drag-handle flex-shrink-0 text-slate-600 hover:text-slate-400 transition-colors p-0.5"
        onClick={(e) => e.stopPropagation()}
      >
        <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
          <circle cx="2" cy="2" r="1.5" /><circle cx="8" cy="2" r="1.5" />
          <circle cx="2" cy="8" r="1.5" /><circle cx="8" cy="8" r="1.5" />
          <circle cx="2" cy="14" r="1.5" /><circle cx="8" cy="14" r="1.5" />
        </svg>
      </div>

      {/* Icon badge */}
      <div
        className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm"
        style={{ background: `${meta.color}20`, boxShadow: `0 0 0 1px ${meta.color}30` }}
      >
        {meta.icon}
      </div>

      {/* Label */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${isSelected ? 'text-slate-100' : 'text-slate-300'}`}>
          {label || meta.label}
        </p>
        <p className="text-[10px] text-slate-500 uppercase tracking-wider">{type}</p>
      </div>

      {/* Actions (appear on hover) */}
      <div className="section-actions flex items-center gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <ActionBtn title={visible ? 'Hide' : 'Show'} onClick={onToggleVisible}>
          {visible !== false ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
              <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
          )}
        </ActionBtn>
        <ActionBtn title="Duplicate" onClick={onDuplicate}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        </ActionBtn>
        <ActionBtn title="Delete" onClick={onDelete} danger>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
          </svg>
        </ActionBtn>
      </div>
    </div>
  );
};

const ActionBtn = ({ children, onClick, title, danger }) => (
  <button
    title={title}
    onClick={onClick}
    className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-150
      ${danger
        ? 'text-slate-500 hover:text-red-400 hover:bg-red-400/10'
        : 'text-slate-500 hover:text-slate-200 hover:bg-slate-700'
      }`}
  >
    {children}
  </button>
);

// ─── Add Section Drawer ───────────────────────────────────────────────────────
const AddSectionDrawer = ({ onAdd, onClose }) => {
  const [search, setSearch] = useState('');
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const filtered = SECTION_TYPES.filter(
    (s) =>
      s.label.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="add-drawer bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 mx-2 mb-2">
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
        <span className="text-sm font-semibold text-slate-200">Add Section</span>
        <button
          onClick={onClose}
          className="w-6 h-6 rounded-md flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-slate-800">
        <div className="relative">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search sections..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-7 pr-3 py-1.5 text-xs text-slate-200
              placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* Grid of Section Types */}
      <div className="p-2 grid grid-cols-2 gap-1.5 max-h-72 overflow-y-auto sidebar-scroll">
        {filtered.map((s) => (
          <button
            key={s.type}
            onClick={() => { onAdd(s); onClose(); }}
            className="type-card text-left p-2.5 rounded-xl border border-slate-800 bg-slate-800/50
              hover:border-slate-600 hover:bg-slate-800 group"
            style={{ '--accent': s.color }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-base mb-2"
              style={{ background: `${s.color}18`, boxShadow: `0 0 0 1px ${s.color}25`, fontSize: '16px' }}
            >
              {s.icon}
            </div>
            <p className="text-xs font-semibold text-slate-200 mb-0.5">{s.label}</p>
            <p className="text-[10px] text-slate-500 leading-tight">{s.description}</p>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-2 py-8 text-center text-slate-500 text-sm">
            No sections match "{search}"
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Drag Overlay Ghost ───────────────────────────────────────────────────────
const DragGhost = ({ section }) => {
  const meta = sectionMeta[section?.type] || { icon: '⚙️', color: '#64748b', label: section?.type };
  return (
    <div
      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 border border-slate-600 bg-slate-800 shadow-2xl shadow-black/50"
      style={{ width: '220px', boxShadow: `0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px ${meta.color}40` }}
    >
      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
        style={{ background: `${meta.color}20` }}>
        {meta.icon}
      </div>
      <span className="text-sm font-medium text-slate-100">{meta.label}</span>
    </div>
  );
};

// ─── Main Sidebar ─────────────────────────────────────────────────────────────
export const Sidebar = () => {
  injectCSS();

  const {
    sections,
    reorderSections,
    setSelectedSection,
    selectedSectionId,
    addSection,
    removeSection,
    duplicateSection,
    updateSection,
  } = useStore();

  const [showDrawer, setShowDrawer] = useState(false);
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState(null);
  const drawerRef = useRef(null);
  const scrollRef = useRef(null);
  const hasInitialOrdered = useRef(false); // 👈 ref to ensure order is set only once

  // 👇 Run once on mount to set the desired section order
  useEffect(() => {
    if (hasInitialOrdered.current) return;

    const desiredOrder = [
      'navbar', 'hero', 'about', 'education', 'skills', 'projects',
      'experience', 'services', 'blog', 'testimonials', 'contact', 'footer'
    ];

    // Check if current order is already correct
    const currentOrder = sections.map(s => s.type);
    if (JSON.stringify(currentOrder) === JSON.stringify(desiredOrder)) {
      hasInitialOrdered.current = true;
      return;
    }

    // Create a sorted list of sections based on desired order
    const sortedSections = [...sections].sort((a, b) => {
      const idxA = desiredOrder.indexOf(a.type);
      const idxB = desiredOrder.indexOf(b.type);
      if (idxA === -1 && idxB === -1) return 0;
      if (idxA === -1) return 1;   // unknown types go to the end
      if (idxB === -1) return -1;
      return idxA - idxB;
    });

    // Reorder step by step using the store's reorderSections function
    for (let i = 0; i < sortedSections.length; i++) {
      const targetId = sortedSections[i].id;
      const currentIndex = sections.findIndex(s => s.id === targetId);
      if (currentIndex !== i) {
        reorderSections(currentIndex, i);
      }
    }

    hasInitialOrdered.current = true;
  }, [sections, reorderSections]); // runs only once because of the ref guard

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // Close drawer on outside click
  useEffect(() => {
    if (!showDrawer) return;
    const handler = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) setShowDrawer(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showDrawer]);

  const handleDragStart = ({ active }) => {
    setActiveId(active.id);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null);
    if (active.id !== over?.id) {
      const oldIdx = sections.findIndex((s) => s.id === active.id);
      const newIdx = sections.findIndex((s) => s.id === over?.id);
      reorderSections(oldIdx, newIdx);
    }
  };

  const handleAdd = (sectionDef) => {
    const newId = `${sectionDef.type}-${Date.now()}`;
    addSection({
      id: newId,
      type: sectionDef.type,
      anchorId: sectionDef.type,
      visible: true,
      ...sectionDef.defaults,
    });
    setSelectedSection(newId);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Delete this section?')) removeSection?.(id);
  };

  const handleDuplicate = (e, section) => {
    e.stopPropagation();
    if (duplicateSection) {
      duplicateSection(section);
    } else {
      // fallback if store doesn't have duplicateSection yet
      const newId = `${section.type}-${Date.now()}`;
      addSection({
        ...section,
        id: newId,
        anchorId: `${section.type}-${Date.now()}`,
      });
    }
  };

  const handleToggleVisible = (e, section) => {
    e.stopPropagation();
    updateSection?.(section.id, { visible: section.visible === false ? true : false });
  };

  const filtered = search
    ? sections.filter((s) => (sectionMeta[s.type]?.label || s.type).toLowerCase().includes(search.toLowerCase()))
    : sections;

  const activeSection = sections.find((s) => s.id === activeId);

  return (
    <div className="w-64 h-full flex flex-col bg-slate-950 border-r border-slate-800 overflow-hidden">

      {/* ── Header ── */}
      <div className="px-4 pt-4 pb-3 flex-shrink-0 border-b border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-100 tracking-tight">Sections</h2>
            <p className="text-[10px] text-slate-500 mt-0.5">{sections.length} section{sections.length !== 1 ? 's' : ''}</p>
          </div>
          <div className="flex gap-1">
            <button
              title="Reorder mode"
              className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-all"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Filter sections..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-7 pr-3 py-1.5 text-xs text-slate-200
              placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all"
          />
          {search && (
            <button onClick={() => setSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* ── Sections List ── */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto sidebar-scroll px-2 py-2"
      >
        {sections.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-600 py-12">
            <div className="text-4xl mb-3 opacity-40">📄</div>
            <p className="text-sm font-medium text-slate-500">No sections yet</p>
            <p className="text-xs text-slate-600 mt-1">Click + below to get started</p>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragMove={(event) => {
              const container = scrollRef.current;
              if (!container) return;

              const { clientY } = event.activatorEvent;
              const rect = container.getBoundingClientRect();

              const edgeThreshold = 80;

              // Scroll up
              if (clientY < rect.top + edgeThreshold) {
                container.scrollTop -= 10;
              }

              // Scroll down
              if (clientY > rect.bottom - edgeThreshold) {
                container.scrollTop += 10;
              }
            }}
            onDragEnd={handleDragEnd}
            measuring={{
              droppable: {
                strategy: 'always',
              },
            }}
          >
            <SortableContext
              items={filtered.map((s) => s.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-1.5">
                {filtered.map((section) => (
                  <SortableSectionItem
                    key={section.id}
                    id={section.id}
                    type={section.type}
                    label={section.content?.title || section.content?.logo || sectionMeta[section.type]?.label}
                    isSelected={selectedSectionId === section.id}
                    visible={section.visible !== false}
                    onClick={() => setSelectedSection(section.id)}
                    onDelete={(e) => handleDelete(e, section.id)}
                    onDuplicate={(e) => handleDuplicate(e, section)}
                    onToggleVisible={(e) => handleToggleVisible(e, section)}
                  />
                ))}

                {filtered.length === 0 && search && (
                  <div className="text-center py-8 text-slate-500 text-xs">
                    No sections match "{search}"
                  </div>
                )}
              </div>
            </SortableContext>

            <DragOverlay
              dropAnimation={{
                duration: 300,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {activeSection ? <DragGhost section={activeSection} /> : null}
            </DragOverlay>
          </DndContext>
        )}
      </div>

      {/* ── Add Section Drawer ── */}
      {showDrawer && (
        <div ref={drawerRef}>
          <AddSectionDrawer onAdd={handleAdd} onClose={() => setShowDrawer(false)} />
        </div>
      )}

      {/* ── Footer ── */}
      <div className="flex-shrink-0 p-3 border-t border-slate-800">
        <button
          onClick={() => setShowDrawer((v) => !v)}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold
            transition-all duration-200 border
            ${showDrawer
              ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300'
              : 'bg-indigo-600 hover:bg-indigo-500 border-indigo-600 hover:border-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40'
            }
          `}
        >
          <svg
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            className={`transition-transform duration-300 ${showDrawer ? 'rotate-45' : ''}`}
          >
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          {showDrawer ? 'Close' : 'Add Section'}
        </button>

        {/* Page stats bar */}
        <div className="flex items-center justify-between mt-2 px-1">
          {['navbar','hero','about','projects','skills','contact'].map((t) => {
            const exists = sections.some((s) => s.type === t);
            const meta = sectionMeta[t];
            return (
              <div
                key={t}
                title={meta.label}
                className="w-5 h-1.5 rounded-full transition-all duration-300"
                style={{ background: exists ? meta.color : '#1e293b' }}
              />
            );
          })}
        </div>
        <p className="text-center text-[10px] text-slate-600 mt-1">
          {['navbar','hero','about','projects','skills','contact'].filter((t) => sections.some((s) => s.type === t)).length}/6 key sections
        </p>
      </div>
    </div>
  );
};