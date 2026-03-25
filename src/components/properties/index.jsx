import React from 'react';
import { useStore } from '../../store/useStore';
import { TypeBadge } from './atoms';
import { TemplateSwitcher } from './templateSwitcher';
import { NavbarSettings } from './sections/navbar';
import { HeroSettings } from './sections/hero';
import { AboutSettings } from './sections/about';
import { ProjectsSettings } from './sections/projects';
import { SkillsSettings } from './sections/skills';
import { ContactSettings } from './sections/contact';
import { FooterSettings } from './sections/footer';
import EducationSettings from './sections/education'
import { HeroIcon, NavbarIcon, AboutIcon, ProjectsIcon, SkillsIcon, ContactIcon, FooterIcon } from './icons';
import { GraduationCap } from 'lucide-react';

const sectionIconMap = {
  hero: HeroIcon,
  navbar: NavbarIcon,
  about: AboutIcon,
  projects: ProjectsIcon,
  skills: SkillsIcon,
  contact: ContactIcon,
  footer: FooterIcon,
  education: GraduationCap,
};

export const Properties = () => {
  const { sections, selectedSectionId, updateSection, updateSectionStyles, updateSectionAnimation } = useStore();
  const selected = sections.find((s) => s.id === selectedSectionId);

  if (!selected) {
    return (
      <div className="w-80 h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500 border-l border-slate-800">
        <div className="text-5xl mb-4 opacity-30">🖱️</div>
        <p className="text-sm font-medium">Select a section to edit</p>
        <p className="text-xs text-slate-600 mt-1">Click any section in the canvas</p>
      </div>
    );
  }

  const handleContentChange = (field, value) =>
    updateSection(selected.id, { content: { ...selected.content, [field]: value } });

  const handleStyleChange = (key, value) => updateSectionStyles(selected.id, { [key]: value });

  const sectionComponents = {
    navbar: NavbarSettings,
    hero: HeroSettings,
    about: AboutSettings,
    projects: ProjectsSettings,
    skills: SkillsSettings,
    contact: ContactSettings,
    footer: FooterSettings,
    education: EducationSettings,
  };

  const SectionPanel = sectionComponents[selected.type];
  const SectionIcon = sectionIconMap[selected.type] || (() => <span className="text-base">⚙️</span>);

  return (
    <div className="w-80 h-full flex flex-col bg-slate-950 border-l border-slate-800 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between flex-shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <TypeBadge type={selected.type} />
          </div>
          <p className="text-xs text-slate-500 mt-1 truncate max-w-[180px]">
            {selected.content?.title || selected.content?.logo || selected.id}
          </p>
        </div>
        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
          <SectionIcon size={18} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1 scrollbar-thin scrollbar-track-slate-950 scrollbar-thumb-slate-700">
        <TemplateSwitcher />
        {SectionPanel ? (
          <SectionPanel
            selected={selected}
            handleContentChange={handleContentChange}
            handleStyleChange={handleStyleChange}
            updateSectionAnimation={updateSectionAnimation}
          />
        ) : (
          <div className="text-center py-12 text-slate-500">
            <div className="text-3xl mb-2">⚙️</div>
            <p className="text-sm">No settings for <strong>{selected.type}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
};