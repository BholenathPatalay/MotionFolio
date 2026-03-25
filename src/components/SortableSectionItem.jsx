import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableSectionItem = ({ id, type, isSelected, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({
    id,
    transition: {
      duration: 250,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging
      ? 'none'
      : 'transform 250ms cubic-bezier(0.22, 1, 0.36, 1)',
    opacity: isDragging ? 0.35 : 1,
    zIndex: isDragging ? 100 : 'auto',
    willChange: 'transform',
  };

  return (
    <div ref={setNodeRef} style={style} className="relative">
      
      {/* Drop Indicator */}
      {isOver && !isDragging && (
        <div className="absolute -top-1 left-0 right-0 h-1 bg-indigo-500 rounded" />
      )}

      <div
        className={`
          bg-white rounded-xl shadow-md border
          transition-all duration-200
          ${isSelected ? 'ring-2 ring-indigo-500' : 'border-gray-200'}
          ${isDragging ? 'shadow-2xl bg-indigo-50' : 'hover:shadow-lg'}
        `}
      >
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-xs px-3 py-2 border-b text-gray-500 flex items-center justify-between"
        >
          <span>Drag</span>
          <span className="text-[10px] opacity-50 uppercase">{type}</span>
        </div>

        {/* Click Area */}
        <div
          onClick={onClick}
          className="p-3 cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <p className="text-sm font-medium text-gray-700 capitalize">
            {type} Section
          </p>
        </div>
      </div>
    </div>
  );
};

export default SortableSectionItem;