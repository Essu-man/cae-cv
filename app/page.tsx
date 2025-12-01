'use client';

import Image from 'next/image';
import { Zap, Code, Database, Flame, Rocket, Palette, Server, ShoppingCart, Tractor, FileText, Sparkles, Briefcase, ChevronRight, Globe } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = [
    { name: "Next.js", category: "Frontend & Backend", Icon: Zap, color: "text-blue-600" },
    { name: "React", category: "Frontend", Icon: Code, color: "text-cyan-600" },
    { name: "TypeScript", category: "Language", Icon: Code, color: "text-blue-700" },
    { name: "MySQL", category: "Database", Icon: Database, color: "text-orange-600" },
    { name: "Firebase", category: "Backend & Database", Icon: Flame, color: "text-amber-600" },
    { name: "FastAPI", category: "Backend", Icon: Rocket, color: "text-green-600" },
    { name: "Tailwind CSS", category: "Styling", Icon: Palette, color: "text-teal-600" },
    { name: "Node.js", category: "Backend", Icon: Server, color: "text-green-700" },
  ];

  const projects = [
    {
      name: "Cediman",
      description: "E-commerce platform specializing in selling jerseys with full shopping cart, payment integration, and inventory management.",
      tags: ["Next.js", "E-commerce", "Full Stack"],
      color: "from-blue-500 to-cyan-500",
      Icon: ShoppingCart,
      link: "https://www.cediman.com"
    },
    {
      name: "Minuty",
      description: "Document minuting application for creating, managing, and organizing meeting minutes and documentation.",
      tags: ["Productivity", "Document Management"],
      color: "from-purple-500 to-pink-500",
      Icon: FileText,
      link: "https://minuty.vercel.app"
    },
    {
      name: "NGO",
      description: "Non-profit web platform.",
      tags: ["Next.js", "Non-profit", "Web"],
      color: "from-sky-500 to-teal-500",
      Icon: Globe,
      link: "https://ngo-two-olive.vercel.app/"
    },
    {
      name: "AgriRent",
      description: "Mobile application for renting agricultural equipment and hiring laborers, connecting farmers with resources efficiently.",
      tags: ["Mobile App", "Rental Platform", "Agriculture"],
      color: "from-green-500 to-emerald-500",
      Icon: Tractor
    },
    {
      name: "Plates Secretization System",
      description: "System for managing and secretizing vehicle plate information with secure data handling and processing capabilities.",
      tags: ["Security", "Data Management", "Backend"],
      color: "from-indigo-500 to-blue-500",
      Icon: Database
    },
    {
      name: "Poultry Farm Management System",
      description: "Comprehensive management system for poultry farms including inventory, health monitoring, and production tracking.",
      tags: ["Agriculture", "Management", "Full Stack"],
      color: "from-amber-500 to-orange-500",
      Icon: Server
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-zinc-950 dark:via-black dark:to-zinc-900 relative overflow-hidden">
      {/* Custom cursor follower */}
      <div
        className="fixed w-6 h-6 pointer-events-none z-50 mix-blend-difference"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.1s ease-out, top 0.1s ease-out'
        }}
      >
        <div className="w-full h-full rounded-full bg-white opacity-50" />
      </div>

      {/* Mouse follower particles */}
      <div
        className="fixed w-32 h-32 pointer-events-none z-40 opacity-30"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.3s ease-out, top 0.3s ease-out'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full filter blur-2xl" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient blobs that react to mouse */}
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-20 transition-transform duration-500"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        />
        <div
          className="absolute top-40 right-10 w-72 h-72 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-20 transition-transform duration-700"
          style={{
            transform: `translate(${-mousePosition.x * 0.015}px, ${mousePosition.y * 0.015}px)`
          }}
        />
        <div
          className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-20 transition-transform duration-600"
          style={{
            transform: `translate(${mousePosition.x * 0.01}px, ${-mousePosition.y * 0.01}px)`
          }}
        />

        {/* Geometric shapes that follow mouse */}
        <div
          className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-blue-200 dark:border-blue-900 rounded-lg rotate-45 transition-all duration-700"
          style={{
            transform: `translate(${mousePosition.x * 0.03}px, ${mousePosition.y * 0.03}px) rotate(45deg)`
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-24 h-24 border-2 border-purple-200 dark:border-purple-900 rounded-full transition-all duration-500"
          style={{
            transform: `translate(${-mousePosition.x * 0.025}px, ${mousePosition.y * 0.025}px)`
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-40 h-40 border-2 border-pink-200 dark:border-pink-900 rounded-lg rotate-12 transition-all duration-800"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${-mousePosition.y * 0.02}px) rotate(12deg)`
          }}
        />
        <div
          className="absolute top-2/3 right-1/3 w-28 h-28 border-2 border-indigo-200 dark:border-indigo-900 rounded-full transition-all duration-600"
          style={{
            transform: `translate(${-mousePosition.x * 0.018}px, ${-mousePosition.y * 0.018}px)`
          }}
        />

        {/* Dots pattern */}
        <div className="absolute top-10 right-20 grid grid-cols-3 gap-4 opacity-30">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-blue-400 dark:bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
          ))}
        </div>
        <div className="absolute bottom-20 left-20 grid grid-cols-3 gap-4 opacity-30">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-purple-400 dark:bg-purple-600 rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 md:py-32 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Picture */}
          <div className="mb-8 animate-fade-in-down">
            <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-4">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse opacity-75" />
              <Image
                src="/image.png"
                alt="Constance Akua Essuman"
                width={160}
                height={160}
                className="relative rounded-full border-4 border-white dark:border-zinc-800 shadow-xl object-cover"
                priority
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:bg-zinc-800 border-2 border-blue-200 dark:border-zinc-700 animate-fade-in-down animation-delay-200">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-zinc-400" />
            <span className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 dark:from-zinc-100 dark:to-zinc-400 bg-clip-text text-transparent">Welcome to my portfolio</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-zinc-100 animate-fade-in-up animation-delay-200">
            Constance Akua Essuman
          </h1>

          <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in-up animation-delay-300">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-blue-400" />
            <p className="text-lg md:text-xl text-blue-600 dark:text-blue-400 font-semibold">3+ Years Experience</p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-blue-400" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-zinc-100 dark:to-zinc-400 bg-clip-text text-transparent animate-fade-in-up animation-delay-400">
            Full Stack Developer
          </h2>
          <p className="text-xl md:text-2xl text-slate-700 dark:text-zinc-400 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-500">
            Building modern web and mobile applications with Next.js, Firebase, MySQL, and FastAPI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
            <a
              href="#projects"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="flex items-center justify-center gap-2">
                View Projects
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="#skills"
              className="group px-8 py-4 bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-100 rounded-full font-semibold border-2 border-slate-300 dark:border-zinc-600 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-xl hover:scale-105 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="flex items-center justify-center gap-2">
                My Skills
                <Sparkles className="w-5 h-5 text-slate-800 dark:text-zinc-100" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="container mx-auto px-6 py-20 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:bg-zinc-800 text-blue-600 dark:text-zinc-300 font-semibold mb-4">
              <Briefcase className="w-4 h-4" />
              MY TOOLKIT
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:text-zinc-100 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg">
              Technologies I work with to bring ideas to life
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="group p-6 rounded-2xl bg-white/80 dark:bg-zinc-900 backdrop-blur-sm border-2 border-slate-200 dark:border-zinc-800 hover:border-blue-400 dark:hover:border-zinc-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <skill.Icon className={`w-8 h-8 ${skill.color} mb-3 group-hover:scale-125 transition-transform duration-300`} />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-zinc-100 mb-1">
                  {skill.name}
                </h3>
                <p className="text-sm text-slate-500 dark:text-zinc-500">
                  {skill.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-6 py-20 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:bg-zinc-800 text-blue-600 dark:text-zinc-300 font-semibold mb-4">
              <Rocket className="w-4 h-4" />
              MY WORK
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:text-zinc-100 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-slate-600 dark:text-zinc-400 text-lg">
              Recent work that showcases my capabilities
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => {
              const ProjectWrapper = project.link ? 'a' : 'div';
              const wrapperProps = project.link ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {};

              return (
                <ProjectWrapper
                  key={project.name}
                  {...wrapperProps}
                  className="group relative p-8 rounded-2xl bg-white/80 dark:bg-zinc-900 backdrop-blur-sm border-2 border-slate-200 dark:border-zinc-800 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  <div className="relative">
                    <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-zinc-800 dark:to-zinc-700 rounded-xl inline-block mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <project.Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-zinc-100 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.name}
                      {project.link && <span className="ml-2 text-sm text-blue-500">↗</span>}
                    </h3>
                    <p className="text-slate-600 dark:text-zinc-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-blue-50 to-purple-50 dark:bg-zinc-800 text-blue-700 dark:text-zinc-300 rounded-full border border-blue-200 dark:border-zinc-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ProjectWrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-slate-200 dark:border-zinc-800 relative">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-600 dark:text-zinc-400">
            © 2025 Portfolio. Built with Next.js and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
