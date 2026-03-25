import { create } from 'zustand';

export const useStore = create((set) => ({
  sections: [
    // Navbar – updated with all new fields
    {
      id: 'navbar-1',
      type: 'navbar',
      anchorId: 'navbar',
      visible: true,
      content: {
        // Brand
        logo: 'MyPortfolio',
        logoImage: '',
        logoGradient: false,
        // Links
        links: [
          { label: 'About', url: '#about' },
          { label: 'Projects', url: '#projects' },
          { label: 'Contact', url: '#contact', isButton: true },
        ],
        activeLink: 'About',
        activeStyle: { type: 'pill', bgHex: '#6366f1' },
        linkHoverEffect: 'magnetic',   // new
        // Behaviour
        sticky: true,
        shrinkOnScroll: false,
        hideOnScroll: false,
        glassmorphism: true,
        mobileMenuEnabled: true,
        mobileBreakpoint: 'md',
        // Animations
        entranceAnimation: { type: 'skew-up', duration: 1000, delay: 0, easing: 'power4.out' },
        mobileMenuAnimation: { drawer: 'liquid', item: 'stagger-skew', itemDelay: 60 },
        hamburgerAnimation: 'morph-cross',
        // Typography
        fontFamily: "'Inter', sans-serif",
        fontSize: '1rem',
        fontWeight: '500',
        letterSpacing: 'normal',
        textTransform: 'none',
        // Colors
        backgroundColor: '#ffffff',
        backgroundGradient: null,
        textColor: '#1e293b',
        activeColor: '#6366f1',
        hoverColor: '#6366f1',
        hamburgerColor: '#1e293b',
        // Appearance
        shadow: 'sm',
        borderRadius: 'none',
        padding: 'py-4 px-6',
        // Legacy (kept for compatibility)
        fontFamilyFallback: 'font-sans',
        logoFontSize: 'text-xl',
        linkFontSize: 'text-base',
        fontWeightFallback: 'font-medium',
      },
      styles: {
        bgColor: '#ffffff',
        textColor: '#1e293b',
        padding: 'py-4 px-6',
        fontFamilyHeadline: "'Playfair Display', serif",
        fontFamilyBody: "'DM Sans', sans-serif",
        fontSizeScale: 1,
      },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Hero – unchanged
    {
      id: 'hero-1',
      type: 'hero',
      anchorId: 'hero',
      visible: true,
      content: {
        title: 'Your Name',
        subtitle: 'Full Stack Developer',
        tagline: 'Creative · Problem Solver',
        description: 'I build fast, interactive web experiences that users love.',
        ctaText: 'View My Work',
        ctaUrl: '#projects',
        cta2Text: 'Download CV',
        cta2Url: '#',
        showScroll: true,
        showSocial: true,
        github: '',
        linkedin: '',
        twitter: '',
        dribbble: '',
        image: '',
      },
      styles: {
        bgColor: '#060912',
        textColor: '#f1f5f9',
        accentColor: '#6366f1',
        minHeight: '100vh',
        padding: 'p-12',
        layout: 'stacked',
        textAlign: 'center',
        headlineSize: 'text-6xl',
        bgPattern: 'dots',
        animatedBg: false,
        particles: false,
        gradient: false,
        gradientText: false,
        fontFamilyHeadline: "'Playfair Display', serif",
        fontFamilyBody: "'DM Sans', sans-serif",
        fontSizeScale: 1,
      },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // About – unchanged
    {
      id: 'about-1',
      type: 'about',
      anchorId: 'about',
      visible: true,
      content: {
        title: 'About Me',
        description: 'A passionate developer who crafts beautiful, functional experiences. Tell your story here.',
        image: '',
        imageShape: 'circle',
        showStats: false,
        showResume: false,
        resumeUrl: '#',
        stats: [
          { number: 3, suffix: '+', label: 'Years Exp.' },
          { number: 20, suffix: '+', label: 'Projects' },
        ],
      },
      styles: {
        bgColor: '#ffffff',
        textColor: '#1e293b',
        accentColor: '#6366f1',
        layout: 'image-right',
        padding: 'p-12',
        fontFamilyHeadline: "'Playfair Display', serif",
        fontFamilyBody: "'DM Sans', sans-serif",
        fontSizeScale: 1,
      },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Projects – unchanged
    {
      id: 'projects-1',
      type: 'projects',
      anchorId: 'projects',
      visible: true,
      content: {
        title: 'Featured Projects',
        subtitle: 'What I\'ve built',
        layout: 'grid',
        columns: 3,
        showFilter: false,
        hoverOverlay: true,
        projects: [],
      },
      styles: { bgColor: '#f8fafc', cardStyle: 'shadow', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Skills – unchanged
    {
      id: 'skills-1',
      type: 'skills',
      anchorId: 'skills',
      visible: true,
      content: {
        title: 'Skills',
        displayStyle: 'bars',
        showPercentage: true,
        animateBars: true,
        skills: [],
      },
      styles: { bgColor: '#ffffff', barColor: '#6366f1', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Education – unchanged
    {
      id: 'education-1',
      type: 'education',
      anchorId: 'education',
      visible: true,
      content: {
        title: 'Education',
        education: [],
      },
      styles: { bgColor: '#f8fafc', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Contact – unchanged
    {
      id: 'contact-1',
      type: 'contact',
      anchorId: 'contact',
      visible: true,
      content: {
        title: "Let's Talk",
        subtitle: 'I\'m open to opportunities and collaborations.',
        email: '',
        phone: '',
        location: '',
        showForm: true,
        showSocial: true,
        github: '',
        linkedin: '',
        twitter: '',
        instagram: '',
        youtube: '',
        dribbble: '',
      },
      styles: { bgColor: '#0f172a', accentColor: '#6366f1', layout: 'split', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Footer – unchanged
    {
      id: 'footer-1',
      type: 'footer',
      anchorId: 'footer',
      visible: true,
      content: {
        copyright: '© 2024 Your Name',
        showSocial: true,
        backToTop: true,
      },
      styles: { bgColor: '#0f172a', textColor: '#94a3b8', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none' },
    },
    // Testimonials – unchanged
    {
      id: 'testimonials-1',
      type: 'testimonials',
      anchorId: 'testimonials',
      visible: true,
      content: {
        title: 'What People Say',
        testimonials: [],
      },
      styles: { bgColor: '#f8fafc', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Experience – unchanged
    {
      id: 'experience-1',
      type: 'experience',
      anchorId: 'experience',
      visible: true,
      content: {
        title: 'Experience',
        timeline: [],
      },
      styles: { bgColor: '#ffffff', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Services – unchanged
    {
      id: 'services-1',
      type: 'services',
      anchorId: 'services',
      visible: true,
      content: {
        title: 'Services',
        services: [],
      },
      styles: { bgColor: '#ffffff', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
    // Blog – unchanged
    {
      id: 'blog-1',
      type: 'blog',
      anchorId: 'blog',
      visible: true,
      content: {
        title: 'Latest Posts',
        posts: [],
      },
      styles: { bgColor: '#f8fafc', fontFamilyHeadline: "'Playfair Display', serif", fontFamilyBody: "'DM Sans', sans-serif", fontSizeScale: 1 },
      animation: { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
    },
  ],
  selectedSectionId: 'hero-1',

  addSection: (section) => {
    const newId = section.id || `${section.type}-${Date.now()}`;
    const newAnchorId = section.anchorId || section.type;
    return set((state) => ({
      sections: [...state.sections, {
        ...section,
        id: newId,
        anchorId: newAnchorId,
        visible: section.visible !== false,
        animation: section.animation || { type: 'none', duration: 500, easing: 'ease-out', delay: 0, scrollTrigger: true, repeat: false },
      }],
    }));
  },

  updateSection: (id, updates) =>
    set((state) => ({
      sections: state.sections.map((sec) =>
        sec.id === id ? { ...sec, ...updates } : sec
      ),
    })),

  updateSectionStyles: (id, styles) =>
    set((state) => ({
      sections: state.sections.map((sec) =>
        sec.id === id ? { ...sec, styles: { ...sec.styles, ...styles } } : sec
      ),
    })),

  updateSectionAnimation: (id, animation) =>
    set((state) => ({
      sections: state.sections.map((sec) =>
        sec.id === id ? { ...sec, animation } : sec
      ),
    })),

  duplicateSection: (section) => {
    const newId = `${section.type}-${Date.now()}`;
    const newAnchorId = `${section.type}-${Date.now()}`;
    return set((state) => ({
      sections: [...state.sections, {
        ...section,
        id: newId,
        anchorId: newAnchorId,
        content: { ...section.content },
        styles: { ...section.styles },
        animation: { ...section.animation },
      }],
    }));
  },

  removeSection: (id) =>
    set((state) => ({
      sections: state.sections.filter((sec) => sec.id !== id),
      selectedSectionId:
        state.selectedSectionId === id ? null : state.selectedSectionId,
    })),

  setSelectedSection: (id) => set({ selectedSectionId: id }),

  reorderSections: (oldIndex, newIndex) =>
    set((state) => {
      const newSections = [...state.sections];
      const [moved] = newSections.splice(oldIndex, 1);
      newSections.splice(newIndex, 0, moved);
      return { sections: newSections };
    }),
}));