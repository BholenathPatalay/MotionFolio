import React from 'react';

const ProjectCardCompact = ({ project, fontFamilyHeadline, fontFamilyBody, fontSizeScale = 1 }) => (
  <div className="flex items-center gap-4 bg-white rounded-lg shadow p-4">
    {project.image && (
      <img
        src={project.image}
        alt={project.title}
        className="w-20 h-20 object-cover rounded-md"
      />
    )}
    <div>
      <h3 className="text-lg font-semibold" style={{ fontFamily: fontFamilyHeadline, fontSize: `${1.125 * fontSizeScale}rem` }}>{project.title}</h3>
      <p className="text-gray-600 text-sm" style={{ fontFamily: fontFamilyBody }}>{project.description}</p>
    </div>
  </div>
);

export default ProjectCardCompact;
