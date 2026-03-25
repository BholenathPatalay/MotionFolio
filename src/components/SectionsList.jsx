import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useStore } from '../store';
import SortableSectionItem from './SortableSectionItem';

export default function SectionsList() {
  const { sections, reorderSections, selectedSectionId, setSelectedSection, updateSection } = useStore();
  const [activeId, setActiveId] = useState(null);

  // Configure sensors to require a small drag distance to start (prevents accidental drag on click)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // pixels
      },
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    if (active.id !== over?.id) {
      const oldIndex = sections.findIndex((s) => s.id === active.id);
      const newIndex = sections.findIndex((s) => s.id === over.id);
      reorderSections(oldIndex, newIndex);
    }
  };

  const handleToggleVisible = (id) => {
    const section = sections.find((s) => s.id === id);
    if (section) {
      updateSection(id, { visible: !section.visible });
    }
  };

  const activeSection = sections.find((s) => s.id === activeId);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {sections.map((section) => (
            <SortableSectionItem
              key={section.id}
              id={section.id}
              type={section.type}
              isSelected={selectedSectionId === section.id}
              visible={section.visible !== false}
              onClick={() => setSelectedSection(section.id)}
              onToggleVisible={() => handleToggleVisible(section.id)}
            />
          ))}
        </div>
      </SortableContext>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
        {activeId && activeSection && (
          <div className="bg-white rounded-xl shadow-2xl border-2 border-indigo-300 w-full">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="text-gray-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="12" r="1.5" />
                  <circle cx="15" cy="12" r="1.5" />
                  <circle cx="9" cy="16" r="1.5" />
                  <circle cx="15" cy="16" r="1.5" />
                  <circle cx="9" cy="8" r="1.5" />
                  <circle cx="15" cy="8" r="1.5" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-800 capitalize">
                {activeSection.type} Section
              </span>
            </div>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}