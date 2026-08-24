import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Search, Filter, Info, Sparkles } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  // Floating hover preview coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 22, stiffness: 220 });
  const springY = useSpring(mouseY, { damping: 22, stiffness: 220 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX + 28);
      mouseY.set(e.clientY - 130);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  const categories = ['All', 'AI/ML', 'Full-Stack', 'Tools & Utilities'];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-32 sm:py-48 px-6 sm:px-12 md:px-16 bg-white text-[#09090b] relative z-10 transition-colors duration-700">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Intro Highlight Section (Otisium "featuring" lead) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl space-y-4"
        >
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block">
            // SELECTED PROJECTS &amp; WORKS
          </span>
          <p className="text-2xl sm:text-4xl md:text-5xl font-normal font-display leading-tight tracking-tight text-zinc-900">
            I build <span className="font-bold underline decoration-zinc-300 underline-offset-8">intelligent applications</span> that combine modern web technologies with artificial intelligence to solve real-world problems.
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-200">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#09090b] text-white font-bold shadow-md'
                    : 'bg-zinc-100 text-zinc-600 hover:text-black hover:bg-zinc-200'
                }`}
                data-cursor="pointer"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Field */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search project or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-100 border border-zinc-200 focus:border-black text-black placeholder-zinc-500 text-xs font-mono rounded-full pl-11 pr-4 py-3 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Minimalist In-Use Project Directory (Otisium signature style) */}
        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group py-8 sm:py-10 px-2 sm:px-4 hover:bg-zinc-50 transition-colors duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
              onClick={() => setActiveModalProject(project)}
              data-cursor="view"
            >
              {/* Left Column: Number & Title */}
              <div className="flex items-baseline gap-6 sm:gap-10">
                <span className="font-mono text-xs sm:text-sm text-zinc-400 font-semibold group-hover:text-black transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-zinc-900 group-hover:translate-x-2 transition-transform duration-300">
                  {project.title}
                </h3>
              </div>

              {/* Right Column: Subtitle, Tag & External Link */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between md:justify-end gap-3 sm:gap-6 pl-8 sm:pl-10 md:pl-0">
                <span className="text-xs sm:text-base font-sans text-zinc-500 group-hover:text-zinc-900 transition-colors">
                  {project.subtitle}
                </span>

                <div className="flex items-center gap-2 sm:gap-3 self-end sm:self-auto shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveModalProject(project);
                    }}
                    className="p-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors"
                    title="View details"
                    data-cursor="pointer"
                  >
                    <Info className="w-4 h-4" />
                  </button>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2.5 rounded-full bg-[#09090b] text-white hover:bg-accent hover:text-black transition-colors group-hover:scale-105 shadow-sm"
                    title="Launch project"
                    data-cursor="pointer"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center text-zinc-400 font-mono text-sm">
              <Filter className="w-6 h-6 mx-auto mb-2 opacity-40" />
              No matching projects found.
            </div>
          )}
        </div>

        {/* Floating Mouse Preview Card */}
        {hoveredProject && (
          <motion.div
            className="fixed pointer-events-none z-50 hidden lg:block"
            style={{
              x: springX,
              y: springY,
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
          >
            <div className="w-80 p-6 rounded-2xl bg-zinc-900 text-white border border-zinc-800 shadow-2xl backdrop-blur-xl space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-accent">
                <span>{hoveredProject.category}</span>
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {hoveredProject.stats?.[0]?.value || 'Active'}
                </span>
              </div>
              <h4 className="text-2xl font-bold font-display text-white">
                {hoveredProject.title}
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                {hoveredProject.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {hoveredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-[10px] font-mono text-zinc-300 bg-white/10 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Detail Modal */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      </div>
    </section>
  );
};
