import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Film, Layers, Pause, Play } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import {
  AI_VIDEO_TOOLS_EXPLORED,
  ORIGINAL_CREATIVE_PROJECTS,
  ORIGINAL_PROJECT_FILTERS,
  OriginalCreativeProject,
  ProjectFilterGroup,
  VIDEO_EXPERIMENTS_CATEGORIES,
  VIDEO_PROJECTS,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';
import { ProjectDossierModal } from './ProjectDossierModal';

export const VideoAnimationSection: React.FC = () => {
  const [activeVideoCategory, setActiveVideoCategory] = useState(VIDEO_EXPERIMENTS_CATEGORIES[0]);
  const [isSlatePlaying, setIsSlatePlaying] = useState(false);

  const activeVideoProject =
    VIDEO_PROJECTS.find((p) => p.category === activeVideoCategory) || VIDEO_PROJECTS[0];

  return (
    <section id="video-animation" className="py-12 lg:py-14 bg-white text-[#181B19] border-t border-[#181B19]/10">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#181B19]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
              AI Video, Animation &amp; Cinematic Production
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
              FROM STILL IMAGINATION TO MOVING STORIES
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-[#4E544F] max-w-lg leading-relaxed">
            Exploring storyboards, character motion, fantasy trailers, storybook animation, and sound experiments
            using playable video placeholders while reels remain in active development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* 5 Production Categories */}
          <div className="lg:col-span-4 space-y-2.5">
            {VIDEO_EXPERIMENTS_CATEGORIES.map((category, idx) => {
              const active = activeVideoCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveVideoCategory(category);
                    setIsSlatePlaying(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl cursor-pointer flex items-center justify-between gap-4 border transition-colors ${
                    active
                      ? 'bg-[#11241C] border-[#11241C] text-[#FAF8F4] shadow-[0_14px_30px_-10px_rgba(17,36,28,0.28)]'
                      : 'floating-card floating-card-interactive text-[#11241C]'
                  }`}
                >
                  <div>
                    <span className={`font-mono text-[11px] tabular-nums ${active ? 'text-[#D9C3A3]' : 'text-[#93512E]'}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-base font-medium mt-0.5">{category}</p>
                  </div>
                  <Film className={`w-4 h-4 shrink-0 ${active ? 'text-[#D9C3A3]' : 'text-[#5F7367]'}`} />
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-[#181B19]/10">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#93512E] mb-1.5">
                Tools Explored in Video &amp; Sound
              </p>
              <p className="text-base leading-relaxed text-[#4E544F]">
                {AI_VIDEO_TOOLS_EXPLORED.join(' · ')}
              </p>
            </div>
          </div>

          {/* Playable Video Placeholder Screening Stage */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden floating-card">
            <div className="relative h-[260px] sm:h-[320px] lg:h-[360px] w-full overflow-hidden bg-[#060B09]">
              {activeVideoProject.imageUrl ? (
                <EditorialImage
                  src={activeVideoProject.imageUrl}
                  alt={activeVideoProject.title}
                  fallbackTitle={activeVideoProject.title}
                  plateVariant={activeVideoProject.plateVariant}
                  className={`w-full h-full object-cover transition-transform duration-[4500ms] ease-out ${
                    isSlatePlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
              ) : (
                <CustomArtworkPlate variant={activeVideoProject.plateVariant} title={activeVideoProject.title} />
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B09]/92 via-transparent to-[#060B09]/45" />

              <div className="absolute top-4 inset-x-5 flex items-center justify-between text-xs text-[#D9C3A3]">
                <span>{activeVideoProject.aspectLabel}</span>
                <span>{activeVideoProject.placeholderStatus}</span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsSlatePlaying((prev) => !prev)}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#0B120F]/88 hover:bg-[#93512E] text-[#FAF8F4] border border-[#FAF8F4]/25 backdrop-blur-sm transition-colors text-xs font-medium cursor-pointer"
                >
                  {isSlatePlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>
                    {isSlatePlaying ? 'Motion Slate Previewing (Placeholder)' : 'Play Video Placeholder Slate'}
                  </span>
                </button>
              </div>

              <div className="absolute bottom-5 inset-x-6">
                <p className="text-xs text-[#D9C3A3]">{activeVideoProject.disciplineFocus}</p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4] mt-0.5">
                  {activeVideoProject.title}
                </h3>
              </div>
            </div>

            <div className="p-5 md:p-6 space-y-4 bg-white text-[#181B19]">
              <p className="text-base md:text-[17px] leading-[1.65] text-[#4E544F]">{activeVideoProject.concept}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#181B19]/10">
                <div>
                  <h4 className="text-xs font-medium tracking-[0.12em] uppercase text-[#93512E] mb-3 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Production Exploration Pipeline</span>
                  </h4>
                  <ul className="space-y-2 text-base text-[#4E544F]">
                    {activeVideoProject.pipeline.map((step, i) => (
                      <li key={step} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#93512E] tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-medium tracking-[0.12em] uppercase text-[#93512E] mb-3">
                    Camera, Lighting &amp; Storyboard Notes
                  </h4>
                  <ul className="space-y-2 text-base text-[#4E544F]">
                    {activeVideoProject.cameraAndLightingNotes.map((note) => (
                      <li key={note} className="leading-relaxed">
                        · {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const VisualWorldsSection: React.FC = () => {
  const [filterGroup, setFilterGroup] = useState<ProjectFilterGroup>('All Projects');
  const [selectedProject, setSelectedProject] = useState<OriginalCreativeProject | null>(null);

  const visibleProjects = useMemo(() => {
    if (filterGroup === 'All Projects') return ORIGINAL_CREATIVE_PROJECTS;
    return ORIGINAL_CREATIVE_PROJECTS.filter((project) => project.filterGroup === filterGroup);
  }, [filterGroup]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="my-projects" className="py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
        {/* MY PROJECTS Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-5 border-b border-[#181B19]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
              Original Creative Projects
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C]">
              MY PROJECTS
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-[#4E544F] max-w-xl leading-relaxed">
            Seven original fantasy universes, character-driven stories, illustrated children&apos;s books, and
            AI-assisted visual development projects. Click any project to view its full creative dossier and workflow.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="Filter Original Creative Projects" className="flex flex-wrap gap-2 mb-7">
          {ORIGINAL_PROJECT_FILTERS.map((tab) => {
            const active = filterGroup === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilterGroup(tab)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#11241C] text-[#FAF8F4]'
                    : 'bg-[#F7F7F5] border border-[#181B19]/10 text-[#4E544F] hover:bg-[#E3EAE3] hover:text-[#11241C]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Projects Grid: Featured Project 01 + 3 + 3 on Desktop when All Projects is shown */}
        <div id="visual-development" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => {
            const isLeadFeature = filterGroup === 'All Projects' && idx === 0;
            const isActiveModal = selectedProject?.id === project.id;

            return (
              <article
                key={project.id}
                className={`group rounded-2xl overflow-hidden floating-card ${
                  isLeadFeature ? 'md:col-span-2 lg:col-span-3 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <div
                  className={
                    isLeadFeature
                      ? 'lg:col-span-5 h-56 sm:h-64 lg:h-full min-h-[220px] overflow-hidden bg-[#F7F7F5]'
                      : 'h-48 sm:h-52 w-full overflow-hidden bg-[#F7F7F5]'
                  }
                >
                  {project.imageUrl ? (
                    <EditorialImage
                      src={project.imageUrl}
                      alt={`${project.number} — ${project.title}`}
                      fallbackTitle={project.title}
                      plateVariant={project.plateVariant}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <CustomArtworkPlate
                      variant={project.plateVariant}
                      title={project.title}
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                </div>

                <div
                  className={
                    isLeadFeature
                      ? 'lg:col-span-7 p-6 md:p-7 flex flex-col justify-center'
                      : 'p-5 md:p-6 flex-1 flex flex-col justify-between'
                  }
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span className="font-mono text-xs font-semibold text-[#93512E] block mb-1">
                        {project.number}
                      </span>

                      <h3
                        className={`font-display font-medium text-[#11241C] ${
                          isLeadFeature ? 'text-2xl md:text-3xl' : 'text-2xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-1.5 text-sm font-medium text-[#5F7367]">{project.category}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-haspopup="dialog"
                      aria-expanded={isActiveModal}
                      aria-label={`Open details for ${project.title}`}
                      className="group/arrow w-10 h-10 rounded-full border border-[#181B19]/15 bg-[#FAF8F4] text-[#11241C] hover:bg-[#11241C] hover:border-[#11241C] hover:text-[#FAF8F4] hover:scale-105 hover:shadow-sm inline-flex items-center justify-center shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
                    >
                      <ChevronDown
                        strokeWidth={1.75}
                        className="w-4 h-4 transition-transform duration-200 group-hover/arrow:translate-y-0.5"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Centered Editorial Project Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDossierModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNavigateToSection={(selector) => {
              setSelectedProject(null);
              setTimeout(() => {
                const el = document.querySelector(selector);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 160);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
