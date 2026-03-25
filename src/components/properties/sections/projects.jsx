import React from 'react';
import { Field, Input, Textarea, Toggle, ColorSwatch, ChipGroup, Panel } from '../atoms';
import { AnimationPanel } from '../animation';
import { TypographySettings } from '../TypographySettings';
import { ProjectsIcon } from '../icons';

export const ProjectsSettings = ({ selected, handleContentChange, handleStyleChange, updateSectionAnimation }) => {
  const projects = selected.content.projects || [];
  const updateProject = (idx, field, value) => {
    const np = [...projects];
    np[idx] = { ...np[idx], [field]: value };
    handleContentChange('projects', np);
  };
  const addProject = () => handleContentChange('projects', [...projects, { title: 'Project Name', description: '', image: '', tags: [], liveUrl: '', githubUrl: '' }]);
  const removeProject = (idx) => { const np = [...projects]; np.splice(idx, 1); handleContentChange('projects', np); };

  return (
    <>
      <Panel title="Section" icon={<ProjectsIcon size={18} />}>
        <Field label="Section Title">
          <Input
            value={selected.content.title || 'Projects'}
            onChange={(e) => handleContentChange('title', e.target.value)}
          />
        </Field>
        <Field label="Subtitle">
          <Input
            value={selected.content.subtitle || ''}
            placeholder="What I've built..."
            onChange={(e) => handleContentChange('subtitle', e.target.value)}
          />
        </Field>
        <Field label="Layout">
          <ChipGroup
            options={[
              { value: 'grid', label: 'Grid' },
              { value: 'masonry', label: 'Masonry' },
              { value: 'list', label: 'List' },
              { value: 'carousel', label: 'Carousel' }
            ]}
            value={selected.content.layout || 'grid'}
            onChange={(v) => handleContentChange('layout', v)}
          />
        </Field>
        <Field label="Columns">
          <ChipGroup
            options={[
              { value: '1', label: '1' },
              { value: '2', label: '2' },
              { value: '3', label: '3' }
            ]}
            value={String(selected.content.columns || '3')}
            onChange={(v) => handleContentChange('columns', Number(v))}
          />
        </Field>
        <Toggle
          label="Show filter tabs"
          checked={selected.content.showFilter || false}
          onChange={(v) => handleContentChange('showFilter', v)}
        />
        <Toggle
          label="Hover overlay effect"
          checked={selected.content.hoverOverlay !== false}
          onChange={(v) => handleContentChange('hoverOverlay', v)}
        />
      </Panel>

      <Panel title="Projects" icon={<ProjectsIcon size={18} />}>
        <div className="space-y-3">
          {projects.map((p, idx) => (
            <div key={idx} className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-200">
                  #{idx + 1} {p.title || 'Project'}
                </span>
                <button
                  onClick={() => removeProject(idx)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-2">
                <Input
                  placeholder="Project Title"
                  value={p.title || ''}
                  onChange={(e) => updateProject(idx, 'title', e.target.value)}
                />
                <Textarea
                  placeholder="Short description..."
                  rows={2}
                  value={p.description || ''}
                  onChange={(e) => updateProject(idx, 'description', e.target.value)}
                />
                <Input
                  placeholder="Image URL"
                  value={p.image || ''}
                  onChange={(e) => updateProject(idx, 'image', e.target.value)}
                />
                <Input
                  placeholder="Tags (comma separated)"
                  value={(p.tags || []).join(', ')}
                  onChange={(e) => updateProject(idx, 'tags', e.target.value.split(',').map(t => t.trim()))}
                />
                <Input
                  placeholder="Live URL"
                  value={p.liveUrl || ''}
                  onChange={(e) => updateProject(idx, 'liveUrl', e.target.value)}
                />
                <Input
                  placeholder="GitHub URL"
                  value={p.githubUrl || ''}
                  onChange={(e) => updateProject(idx, 'githubUrl', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addProject}
          className="w-full mt-3 py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors"
        >
          + Add Project
        </button>
      </Panel>

      <TypographySettings styles={selected.styles || {}} handleStyleChange={handleStyleChange} />

      <Panel title="Style Settings" icon={<ProjectsIcon size={18} />}>
        <Field label="Card Style">
          <ChipGroup
            options={[
              { value: 'shadow', label: 'Shadow' },
              { value: 'border', label: 'Border' },
              { value: 'glass', label: 'Glass' },
              { value: 'flat', label: 'Flat' }
            ]}
            value={selected.styles?.cardStyle || 'shadow'}
            onChange={(v) => handleStyleChange('cardStyle', v)}
          />
        </Field>
        <Field label="Title Color">
          <ColorSwatch
            value={selected.styles?.titleColor || '#111111'}
            onChange={(v) => handleStyleChange('titleColor', v)}
            label="Title Color"
          />
        </Field>
        <Field label="Text Color">
          <ColorSwatch
            value={selected.styles?.textColor || '#374151'}
            onChange={(v) => handleStyleChange('textColor', v)}
            label="Text Color"
          />
        </Field>
        <Field label="Background">
          <ColorSwatch
            value={selected.styles?.bgColor || '#f8fafc'}
            onChange={(v) => handleStyleChange('bgColor', v)}
            label="Section BG"
          />
        </Field>
      </Panel>

      <AnimationPanel
        selected={selected}
        updateSectionAnimation={updateSectionAnimation}
      />
    </>
  );
};