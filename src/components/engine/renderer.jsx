import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import Education from "../sections/Education";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import Testimonials from "../sections/Testimonials";
import Experience from "../sections/Experience";
import Services from "../sections/Services";
import Blog from "../sections/Blog";

const componentMap = {
  navbar: Navbar,
  hero: Hero,
  about: About,
  projects: Projects,
  skills: Skills,
  education: Education,
  contact: Contact,
  footer: Footer,
  testimonials: Testimonials,
  experience: Experience,
  services: Services,
  blog: Blog,
};

export const renderSection = (section, options = {}) => {
  if (!section.visible) return null;

  const Component = componentMap[section.type];

  if (!Component) {
    console.warn("Unknown section:", section.type);
    return null;
  }

  return (
    <div id={section.anchorId} key={section.id}>
      <Component
        content={section.content}
        styles={section.styles}
        animation={section.animation}
        isEditing={options.isEditing}
      />
    </div>
  );
};