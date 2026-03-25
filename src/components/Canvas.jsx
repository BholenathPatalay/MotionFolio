import React from 'react';
import { useStore } from '../store/useStore';
import { renderSection } from './engine/renderer';

const Canvas = () => {
  const { sections, selectedSectionId } = useStore();

  return (
    <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-100 to-gray-200 canvas-container">
      
      <div className="max-w-5xl mx-auto py-10 space-y-10">
        
        {sections.map((section) =>
          renderSection(section, {
            isEditing: selectedSectionId === section.id,
          })
        )}

      </div>

    </div>
  );
};

export default Canvas;