import React, { useRef, useLayoutEffect } from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useStore } from '../../store/useStore';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCardDefault from '../cards/ProjectCardDefault';
import ProjectCardOverlay from '../cards/ProjectCardOverlay';
import ProjectCardCompact from '../cards/ProjectCardCompact';
import SortableSectionItem from '../SortableSectionItem';

if (typeof window !== 'undefined' && !gsap.globalTimeline?.scrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

const DEFAULT_PROJECTS = [
  {
    title: 'E‑commerce Platform',
    description: 'Full‑stack e‑commerce solution with React, Node.js, and Stripe integration.',
    image: 'https://picsum.photos/id/1/400/300',
    tags: ['React', 'Node.js', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Portfolio Website',
    description: 'Modern portfolio with GSAP animations, dark mode, and responsive design.',
    image: 'https://picsum.photos/id/2/400/300',
    tags: ['Next.js', 'Tailwind', 'Framer Motion'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Task Manager App',
    description: 'Productivity app with drag‑and‑drop, real‑time sync, and team collaboration.',
    image: 'https://picsum.photos/id/3/400/300',
    tags: ['React', 'Firebase', 'DnD Kit'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

const GSAP_ENTRANCE = {
  'fade':        { y: 28,  opacity: 0, ease: 'power3.out' },
  'slide-up':    { y: 64,  opacity: 0, ease: 'power4.out' },
  'slide-down':  { y: -50, opacity: 0, ease: 'power4.out' },
  'slide-left':  { x: -60, opacity: 0, ease: 'power4.out' },
  'slide-right': { x: 60,  opacity: 0, ease: 'power4.out' },
  'zoom':        { scale: 0.85, opacity: 0, ease: 'power3.out' },
  'zoom-out':    { scale: 1.12, opacity: 0, ease: 'power3.out' },
  'bounce':      { y: 72,  opacity: 0, ease: 'bounce.out' },
  'elastic':     { scale: 0.45, opacity: 0, ease: 'elastic.out(1, 0.4)' },
  'blur':        { filter: 'blur(18px)', opacity: 0, ease: 'power4.out' },
  'flip-x':      { rotateX: 72,  opacity: 0, transformPerspective: 700, ease: 'power4.out' },
  'flip-y':      { rotateY: 72,  opacity: 0, transformPerspective: 700, ease: 'power4.out' },
  'rotate':      { rotation: -9, scale: 0.9, opacity: 0, ease: 'back.out(1.2)' },
};

const cardTemplates = {
  default: ProjectCardDefault,
  overlay: ProjectCardOverlay,
  compact: ProjectCardCompact,
};

const Projects = ({ content = {}, styles = {}, isEditing = false, animation = {} }) => {
  const projects = content.projects?.length ? content.projects : DEFAULT_PROJECTS;
  const isUsingPlaceholders = !content.projects?.length;
  const cardType = content.cardType || 'default';
  const CardComponent = cardTemplates[cardType];

  const { reorderSections } = useStore();

  const sectionRef = useRef(null);

  // Typography
  const titleFont  = styles.fontFamilyHeadline || 'inherit';
  const bodyFont   = styles.fontFamilyBody     || 'inherit';
  const fontScale  = styles.fontSizeScale      || 1;
  const titleColor = styles.titleColor  || (styles.textColor || 'inherit');
  const textColor  = styles.textColor   || 'inherit';
  const bgColor    = styles.bgColor     || '#f9fafb';

  useLayoutEffect(() => {
    if (animation?.enabled === false || animation?.type === 'none') return;
    const animType = animation?.type || 'fade';
    if (!GSAP_ENTRANCE[animType]) return;

    const fromVars = { ...GSAP_ENTRANCE[animType] };
    const dur   = (Number(animation?.duration) || 800) / 1000;
    const delay = (Number(animation?.delay)    || 0)   / 1000;
    const ease  = animation?.ease || fromVars.ease;

    const ctx = gsap.context(() => {
      const tl = gsap.from(sectionRef.current, {
        ...fromVars,
        duration: dur,
        delay,
        ease,
        clearProps: 'all',
      });

      if (animation?.scrollTrigger?.enabled !== false) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: animation?.scrollTrigger?.start || 'top 90%',
          animation: tl,
          once: true,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [
    animation?.enabled,
    animation?.type,
    animation?.duration,
    animation?.delay,
    animation?.ease,
    JSON.stringify(animation?.scrollTrigger)
  ]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = projects.findIndex((_, idx) => idx.toString() === active.id);
      const newIndex = projects.findIndex((_, idx) => idx.toString() === over.id);
      reorderSections(oldIndex, newIndex);
    }
  };

  const columns = content.columns || 3;
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  }[columns] || 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      ref={sectionRef}
      id={content.anchorId}
      className={`relative py-16 px-6 ${isEditing ? 'ring-2 ring-blue-500' : ''}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="font-bold mb-2"
            style={{
              fontFamily: titleFont,
              color: titleColor,
              fontSize: `${2.25 * fontScale}rem`,
            }}
          >
            {content.title || 'Projects'}
          </h2>
          {content.subtitle && (
            <p className="max-w-2xl mx-auto opacity-70" style={{ fontFamily: bodyFont, fontSize: `${1 * fontScale}rem` }}>
              {content.subtitle}
            </p>
          )}
          {isUsingPlaceholders && (
            <p className="text-sm opacity-50 mt-2 italic">
              ⚡ Example projects shown. Add your own in the settings panel.
            </p>
          )}
        </div>

        {/* Drag & Drop Grid */}
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={projects.map((_, idx) => idx.toString())} strategy={verticalListSortingStrategy}>
            <div className={`grid gap-6 ${gridCols}`}>
              {projects.map((project, idx) => (
                <SortableSectionItem
                  key={idx}
                  id={idx.toString()}
                  type="project-card"
                  isSelected={false}
                  onClick={() => {}}
                >
                  <CardComponent 
                    project={project} 
                    fontFamilyHeadline={titleFont}
                    fontFamilyBody={bodyFont}
                    fontSizeScale={fontScale}
                  />
                </SortableSectionItem>
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {projects.length === 0 && !isUsingPlaceholders && (
          <div className="text-center py-12 opacity-50">
            No projects added yet. Use the sidebar to add projects.
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;