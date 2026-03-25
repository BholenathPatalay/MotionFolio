import React from 'react';

const ProjectCardDefault = ({ project, fontFamilyHeadline, fontFamilyBody, fontSizeScale = 1 }) => (
  <div className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
    <div className="relative h-48 overflow-hidden bg-gray-200">
      {project.image && (
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      )}
    </div>
    <div className="p-5">
      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: fontFamilyHeadline, fontSize: `${1.25 * fontSizeScale}rem` }}>{project.title}</h3>
      <p className="text-gray-600 text-sm mb-4" style={{ fontFamily: fontFamilyBody }}>{project.description}</p>
    </div>
  </div>
);

export default ProjectCardDefault;
