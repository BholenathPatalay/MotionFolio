import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Panel } from './atoms';
import { TemplateIcon } from './icons';

// Copy the TEMPLATES object from the previous answer (the one with 10 themes)
const TEMPLATES = {
    midnight: {
      name: "Midnight Elegance",
      icon: "🌙",
      description: "Deep navy with glowing accents",
      sections: {
        navbar: {
          content: {
            logo: "Eclipse",
            logoGradient: true,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "glow" },
            linkHoverEffect: "glow",
            glassmorphism: true,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-sans",
            fontWeight: "font-medium",
          },
          styles: {
            bgColor: "rgba(15,23,42,0.8)",
            textColor: "#f1f5f9",
            padding: "py-3 px-6",
            borderRadius: "rounded-2xl",
          },
        },
        hero: {
          content: {
            title: "Crafting Digital Experiences",
            subtitle: "Eclipse Studio",
            description:
              "We blend art and code to create immersive web experiences that leave a lasting impression.",
            ctaText: "Explore Work",
            ctaUrl: "#projects",
            cta2Text: "Let's Talk",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "#0f172a",
            textColor: "#ffffff",
            accentColor: "#8b5cf6",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: true,
            gradFrom: "#6366f1",
            gradTo: "#8b5cf6",
            gradientText: true,
            headlineSize: "text-6xl",
            fontWeight: "font-bold",
          },
          animation: {
            type: "slide-up",
            duration: "700",
            easing: "ease-out",
            scrollTrigger: true,
          },
        },
        about: {
          content: {
            title: "About Us",
            description:
              "We are a team of passionate creators, designers, and developers. With years of experience in the digital space, we turn ideas into interactive realities.",
            image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400",
            imageShape: "circle",
            showStats: true,
            showResume: true,
            resumeUrl: "#",
            tags: ["React", "Node.js", "TypeScript", "TailwindCSS", "MongoDB"],
            stats: [
              { number: 3, suffix: "+", label: "Years Exp." },
              { number: 20, suffix: "+", label: "Projects" },
              { number: 10, suffix: "+", label: "Clients" },
              { number: 100, suffix: "%", label: "Dedication" },
            ],
            timeline: [
              { year: "2024", title: "Present", description: "Currently building amazing things." },
              { year: "2022", title: "Went Professional", description: "Launched freelance projects and joined product teams." },
              { year: "2020", title: "First Line of Code", description: "Discovered a love for web development." },
            ],
          },
          styles: {
            layout: "image-right",
            bgColor: "#0f172a",
            textColor: "#e2e8f0",
            accentColor: "#8b5cf6",
            padding: "p-12",
            minHeight: "100vh",
            bgPattern: "dots",
          },
          animation: { type: "fade", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Featured Work",
            subtitle: "Projects we're proud of",
            layout: "grid",
            columns: 3,
            showFilter: true,
            hoverOverlay: true,
            projects: [
              {
                title: "Nebula Dashboard",
                description: "Real-time analytics platform with AI insights.",
                image: "https://picsum.photos/id/1/400/300",
                tags: ["React", "D3", "Node"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Orbit Commerce",
                description: "Headless e-commerce with immersive product views.",
                image: "https://picsum.photos/id/20/400/300",
                tags: ["Next.js", "Stripe", "Tailwind"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Lumina",
                description: "Generative art platform built on WebGL.",
                image: "https://picsum.photos/id/30/400/300",
                tags: ["Three.js", "GSAP", "WebGL"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#0f172a",
            cardStyle: "glass",
          },
          animation: { type: "zoom", duration: "500", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Our Expertise",
            displayStyle: "bars",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "React / Next.js", level: 92, icon: "⚛️" },
              { name: "UI/UX Design", level: 88, icon: "🎨" },
              { name: "Animation (GSAP)", level: 85, icon: "✨" },
              { name: "Backend (Node/Python)", level: 78, icon: "🔧" },
            ],
          },
          styles: {
            bgColor: "#0f172a",
            barColor: "#8b5cf6",
          },
          animation: { type: "slide-left", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "Let's Connect",
            subtitle: "Ready to start your next project? Reach out and let's create something amazing.",
            email: "hello@eclipsestudio.com",
            phone: "+1 (555) 123-4567",
            location: "San Francisco, CA",
            showForm: true,
            showSocial: true,
            github: "https://github.com/eclipse",
            linkedin: "https://linkedin.com/in/eclipse",
            twitter: "https://twitter.com/eclipse",
          },
          styles: {
            layout: "split",
            bgColor: "#0f172a",
            accentColor: "#8b5cf6",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Eclipse Studio. All rights reserved.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#020617",
            textColor: "#94a3b8",
          },
        },
      },
    },
  
    neon: {
      name: "Neon Cyber",
      icon: "⚡",
      description: "Electric green on black with glitch effects",
      sections: {
        navbar: {
          content: {
            logo: "NEON",
            logoGradient: false,
            links: [
              { label: "#HOME", url: "#" },
              { label: "#WORK", url: "#projects" },
              { label: "#ABOUT", url: "#about" },
              { label: "#CONTACT", url: "#contact" },
            ],
            activeLink: "#HOME",
            activeStyle: { type: "glow" },
            linkHoverEffect: "glow",
            glassmorphism: false,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-mono",
            fontWeight: "font-bold",
            textTransform: "uppercase",
            letterSpacing: "tracking-widest",
          },
          styles: {
            bgColor: "#000000",
            textColor: "#0f0",
            padding: "py-4 px-6",
            borderRadius: "none",
          },
        },
        hero: {
          content: {
            title: ">_ CYBERPUNK EDGE",
            subtitle: "// DIGITAL REBELLION",
            description: "Pushing boundaries of interactive design with raw energy and electric aesthetics.",
            ctaText: "[ ENTER THE GRID ]",
            ctaUrl: "#projects",
            cta2Text: "[ DISCONNECT ]",
            cta2Url: "#",
            showScroll: true,
            glitch: true,
          },
          styles: {
            bgColor: "#000000",
            textColor: "#0f0",
            accentColor: "#ff00ff",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: false,
            gradientText: false,
            headlineSize: "text-7xl",
            fontWeight: "font-black",
            bgPattern: "grid",
            animatedBg: true,
          },
          animation: {
            type: "blur",
            duration: "700",
            easing: "ease-out",
            scrollTrigger: true,
          },
        },
        about: {
          content: {
            title: "// ABOUT",
            description:
              "We are a collective of digital mercenaries. We don't build websites – we construct experiences that bleed neon and pulse with code.",
            image: "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=400",
            imageShape: "square",
            showStats: true,
            showResume: false,
            tags: ["React", "Three.js", "GSAP", "WebGL", "Node.js"],
            stats: [
              { number: 4, suffix: "+", label: "Years" },
              { number: 35, suffix: "+", label: "Projects" },
              { number: 15, suffix: "+", label: "Clients" },
              { number: 99, suffix: "%", label: "Focus" },
            ],
            timeline: [
              { year: "2024", title: "Neon Era", description: "Exploring WebGL and generative art." },
              { year: "2023", title: "Cyber Launch", description: "Released first commercial project." },
              { year: "2021", title: "The Beginning", description: "Started coding in the dark." },
            ],
          },
          styles: {
            layout: "image-left",
            bgColor: "#000000",
            textColor: "#0f0",
            accentColor: "#0f0",
            padding: "p-12",
            minHeight: "100vh",
            bgPattern: "grid",
          },
          animation: { type: "slide-right", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "// PROJECTS",
            subtitle: ">_ ACTIVE THREATS",
            layout: "grid",
            columns: 2,
            showFilter: true,
            hoverOverlay: true,
            projects: [
              {
                title: "NEO·MATRIX",
                description: "Interactive WebGL cyberpunk city.",
                image: "https://picsum.photos/id/104/400/300",
                tags: ["Three.js", "GSAP", "GLSL"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "VOID·LINK",
                description: "Decentralized communication protocol UI.",
                image: "https://picsum.photos/id/106/400/300",
                tags: ["React", "WebRTC", "Tailwind"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#000000",
            cardStyle: "border",
          },
          animation: { type: "flip-x", duration: "700", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "// SKILL MATRIX",
            displayStyle: "grid",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "REACT", level: 95, icon: "⚛️" },
              { name: "WEBGL", level: 88, icon: "🎮" },
              { name: "GSAP", level: 92, icon: "✨" },
              { name: "NODE", level: 85, icon: "🌐" },
            ],
          },
          styles: {
            bgColor: "#000000",
            barColor: "#0f0",
          },
          animation: { type: "zoom-out", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "// SIGNAL",
            subtitle: "Send a quantum packet.",
            email: "cyber@neon.co",
            phone: "+1 (555) 000-0000",
            location: "Neon District, VR",
            showForm: true,
            showSocial: true,
            github: "https://github.com/neon",
            linkedin: "https://linkedin.com/in/neon",
            twitter: "https://twitter.com/neon",
          },
          styles: {
            layout: "card",
            bgColor: "#000000",
            accentColor: "#0f0",
          },
          animation: { type: "rotate", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 // NEON COLLECTIVE // ALL RIGHTS RESERVED //",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#000000",
            textColor: "#0f0",
          },
        },
      },
    },
  
    glass: {
      name: "Glassmorphic Dream",
      icon: "✨",
      description: "Soft, translucent, ethereal",
      sections: {
        navbar: {
          content: {
            logo: "Aether",
            logoGradient: true,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "pill", bgHex: "#ffffff33" },
            linkHoverEffect: "slide",
            glassmorphism: true,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-sans",
            fontWeight: "font-light",
            letterSpacing: "tracking-wide",
          },
          styles: {
            bgColor: "rgba(255,255,255,0.1)",
            textColor: "#ffffff",
            padding: "py-4 px-6",
            borderRadius: "rounded-2xl",
          },
        },
        hero: {
          content: {
            title: "Soft. Ethereal. Digital.",
            subtitle: "Aether Studio",
            description:
              "Crafting interfaces that feel like they're made of light and air. Experience the future of web design.",
            ctaText: "Explore",
            ctaUrl: "#projects",
            cta2Text: "Contact",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            textColor: "#ffffff",
            accentColor: "#ffffff",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "overlay",
            gradient: true,
            gradFrom: "#667eea",
            gradTo: "#764ba2",
            gradientText: false,
            headlineSize: "text-5xl",
            fontWeight: "font-light",
          },
          animation: {
            type: "elastic",
            duration: "1000",
            easing: "spring",
            scrollTrigger: true,
          },
        },
        about: {
          content: {
            title: "About Us",
            description:
              "We are a collective of dreamers who believe in the power of delicate design. Our work is driven by curiosity, beauty, and purpose.",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400",
            imageShape: "blob",
            showStats: true,
            showResume: true,
            resumeUrl: "#",
            tags: ["Creative Coding", "Motion Design", "UI/UX", "WebGL"],
            stats: [
              { number: 5, suffix: "+", label: "Years" },
              { number: 42, suffix: "+", label: "Projects" },
              { number: 18, suffix: "+", label: "Clients" },
              { number: 100, suffix: "%", label: "Passion" },
            ],
            timeline: [
              { year: "2024", title: "Studio Launch", description: "Opened Aether Studio." },
              { year: "2023", title: "Award Winning", description: "Won Webby for creative innovation." },
              { year: "2021", title: "First Commission", description: "Designed first interactive installation." },
            ],
          },
          styles: {
            layout: "image-left",
            bgColor: "rgba(255,255,255,0.05)",
            textColor: "#ffffff",
            accentColor: "#ffffff",
            padding: "p-16",
            minHeight: "100vh",
            bgPattern: "noise",
          },
          animation: { type: "fade", duration: "700", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Our Creations",
            subtitle: "Where art meets code",
            layout: "masonry",
            columns: 3,
            showFilter: false,
            hoverOverlay: true,
            projects: [
              {
                title: "Aura",
                description: "Generative identity system.",
                image: "https://picsum.photos/id/42/400/500",
                tags: ["Generative", "GLSL"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Mirage",
                description: "Immersive VR gallery.",
                image: "https://picsum.photos/id/43/400/300",
                tags: ["Three.js", "WebXR"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "transparent",
            cardStyle: "glass",
          },
          animation: { type: "slide-up", duration: "600", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Our Craft",
            displayStyle: "circles",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "Creative Coding", level: 92, icon: "🎨" },
              { name: "Motion Design", level: 88, icon: "✨" },
              { name: "UI/UX", level: 95, icon: "💎" },
              { name: "WebGL", level: 84, icon: "🌐" },
            ],
          },
          styles: {
            bgColor: "transparent",
            barColor: "#ffffffcc",
          },
          animation: { type: "zoom", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "Reach Out",
            subtitle: "We'd love to hear from you.",
            email: "hello@aether.studio",
            phone: "+1 (555) 999-8888",
            location: "Los Angeles, CA",
            showForm: true,
            showSocial: true,
            github: "https://github.com/aether",
            linkedin: "https://linkedin.com/company/aether",
            twitter: "https://twitter.com/aether",
          },
          styles: {
            layout: "split",
            bgColor: "transparent",
            accentColor: "#ffffff",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Aether Studio — Ethereal by design.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "rgba(0,0,0,0.2)",
            textColor: "#ffffffcc",
          },
        },
      },
    },
  
    light: {
      name: "Minimal Light",
      icon: "☀️",
      description: "Clean, airy, modern",
      sections: {
        navbar: {
          content: {
            logo: "Minimal",
            logoGradient: false,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "underline", borderColor: "border-gray-900" },
            linkHoverEffect: "underline",
            glassmorphism: false,
            sticky: true,
            shrinkOnScroll: false,
            fontFamily: "font-sans",
            fontWeight: "font-normal",
          },
          styles: {
            bgColor: "#ffffff",
            textColor: "#111827",
            padding: "py-5 px-6",
            borderRadius: "none",
            shadow: "none",
          },
        },
        hero: {
          content: {
            title: "Simple. Clear. Impactful.",
            subtitle: "Minimal Studio",
            description:
              "We strip away the noise to reveal what truly matters. Clean design, thoughtful solutions.",
            ctaText: "See work",
            ctaUrl: "#projects",
            cta2Text: "Contact",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "#ffffff",
            textColor: "#111827",
            accentColor: "#000000",
            minHeight: "80vh",
            padding: "p-20",
            textAlign: "center",
            layout: "stacked",
            gradient: false,
            gradientText: false,
            headlineSize: "text-5xl",
            fontWeight: "font-light",
          },
          animation: { type: "fade", duration: "500", scrollTrigger: true },
        },
        about: {
          content: {
            title: "About",
            description:
              "Based in Berlin, we work with clients worldwide to create digital experiences that are both functional and beautiful. No fluff, just purpose.",
            image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400",
            imageShape: "rounded",
            showStats: false,
            showResume: false,
            tags: ["Design Strategy", "Web Dev", "Brand Identity", "Motion"],
          },
          styles: {
            layout: "text-only",
            bgColor: "#f9fafb",
            textColor: "#111827",
            accentColor: "#000000",
            padding: "p-16",
            minHeight: "auto",
            bgPattern: "none",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Work",
            subtitle: "Selected projects",
            layout: "grid",
            columns: 3,
            showFilter: false,
            hoverOverlay: false,
            projects: [
              {
                title: "Bloom",
                description: "Brand identity for a sustainable flower shop.",
                image: "https://picsum.photos/id/26/400/300",
                tags: ["Branding", "Web"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Field Notes",
                description: "Digital journaling app.",
                image: "https://picsum.photos/id/0/400/300",
                tags: ["App", "UX"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#ffffff",
            cardStyle: "border",
          },
          animation: { type: "fade", duration: "400", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Expertise",
            displayStyle: "tags",
            showPercentage: false,
            animateBars: false,
            skills: [
              { name: "Design Strategy", level: 0, icon: "" },
              { name: "Web Development", level: 0, icon: "" },
              { name: "Brand Identity", level: 0, icon: "" },
              { name: "Motion", level: 0, icon: "" },
            ],
          },
          styles: {
            bgColor: "#f9fafb",
            barColor: "#000000",
          },
          animation: { type: "none", scrollTrigger: false },
        },
        contact: {
          content: {
            title: "Contact",
            subtitle: "Let's work together.",
            email: "hello@minimal.com",
            phone: "+49 30 12345678",
            location: "Berlin, Germany",
            showForm: true,
            showSocial: true,
            github: "https://github.com/minimal",
            linkedin: "https://linkedin.com/company/minimal",
            twitter: "https://twitter.com/minimal",
          },
          styles: {
            layout: "centered",
            bgColor: "#ffffff",
            accentColor: "#000000",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© Minimal Studio 2025",
            showSocial: true,
            backToTop: false,
          },
          styles: {
            bgColor: "#ffffff",
            textColor: "#6b7280",
          },
        },
      },
    },
  
    sunset: {
      name: "Sunset Glow",
      icon: "🌅",
      description: "Warm oranges, reds, and golds",
      sections: {
        navbar: {
          content: {
            logo: "Sunset",
            logoGradient: true,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "pill", bgHex: "#ff8c00" },
            linkHoverEffect: "glow",
            glassmorphism: true,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-sans",
            fontWeight: "font-medium",
          },
          styles: {
            bgColor: "rgba(0,0,0,0.6)",
            textColor: "#fff0e0",
            padding: "py-3 px-6",
            borderRadius: "rounded-xl",
          },
        },
        hero: {
          content: {
            title: "Where Dreams Meet Horizon",
            subtitle: "Sunset Studio",
            description:
              "We craft digital experiences bathed in the warmth of golden hour. Let's create something unforgettable.",
            ctaText: "Illuminate",
            ctaUrl: "#projects",
            cta2Text: "Connect",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "linear-gradient(135deg, #ff4d4d 0%, #ffa500 100%)",
            textColor: "#ffffff",
            accentColor: "#ffa500",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: true,
            gradFrom: "#ff4d4d",
            gradTo: "#ffa500",
            gradientText: true,
            headlineSize: "text-6xl",
            fontWeight: "font-bold",
          },
          animation: { type: "slide-up", duration: "700", easing: "ease-out", scrollTrigger: true },
        },
        about: {
          content: {
            title: "Our Story",
            description:
              "We believe in the power of warmth and connection. Our designs are inspired by the beauty of sunsets – vibrant, memorable, and ever-changing.",
            image: "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=400",
            imageShape: "rounded",
            showStats: true,
            showResume: true,
            resumeUrl: "#",
            tags: ["Creative Direction", "Web Design", "Animation", "Strategy"],
            stats: [
              { number: 7, suffix: "+", label: "Years" },
              { number: 50, suffix: "+", label: "Projects" },
              { number: 25, suffix: "+", label: "Clients" },
              { number: 100, suffix: "%", label: "Passion" },
            ],
            timeline: [
              { year: "2024", title: "Golden Age", description: "Expanded to global clients." },
              { year: "2021", title: "Sunrise", description: "Studio founded." },
              { year: "2018", title: "First Steps", description: "Started as freelance." },
            ],
          },
          styles: {
            layout: "image-right",
            bgColor: "#fff5e6",
            textColor: "#4a2e1a",
            accentColor: "#ff8c00",
            padding: "p-12",
            minHeight: "auto",
            bgPattern: "waves",
          },
          animation: { type: "fade", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Our Work",
            subtitle: "Golden creations",
            layout: "grid",
            columns: 3,
            showFilter: true,
            hoverOverlay: true,
            projects: [
              {
                title: "Ember",
                description: "E-commerce platform for artisanal goods.",
                image: "https://picsum.photos/id/101/400/300",
                tags: ["Shopify", "React"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Solstice",
                description: "Event photography portfolio.",
                image: "https://picsum.photos/id/96/400/300",
                tags: ["Next.js", "Framer Motion"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Aura",
                description: "Wellness app with soothing UI.",
                image: "https://picsum.photos/id/29/400/300",
                tags: ["React Native", "Firebase"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#fff5e6",
            cardStyle: "shadow",
          },
          animation: { type: "zoom", duration: "500", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Our Palette",
            displayStyle: "bars",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "Creative Direction", level: 92, icon: "🎨" },
              { name: "Web Design", level: 88, icon: "💻" },
              { name: "Animation", level: 85, icon: "✨" },
              { name: "Strategy", level: 78, icon: "📈" },
            ],
          },
          styles: {
            bgColor: "#fff5e6",
            barColor: "#ff8c00",
          },
          animation: { type: "slide-left", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "Let's Create",
            subtitle: "Reach out and let's paint the digital sunset together.",
            email: "hello@sunset.studio",
            phone: "+1 (555) 888-9999",
            location: "Santa Monica, CA",
            showForm: true,
            showSocial: true,
            github: "https://github.com/sunset",
            linkedin: "https://linkedin.com/company/sunset",
            twitter: "https://twitter.com/sunset",
          },
          styles: {
            layout: "split",
            bgColor: "#fff5e6",
            accentColor: "#ff8c00",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Sunset Studio — Inspired by golden hour.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#4a2e1a",
            textColor: "#ffd9b5",
          },
        },
      },
    },
  
    forest: {
      name: "Forest Canopy",
      icon: "🌲",
      description: "Deep greens, earthy browns",
      sections: {
        navbar: {
          content: {
            logo: "Canopy",
            logoGradient: false,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "underline", borderColor: "border-green-400" },
            linkHoverEffect: "underline",
            glassmorphism: false,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-serif",
            fontWeight: "font-medium",
          },
          styles: {
            bgColor: "#1a2f1a",
            textColor: "#e8f0e8",
            padding: "py-4 px-6",
            borderRadius: "rounded-none",
          },
        },
        hero: {
          content: {
            title: "Rooted in Nature",
            subtitle: "Canopy Studio",
            description:
              "We design with sustainability in mind, creating digital experiences that feel as organic as the forest.",
            ctaText: "Explore",
            ctaUrl: "#projects",
            cta2Text: "Grow with us",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "#0f2b0f",
            textColor: "#f0f7e6",
            accentColor: "#7cb518",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: true,
            gradFrom: "#1a4d1a",
            gradTo: "#2d6a2d",
            gradientText: false,
            headlineSize: "text-6xl",
            fontWeight: "font-semibold",
          },
          animation: { type: "fade", duration: "500", scrollTrigger: true },
        },
        about: {
          content: {
            title: "Our Philosophy",
            description:
              "We believe in designing with purpose and respect for the environment. Our work is inspired by the resilience and beauty of the natural world.",
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
            imageShape: "rounded",
            showStats: true,
            showResume: true,
            resumeUrl: "#",
            tags: ["Sustainable Design", "UX Research", "Frontend Dev", "Storytelling"],
            stats: [
              { number: 8, suffix: "+", label: "Years" },
              { number: 62, suffix: "+", label: "Projects" },
              { number: 32, suffix: "+", label: "Clients" },
              { number: 100, suffix: "%", label: "Eco Focus" },
            ],
            timeline: [
              { year: "2024", title: "B Corp", description: "Achieved B Corp certification." },
              { year: "2022", title: "Forest Initiative", description: "Partnered with One Tree Planted." },
              { year: "2019", title: "Seed", description: "Studio founded with sustainability mission." },
            ],
          },
          styles: {
            layout: "image-left",
            bgColor: "#eef5e6",
            textColor: "#1f3b1f",
            accentColor: "#5a8f5a",
            padding: "p-12",
            minHeight: "auto",
            bgPattern: "none",
          },
          animation: { type: "slide-right", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Our Projects",
            subtitle: "Crafted with care",
            layout: "grid",
            columns: 3,
            showFilter: true,
            hoverOverlay: true,
            projects: [
              {
                title: "GreenHaven",
                description: "Eco-friendly marketplace.",
                image: "https://picsum.photos/id/15/400/300",
                tags: ["Shopify", "Green Tech"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Wilderness Journal",
                description: "Blog for nature enthusiasts.",
                image: "https://picsum.photos/id/104/400/300",
                tags: ["WordPress", "Content Strategy"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Forest Trails",
                description: "Interactive hiking map.",
                image: "https://picsum.photos/id/96/400/300",
                tags: ["Mapbox", "React"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#eef5e6",
            cardStyle: "border",
          },
          animation: { type: "zoom", duration: "500", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Our Expertise",
            displayStyle: "bars",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "Sustainable Design", level: 92, icon: "🌱" },
              { name: "UX Research", level: 88, icon: "🔍" },
              { name: "Frontend Dev", level: 85, icon: "💻" },
              { name: "Storytelling", level: 78, icon: "📖" },
            ],
          },
          styles: {
            bgColor: "#eef5e6",
            barColor: "#5a8f5a",
          },
          animation: { type: "slide-left", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "Let's Grow Together",
            subtitle: "We're always open to new collaborations.",
            email: "hello@canopy.studio",
            phone: "+1 (555) 777-1234",
            location: "Portland, OR",
            showForm: true,
            showSocial: true,
            github: "https://github.com/canopy",
            linkedin: "https://linkedin.com/company/canopy",
            twitter: "https://twitter.com/canopy",
          },
          styles: {
            layout: "split",
            bgColor: "#eef5e6",
            accentColor: "#5a8f5a",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Canopy Studio — Nurturing digital growth.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#0f2b0f",
            textColor: "#cfe5cf",
          },
        },
      },
    },
  
    ocean: {
      name: "Ocean Breeze",
      icon: "🌊",
      description: "Cool blues, crisp whites",
      sections: {
        navbar: {
          content: {
            logo: "Oceanic",
            logoGradient: true,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "glow" },
            linkHoverEffect: "glow",
            glassmorphism: true,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-sans",
            fontWeight: "font-medium",
          },
          styles: {
            bgColor: "rgba(0, 50, 80, 0.8)",
            textColor: "#e0f2fe",
            padding: "py-3 px-6",
            borderRadius: "rounded-full",
          },
        },
        hero: {
          content: {
            title: "Dive into Digital",
            subtitle: "Oceanic Studio",
            description:
              "We create immersive digital experiences as vast and refreshing as the ocean. Let's set sail together.",
            ctaText: "Explore",
            ctaUrl: "#projects",
            cta2Text: "Connect",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "linear-gradient(135deg, #0066cc 0%, #0099ff 100%)",
            textColor: "#ffffff",
            accentColor: "#00ccff",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: true,
            gradFrom: "#0066cc",
            gradTo: "#0099ff",
            gradientText: true,
            headlineSize: "text-6xl",
            fontWeight: "font-bold",
          },
          animation: { type: "slide-up", duration: "700", scrollTrigger: true },
        },
        about: {
          content: {
            title: "Our Mission",
            description:
              "We're a team of creatives dedicated to building digital solutions that are as fluid and adaptive as water. We bring calm and clarity to the digital chaos.",
            image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=400",
            imageShape: "circle",
            showStats: true,
            showResume: true,
            resumeUrl: "#",
            tags: ["UX Research", "Frontend Dev", "Data Visualization", "Product Strategy"],
            stats: [
              { number: 6, suffix: "+", label: "Years" },
              { number: 45, suffix: "+", label: "Projects" },
              { number: 22, suffix: "+", label: "Clients" },
              { number: 100, suffix: "%", label: "Flow" },
            ],
            timeline: [
              { year: "2024", title: "Deep Blue", description: "Launched marine conservation platform." },
              { year: "2022", title: "Wave", description: "Released music streaming app." },
              { year: "2020", title: "Tide", description: "First weather dashboard." },
            ],
          },
          styles: {
            layout: "image-right",
            bgColor: "#e6f7ff",
            textColor: "#003366",
            accentColor: "#0099ff",
            padding: "p-12",
            minHeight: "auto",
            bgPattern: "waves",
          },
          animation: { type: "fade", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Our Work",
            subtitle: "Making waves",
            layout: "grid",
            columns: 3,
            showFilter: true,
            hoverOverlay: true,
            projects: [
              {
                title: "Deep Blue",
                description: "Marine conservation platform.",
                image: "https://picsum.photos/id/18/400/300",
                tags: ["React", "D3"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Wave",
                description: "Music streaming app for indie artists.",
                image: "https://picsum.photos/id/24/400/300",
                tags: ["Next.js", "Tailwind"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Tide",
                description: "Real-time weather dashboard.",
                image: "https://picsum.photos/id/12/400/300",
                tags: ["Vue", "Chart.js"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#e6f7ff",
            cardStyle: "glass",
          },
          animation: { type: "zoom", duration: "500", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Our Skills",
            displayStyle: "bars",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "UX Research", level: 92, icon: "🔍" },
              { name: "Frontend Dev", level: 88, icon: "⚛️" },
              { name: "Data Visualization", level: 85, icon: "📊" },
              { name: "Product Strategy", level: 78, icon: "🚀" },
            ],
          },
          styles: {
            bgColor: "#e6f7ff",
            barColor: "#0099ff",
          },
          animation: { type: "slide-left", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "Let's Connect",
            subtitle: "We'd love to hear from you.",
            email: "hello@oceanic.studio",
            phone: "+1 (555) 444-5678",
            location: "Sydney, AU",
            showForm: true,
            showSocial: true,
            github: "https://github.com/oceanic",
            linkedin: "https://linkedin.com/company/oceanic",
            twitter: "https://twitter.com/oceanic",
          },
          styles: {
            layout: "split",
            bgColor: "#e6f7ff",
            accentColor: "#0099ff",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Oceanic Studio — Ride the digital wave.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#003366",
            textColor: "#b3e0ff",
          },
        },
      },
    },
  
    royal: {
      name: "Royal Majesty",
      icon: "👑",
      description: "Purple, gold, luxurious",
      sections: {
        navbar: {
          content: {
            logo: "Regal",
            logoGradient: true,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "pill", bgHex: "#ffd966" },
            linkHoverEffect: "slide",
            glassmorphism: false,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-serif",
            fontWeight: "font-semibold",
          },
          styles: {
            bgColor: "#2d1b4e",
            textColor: "#ffefc0",
            padding: "py-4 px-6",
            borderRadius: "rounded-lg",
          },
        },
        hero: {
          content: {
            title: "Embrace the Elegance",
            subtitle: "Regal Studio",
            description:
              "Luxury design for discerning brands. We craft digital experiences that command attention and inspire awe.",
            ctaText: "Enter",
            ctaUrl: "#projects",
            cta2Text: "Inquire",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "linear-gradient(135deg, #4a2f7d 0%, #7d3c98 100%)",
            textColor: "#ffefc0",
            accentColor: "#ffd966",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: true,
            gradFrom: "#4a2f7d",
            gradTo: "#7d3c98",
            gradientText: true,
            headlineSize: "text-6xl",
            fontWeight: "font-black",
          },
          animation: { type: "zoom", duration: "700", scrollTrigger: true },
        },
        about: {
          content: {
            title: "Our Legacy",
            description:
              "We are artisans of the digital realm, blending tradition with innovation to create timeless works of art for the modern age.",
            image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=400",
            imageShape: "square",
            showStats: true,
            showResume: true,
            resumeUrl: "#",
            tags: ["Brand Strategy", "UI/UX", "Animation", "Development"],
            stats: [
              { number: 10, suffix: "+", label: "Years" },
              { number: 80, suffix: "+", label: "Projects" },
              { number: 35, suffix: "+", label: "Clients" },
              { number: 100, suffix: "%", label: "Luxury" },
            ],
            timeline: [
              { year: "2024", title: "Royal Court", description: "Opened London office." },
              { year: "2020", title: "Crown Jewel", description: "Launched luxury e‑commerce." },
              { year: "2015", title: "Foundation", description: "Studio established." },
            ],
          },
          styles: {
            layout: "image-left",
            bgColor: "#f9f2e6",
            textColor: "#2d1b4e",
            accentColor: "#7d3c98",
            padding: "p-12",
            minHeight: "auto",
            bgPattern: "grid",
          },
          animation: { type: "slide-right", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Our Creations",
            subtitle: "Masterpieces of design",
            layout: "grid",
            columns: 3,
            showFilter: true,
            hoverOverlay: true,
            projects: [
              {
                title: "Crown Jewel",
                description: "E-commerce for luxury jewelry.",
                image: "https://picsum.photos/id/20/400/300",
                tags: ["Shopify", "3D"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Palace",
                description: "Virtual tour of historic estates.",
                image: "https://picsum.photos/id/21/400/300",
                tags: ["Three.js", "WebGL"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Scepter",
                description: "Portfolio for high-end fashion.",
                image: "https://picsum.photos/id/24/400/300",
                tags: ["Next.js", "Framer Motion"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#f9f2e6",
            cardStyle: "shadow",
          },
          animation: { type: "zoom", duration: "500", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Our Craft",
            displayStyle: "bars",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "Brand Strategy", level: 95, icon: "🏷️" },
              { name: "UI/UX", level: 92, icon: "🎨" },
              { name: "Animation", level: 88, icon: "✨" },
              { name: "Development", level: 85, icon: "💻" },
            ],
          },
          styles: {
            bgColor: "#f9f2e6",
            barColor: "#7d3c98",
          },
          animation: { type: "slide-left", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "Request an Audience",
            subtitle: "Let's discuss your royal treatment.",
            email: "royal@regal.studio",
            phone: "+1 (555) 777-8888",
            location: "London, UK",
            showForm: true,
            showSocial: true,
            github: "https://github.com/regal",
            linkedin: "https://linkedin.com/company/regal",
            twitter: "https://twitter.com/regal",
          },
          styles: {
            layout: "split",
            bgColor: "#f9f2e6",
            accentColor: "#7d3c98",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Regal Studio — Where elegance meets innovation.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#2d1b4e",
            textColor: "#ffefc0",
          },
        },
      },
    },
  
    pastel: {
      name: "Pastel Paradise",
      icon: "🌸",
      description: "Soft pinks, mint greens, dreamy",
      sections: {
        navbar: {
          content: {
            logo: "Blush",
            logoGradient: true,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "pill", bgHex: "#fbc4c4" },
            linkHoverEffect: "scale",
            glassmorphism: true,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-sans",
            fontWeight: "font-light",
          },
          styles: {
            bgColor: "rgba(255, 245, 245, 0.9)",
            textColor: "#6b4e4e",
            padding: "py-3 px-6",
            borderRadius: "rounded-2xl",
          },
        },
        hero: {
          content: {
            title: "Soft & Sweet",
            subtitle: "Blush Studio",
            description:
              "We create gentle, delightful digital experiences that feel like a warm hug. Let's make something beautiful together.",
            ctaText: "Discover",
            ctaUrl: "#projects",
            cta2Text: "Say Hi",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "linear-gradient(135deg, #ffe6f0 0%, #c4e0fa 100%)",
            textColor: "#6b4e4e",
            accentColor: "#fbc4c4",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: true,
            gradFrom: "#ffe6f0",
            gradTo: "#c4e0fa",
            gradientText: true,
            headlineSize: "text-5xl",
            fontWeight: "font-light",
          },
          animation: { type: "fade", duration: "700", scrollTrigger: true },
        },
        about: {
          content: {
            title: "Our Vibe",
            description:
              "We're a cozy team of designers and developers who believe in the power of kindness and creativity. Our work is infused with softness and joy.",
            image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
            imageShape: "circle",
            showStats: true,
            showResume: true,
            resumeUrl: "#",
            tags: ["UI Design", "Illustration", "Frontend Dev", "Storytelling"],
            stats: [
              { number: 4, suffix: "+", label: "Years" },
              { number: 28, suffix: "+", label: "Projects" },
              { number: 15, suffix: "+", label: "Clients" },
              { number: 100, suffix: "%", label: "Joy" },
            ],
            timeline: [
              { year: "2024", title: "Dreamy Era", description: "Launched new brand identity." },
              { year: "2022", title: "Blossom", description: "Opened creative studio." },
              { year: "2020", title: "Seed", description: "Started freelance journey." },
            ],
          },
          styles: {
            layout: "image-right",
            bgColor: "#fff9f9",
            textColor: "#6b4e4e",
            accentColor: "#fbc4c4",
            padding: "p-12",
            minHeight: "auto",
            bgPattern: "dots",
          },
          animation: { type: "fade", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Our Creations",
            subtitle: "Made with love",
            layout: "grid",
            columns: 3,
            showFilter: true,
            hoverOverlay: true,
            projects: [
              {
                title: "Candy",
                description: "E-commerce for artisan confectionery.",
                image: "https://picsum.photos/id/31/400/300",
                tags: ["WooCommerce", "Custom"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Dreamscape",
                description: "Meditation app with soothing UI.",
                image: "https://picsum.photos/id/33/400/300",
                tags: ["React Native", "Firebase"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Blossom",
                description: "Florist portfolio.",
                image: "https://picsum.photos/id/29/400/300",
                tags: ["Next.js", "Tailwind"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#fff9f9",
            cardStyle: "glass",
          },
          animation: { type: "zoom", duration: "500", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Our Skills",
            displayStyle: "bars",
            showPercentage: true,
            animateBars: true,
            skills: [
              { name: "UI Design", level: 92, icon: "🎨" },
              { name: "Illustration", level: 88, icon: "✏️" },
              { name: "Frontend Dev", level: 85, icon: "💻" },
              { name: "Storytelling", level: 78, icon: "📚" },
            ],
          },
          styles: {
            bgColor: "#fff9f9",
            barColor: "#fbc4c4",
          },
          animation: { type: "slide-left", duration: "500", scrollTrigger: true },
        },
        contact: {
          content: {
            title: "Let's Create Magic",
            subtitle: "We'd love to hear from you.",
            email: "hello@blush.studio",
            phone: "+1 (555) 333-2222",
            location: "Copenhagen, DK",
            showForm: true,
            showSocial: true,
            github: "https://github.com/blush",
            linkedin: "https://linkedin.com/company/blush",
            twitter: "https://twitter.com/blush",
          },
          styles: {
            layout: "split",
            bgColor: "#fff9f9",
            accentColor: "#fbc4c4",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Blush Studio — Softly crafted.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#ffe6f0",
            textColor: "#6b4e4e",
          },
        },
      },
    },
  
    noir: {
      name: "Dark Noir",
      icon: "🖤",
      description: "High contrast, black & white, dramatic",
      sections: {
        navbar: {
          content: {
            logo: "Noir",
            logoGradient: false,
            links: [
              { label: "Home", url: "#" },
              { label: "Work", url: "#projects" },
              { label: "About", url: "#about" },
              { label: "Contact", url: "#contact" },
            ],
            activeLink: "Home",
            activeStyle: { type: "bold" },
            linkHoverEffect: "color",
            glassmorphism: false,
            sticky: true,
            shrinkOnScroll: true,
            fontFamily: "font-mono",
            fontWeight: "font-bold",
            textTransform: "uppercase",
          },
          styles: {
            bgColor: "#000000",
            textColor: "#ffffff",
            padding: "py-4 px-6",
            borderRadius: "none",
          },
        },
        hero: {
          content: {
            title: "Light in Darkness",
            subtitle: "Noir Studio",
            description:
              "We craft bold, high-contrast digital experiences that cut through the noise. Minimalist, powerful, unforgettable.",
            ctaText: "ENTER",
            ctaUrl: "#projects",
            cta2Text: "CONTACT",
            cta2Url: "#contact",
            showScroll: true,
          },
          styles: {
            bgColor: "#000000",
            textColor: "#ffffff",
            accentColor: "#ffffff",
            minHeight: "100vh",
            padding: "p-12",
            textAlign: "center",
            layout: "stacked",
            gradient: false,
            gradientText: false,
            headlineSize: "text-7xl",
            fontWeight: "font-black",
          },
          animation: { type: "blur", duration: "700", scrollTrigger: true },
        },
        about: {
          content: {
            title: "The Edge",
            description:
              "We are a team of minimalists who believe that less is more. Our work is stark, bold, and leaves a lasting impression.",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
            imageShape: "square",
            showStats: false,
            showResume: false,
            tags: ["Minimalist Design", "Performance", "Typography", "WebGL"],
          },
          styles: {
            layout: "text-only",
            bgColor: "#1a1a1a",
            textColor: "#ffffff",
            accentColor: "#ffffff",
            padding: "p-12",
            minHeight: "auto",
            bgPattern: "none",
          },
          animation: { type: "fade", duration: "500", scrollTrigger: true },
        },
        projects: {
          content: {
            title: "Works",
            subtitle: "Selected projects",
            layout: "grid",
            columns: 2,
            showFilter: false,
            hoverOverlay: true,
            projects: [
              {
                title: "Eclipse",
                description: "Dark-themed productivity app.",
                image: "https://picsum.photos/id/25/400/300",
                tags: ["React", "Electron"],
                liveUrl: "#",
                githubUrl: "#",
              },
              {
                title: "Void",
                description: "Immersive experimental website.",
                image: "https://picsum.photos/id/26/400/300",
                tags: ["Three.js", "WebGL"],
                liveUrl: "#",
                githubUrl: "#",
              },
            ],
          },
          styles: {
            bgColor: "#000000",
            cardStyle: "border",
          },
          animation: { type: "zoom-out", duration: "500", scrollTrigger: true },
        },
        skills: {
          content: {
            title: "Expertise",
            displayStyle: "tags",
            showPercentage: false,
            animateBars: false,
            skills: [
              { name: "Minimalist Design", level: 0, icon: "" },
              { name: "Performance", level: 0, icon: "" },
              { name: "Typography", level: 0, icon: "" },
              { name: "WebGL", level: 0, icon: "" },
            ],
          },
          styles: {
            bgColor: "#000000",
            barColor: "#ffffff",
          },
          animation: { type: "none", scrollTrigger: false },
        },
        contact: {
          content: {
            title: "Contact",
            subtitle: "Let's create something bold.",
            email: "hello@noir.studio",
            phone: "+1 (555) 111-2222",
            location: "Berlin, DE",
            showForm: true,
            showSocial: true,
            github: "https://github.com/noir",
            linkedin: "https://linkedin.com/company/noir",
            twitter: "https://twitter.com/noir",
          },
          styles: {
            layout: "centered",
            bgColor: "#000000",
            accentColor: "#ffffff",
          },
          animation: { type: "slide-up", duration: "500", scrollTrigger: true },
        },
        footer: {
          content: {
            copyright: "© 2025 Noir Studio — Bold by design.",
            showSocial: true,
            backToTop: true,
          },
          styles: {
            bgColor: "#000000",
            textColor: "#ffffff",
          },
        },
      },
    },
  };

export const TemplateSwitcher = () => {
  const { sections, updateSection, updateSectionStyles, updateSectionAnimation } = useStore();
  const [message, setMessage] = useState(null);

  const applyTemplate = (templateKey) => {
    const template = TEMPLATES[templateKey];
    if (!template) return;

    sections.forEach((section) => {
      const templateSection = template.sections[section.type];
      if (templateSection) {
        updateSection(section.id, {
          content: { ...section.content, ...templateSection.content },
        });
        updateSectionStyles(section.id, templateSection.styles);
        if (templateSection.animation) {
          updateSectionAnimation(section.id, templateSection.animation);
        }
      }
    });

    setMessage(`✨ ${template.name} applied!`);
    setTimeout(() => setMessage(null), 2000);
  };

  return (
    <Panel title="Templates" icon={<TemplateIcon size={18} />} defaultOpen={true}>
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(TEMPLATES).map(([key, template]) => (
          <button
            key={key}
            onClick={() => applyTemplate(key)}
            className="flex flex-col items-center gap-1 p-2 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-indigo-500 transition-colors group relative"
          >
            <span className="text-xl">{template.icon}</span>
            <span className="text-xs font-medium text-slate-300 group-hover:text-indigo-400">
              {template.name}
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5 hidden group-hover:block absolute -top-6 bg-slate-800 px-2 py-0.5 rounded shadow-lg whitespace-nowrap z-10">
              {template.description}
            </span>
          </button>
        ))}
      </div>
      {message && (
        <div className="mt-3 text-center text-xs text-green-400 bg-green-900/30 py-1 rounded animate-pulse">
          {message}
        </div>
      )}
      <p className="text-[10px] text-slate-500 text-center mt-3">
        ⚡ Instantly transform your site with a single click
      </p>
    </Panel>
  );
};