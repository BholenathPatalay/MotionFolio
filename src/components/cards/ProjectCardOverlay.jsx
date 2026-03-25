import React from 'react';

const ProjectCardOverlay = ({ project, fontFamilyHeadline, fontFamilyBody, fontSizeScale = 1 }) => (
  <div className="relative rounded-lg overflow-hidden shadow-lg">
    <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
    <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white opacity-0 hover:opacity-100 transition">
      <h3 className="text-xl font-bold" style={{ fontFamily: fontFamilyHeadline, fontSize: `${1.25 * fontSizeScale}rem` }}>{project.title}</h3>
      <p className="text-sm" style={{ fontFamily: fontFamilyBody }}>{project.description}</p>
    </div>
  </div>
);

export default ProjectCardOverlay;
