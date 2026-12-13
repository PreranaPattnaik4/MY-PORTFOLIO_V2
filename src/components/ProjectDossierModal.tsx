import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Brush,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Film,
  Layers,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { OriginalCreativeProject, ProjectVisualAsset } from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';

interface ProjectDossierModalProps {
  project: OriginalCreativeProject;
  onClose: () => void;
  onNavigateToSection?: (selector: string) => void;
}

const SHOWCASE_GROUP_ORDER: ProjectVisualAsset['showcaseGroup'][] = [
  'Main Representative Artwork',
  'Supporting Illustrations & Visual Studies',
  'Character Portraits & Design Sheets',
  'Storybook Artwork & Selected Pages',
  'Final Creative Outputs & Animation Stills',
];

const DOSSIER_NAV_ITEMS = [
  { key: 'A', label: 'A · ID', target: 'dossier-sec-a' },
  { key: 'B', label: 'B · Overview & IP', target: 'dossier-sec-b' },
  { key: 'C', label: 'C · Worldbuilding', target: 'dossier-sec-c' },
  { key: 'D', label: 'D · Characters & Style', target: 'dossier-sec-d' },
  { key: 'E', label: 'E · Workflow', target: 'dossier-sec-e' },
  { key: 'F', label: 'F · Tools & Outputs', target: 'dossier-sec-f' },
  { key: 'G', label: 'G · Live', target: 'dossier-sec-g' },
];

const StatusBadge: React.FC<{
  status: string;
}> = ({ status }) => {
  const normalized = status.toLowerCase();
  let classes = 'bg-[#F7F7F5] border-[#181B19]/15 text-[#4E544F]';

  if (normalized.includes('completed') || normalized === 'established canon') {
    classes = 'bg-[#E3EAE3] border-[#5F7367]/30 text-[#11241C]';
  } else if (normalized.includes('progress') || normalized.includes('developing') || normalized.includes('active')) {
    classes = 'bg-[#FBF3ED] border-[#B46B43]/30 text-[#93512E]';
  } else if (normalized.includes('teaser')) {
    classes = 'bg-[#F5EDF0] border-[#8E7391]/30 text-[#4E3A50]';
  } else if (normalized.includes('planned')) {
    classes = 'bg-[#F7F7F5] border-[#181B19]/15 text-[#5F7367]';
  }

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border text-[11px] font-semibold tracking-wide uppercase whitespace-nowrap ${classes}`}
    >
      {status}
    </span>
  );
};

export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({
  project,
  onClose,
  onNavigateToSection,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const rightColumnRef = useRef<HTMLDivElement>(null);
  const leftColumnRef = useRef<HTMLDivElement>(null);

  const [spotlightAssetId, setSpotlightAssetId] = useState<string>(
    project.visualShowcase[0]?.id ?? 'default-main'
  );

  useEffect(() => {
    setSpotlightAssetId(project.visualShowcase[0]?.id ?? 'default-main');
    if (rightColumnRef.current) rightColumnRef.current.scrollTop = 0;
    if (leftColumnRef.current) leftColumnRef.current.scrollTop = 0;
  }, [project.id, project.visualShowcase]);

  const activeAsset: ProjectVisualAsset = useMemo(() => {
    return (
      project.visualShowcase.find((item) => item.id === spotlightAssetId) ??
      project.visualShowcase[0] ?? {
        id: 'default-main',
        showcaseGroup: 'Main Representative Artwork',
        title: project.title,
        caption: project.shortIntro,
        status: 'Completed',
        imageUrl: project.imageUrl,
        plateVariant: project.plateVariant,
      }
    );
  }, [project, spotlightAssetId]);

  const groupedShowcase = useMemo(() => {
    return SHOWCASE_GROUP_ORDER.map((group) => ({
      group,
      items: project.visualShowcase.filter((item) => item.showcaseGroup === group),
    })).filter((entry) => entry.items.length > 0);
  }, [project.visualShowcase]);

  const scrollToDossierSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isDefaultMainActive = activeAsset.id === project.visualShowcase[0]?.id;

  return (
    <motion.div
      key="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.1 : 0.22, ease: 'easeOut' }}
      className="fixed inset-0 z-50 bg-[#0B1410]/78 backdrop-blur-sm flex items-center justify-center p-2 sm:p-3 lg:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        key={project.id}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="w-[96vw] sm:w-[95vw] max-w-[1640px] max-h-[92vh] lg:h-[90vh] bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 lg:px-8 py-3 bg-white border-b border-[#181B19]/10 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#93512E] shrink-0">
              {project.number}
            </p>
            <span aria-hidden="true" className="text-[#5F7367]/60 hidden sm:inline">·</span>
            <p className="text-xs font-medium text-[#5F7367] truncate hidden sm:block">
              Creative Project Dossier · {project.title}
            </p>
          </div>

          {/* Quick Section Jump Links (Desktop) */}
          <nav aria-label="Dossier Sections" className="hidden xl:flex items-center gap-1">
            {DOSSIER_NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollToDossierSection(item.target)}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium text-[#4E544F] hover:text-[#11241C] hover:bg-[#F7F7F5] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-full bg-white border border-[#181B19]/15 hover:bg-[#11241C] hover:border-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Two-Column Split: 42% Visual Showcase + 58% Structured Project Dossier */}
        <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row bg-white">
          {/* LEFT COLUMN (42%): VISUAL SHOWCASE */}
          <aside
            ref={leftColumnRef}
            aria-label="Project Visual Showcase"
            className="w-full lg:w-[42%] shrink-0 lg:overflow-y-auto bg-[#FAF9F6] border-b lg:border-b-0 lg:border-r border-[#181B19]/10 p-5 sm:p-6 lg:p-7 space-y-6"
          >
            {/* Active Spotlight Frame */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                  {activeAsset.showcaseGroup}
                </p>
                <div className="flex items-center gap-2">
                  {!isDefaultMainActive && (
                    <button
                      type="button"
                      onClick={() => setSpotlightAssetId(project.visualShowcase[0]?.id ?? 'default-main')}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#181B19]/15 bg-white text-[11px] font-medium text-[#11241C] hover:border-[#93512E] hover:text-[#93512E] cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Main Art</span>
                    </button>
                  )}
                  <StatusBadge status={activeAsset.status} />
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-white border border-[#181B19]/10 shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden bg-white flex items-center justify-center">
                  {activeAsset.imageUrl ? (
                    <EditorialImage
                      src={activeAsset.imageUrl}
                      alt={activeAsset.title}
                      fallbackTitle={activeAsset.title}
                      plateVariant={activeAsset.plateVariant}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <CustomArtworkPlate
                      variant={activeAsset.plateVariant}
                      title={activeAsset.title}
                      className="h-full"
                    />
                  )}
                </div>
                <div className="px-4 py-3.5 bg-white border-t border-[#181B19]/10">
                  <p className="font-display text-xl font-medium text-[#11241C] leading-snug">
                    {activeAsset.title}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#4E544F] leading-relaxed">
                    {activeAsset.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Organized Visual Asset Categories */}
            <div className="space-y-5 pt-2 border-t border-[#181B19]/10">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F7367]">
                  Project Asset Archive ({project.visualShowcase.length})
                </p>
                <span className="text-[11px] text-[#5F7367]">Select plate to inspect</span>
              </div>

              {groupedShowcase.map(({ group, items }) => (
                <div key={group} className="space-y-2.5">
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#11241C]">
                    {group}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                    {items.map((asset) => {
                      const isSelected = asset.id === activeAsset.id;
                      return (
                        <button
                          key={asset.id}
                          type="button"
                          onClick={() => setSpotlightAssetId(asset.id)}
                          className={`group text-left rounded-xl overflow-hidden bg-white border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E] ${
                            isSelected
                              ? 'border-[#93512E] ring-1 ring-[#93512E]/35 shadow-sm'
                              : 'border-[#181B19]/10 hover:border-[#B46B43]/50'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F7F7F5] relative">
                            {asset.imageUrl ? (
                              <EditorialImage
                                src={asset.imageUrl}
                                alt={asset.title}
                                fallbackTitle={asset.title}
                                plateVariant={asset.plateVariant}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            ) : (
                              <CustomArtworkPlate variant={asset.plateVariant} title={asset.title} />
                            )}
                          </div>
                          <div className="p-3 space-y-1 border-t border-[#181B19]/10">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#11241C] truncate">
                                {asset.title}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#4E544F] line-clamp-2 leading-relaxed">
                              {asset.caption}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* RIGHT COLUMN (58%): STRUCTURED PROJECT INFORMATION (SECTIONS A–G) */}
          <div
            ref={rightColumnRef}
            className="w-full lg:w-[58%] lg:overflow-y-auto bg-white p-6 sm:p-8 lg:p-10 space-y-8"
          >
            {/* ============================================================== */}
            {/* A. PROJECT IDENTIFICATION                                      */}
            {/* ============================================================== */}
            <section id="dossier-sec-a" className="scroll-mt-6 space-y-4 pb-7 border-b border-[#181B19]/10">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-semibold tracking-[0.12em] uppercase text-[#93512E]">
                    A · {project.number}
                  </span>
                  <span aria-hidden="true" className="text-[#5F7367]">·</span>
                  <span className="px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#181B19]/10 font-medium text-[#11241C]">
                    {project.category}
                  </span>
                </div>
                <StatusBadge status={project.statusBadge} />
              </div>

              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#11241C] leading-[1.08]"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#5F7367]">{project.projectType}</p>
              </div>

              <p className="text-base md:text-[17px] leading-[1.68] text-[#181B19]">
                {project.shortIntro}
              </p>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#93512E]">
                  Creative Focus · {project.creativeFocus}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.disciplineTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#181B19]/10 text-xs font-medium text-[#11241C]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* ============================================================== */}
            {/* B. PROJECT OVERVIEW, CREATIVE VISION & ORIGINAL CREATIVE IP    */}
            {/* ============================================================== */}
            <section
              id="dossier-sec-b"
              aria-labelledby="dossier-overview-heading"
              className="scroll-mt-6 space-y-5 pb-7 border-b border-[#181B19]/10"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#93512E]">B</span>
                <h4
                  id="dossier-overview-heading"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]"
                >
                  Project Overview, Creative Vision &amp; Original Creative IP
                </h4>
              </div>

              {/* Project Overview */}
              <div className="space-y-3 text-base md:text-[17px] leading-[1.7] text-[#4E544F]">
                {project.summary.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#93512E]">
                    Storytelling Overview
                  </p>
                  <p className="text-sm sm:text-base text-[#181B19] leading-relaxed">
                    {project.storytellingOverview}
                  </p>
                </div>

                {project.creativeVision && (
                  <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#93512E]">
                      Creative Vision &amp; Artistic Direction
                    </p>
                    <p className="text-sm sm:text-base text-[#181B19] leading-relaxed">
                      {project.creativeVision}
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base">
                <div className="p-4 rounded-xl border border-[#181B19]/10 bg-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5F7367] mb-1">
                    Purpose &amp; Intended Audience
                  </p>
                  <p className="text-[#4E544F] leading-relaxed">{project.intendedAudience}</p>
                </div>
                {project.projectStatus && (
                  <div className="p-4 rounded-xl border border-[#181B19]/10 bg-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5F7367] mb-1">
                      Current Project Status
                    </p>
                    <p className="text-[#181B19] leading-relaxed">{project.projectStatus}</p>
                  </div>
                )}
              </div>

              {/* Original Creative IP & Ownership */}
              <div className="p-5 rounded-xl bg-[#FAF8F4] border border-[#B46B43]/25 space-y-3.5">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#93512E] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#11241C]">
                      Original Creative IP &amp; Authorship
                    </h5>
                    <p className="mt-1 text-sm sm:text-base font-medium text-[#11241C] leading-relaxed">
                      {project.originalIP.attributionStatement}
                    </p>
                  </div>
                </div>

                <ul className="space-y-1.5 text-sm sm:text-base text-[#4E544F] pl-1">
                  {project.originalIP.ipElements.map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[#93512E] font-semibold" aria-hidden="true">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[#181B19]/10 space-y-1.5 text-xs sm:text-sm text-[#4E544F]">
                  <p>
                    <strong className="text-[#11241C]">Universe &amp; Studio Context:</strong>{' '}
                    {project.originalIP.universeConnection}
                  </p>
                  <p>
                    <strong className="text-[#11241C]">Original IP vs. AI Production Assets:</strong>{' '}
                    {project.originalIP.aiDistinctionNote}
                  </p>
                </div>
              </div>
            </section>

            {/* ============================================================== */}
            {/* C. CREATIVE DEVELOPMENT & WORLDBUILDING                        */}
            {/* ============================================================== */}
            <section
              id="dossier-sec-c"
              aria-labelledby="dossier-worldbuilding-heading"
              className="scroll-mt-6 space-y-4 pb-7 border-b border-[#181B19]/10"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#93512E]">C</span>
                <h4
                  id="dossier-worldbuilding-heading"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E] flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Creative Development &amp; Worldbuilding</span>
                </h4>
              </div>

              <p className="text-base text-[#4E544F] leading-relaxed">
                {project.worldbuildingNotes.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {project.worldbuildingNotes.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-1.5"
                  >
                    <h5 className="text-xs font-semibold uppercase tracking-wider text-[#11241C]">
                      {pillar.title}
                    </h5>
                    <p className="text-sm text-[#4E544F] leading-relaxed">{pillar.detail}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5F7367] mb-2.5">
                  Core Creative Development Elements
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm sm:text-base leading-relaxed text-[#181B19]">
                  {project.creativeDevelopment.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#93512E] font-semibold" aria-hidden="true">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ============================================================== */}
            {/* D. CHARACTER DEVELOPMENT, ART STYLE & VISUAL IDENTITY          */}
            {/* ============================================================== */}
            <section
              id="dossier-sec-d"
              aria-labelledby="dossier-characters-heading"
              className="scroll-mt-6 space-y-5 pb-7 border-b border-[#181B19]/10"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#93512E]">D</span>
                <h4
                  id="dossier-characters-heading"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E] flex items-center gap-1.5"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Character Development, Art Style &amp; Visual Identity</span>
                </h4>
              </div>

              {/* Character Gallery */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#11241C]">
                  Character Gallery &amp; Established Canon
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.dossierCharacters.map((char) => (
                    <div
                      key={char.name}
                      className="rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 flex flex-col"
                    >
                      <div className="h-40 w-full overflow-hidden bg-white border-b border-[#181B19]/10">
                        {char.imageUrl ? (
                          <EditorialImage
                            src={char.imageUrl}
                            alt={char.name}
                            fallbackTitle={char.name}
                            plateVariant={char.plateVariant}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <CustomArtworkPlate variant={char.plateVariant} title={char.name} />
                        )}
                      </div>

                      <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <h5 className="font-display text-2xl font-medium text-[#11241C]">
                              {char.name}
                            </h5>
                            <StatusBadge status={char.status} />
                          </div>
                          <p className="text-xs font-medium text-[#93512E]">{char.role}</p>
                          <p className="text-sm text-[#181B19] leading-relaxed">{char.appearance}</p>
                          <p className="text-xs sm:text-sm text-[#4E544F] leading-relaxed">
                            {char.relationshipsAndCanon}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#181B19]/10 flex flex-wrap items-center gap-2">
                          {char.palette.map((swatch) => (
                            <span
                              key={swatch.name}
                              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4E544F]"
                            >
                              <span
                                className="w-3 h-3 rounded-full border border-[#181B19]/20 shrink-0"
                                style={{ backgroundColor: swatch.hex }}
                                aria-hidden="true"
                              />
                              <span>{swatch.name}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preserved Original Character Specification Blocks */}
              {project.characterSections && project.characterSections.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.characterSections.map((sec) => (
                    <div key={sec.heading} className="p-4 rounded-xl bg-white border border-[#181B19]/10">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-[#11241C] mb-1.5">
                        {sec.heading}
                      </h5>
                      {sec.description && (
                        <p className="text-xs sm:text-sm text-[#4E544F] mb-1.5 leading-relaxed">
                          {sec.description}
                        </p>
                      )}
                      <ul className="space-y-1 text-sm text-[#181B19] leading-relaxed">
                        {sec.details.map((detail) => (
                          <li key={detail}>· {detail}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Art Style & Creative Direction */}
              <div className="p-5 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Brush className="w-4 h-4 text-[#93512E]" />
                    <h5 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#11241C]">
                      Art Style &amp; Creative Direction
                    </h5>
                  </div>
                  {project.artDirection.usesPetalsMasterStyle && (
                    <span className="px-2.5 py-0.5 rounded-md bg-white border border-[#B46B43]/30 text-[11px] font-semibold text-[#93512E]">
                      PETALS Master Painting Style
                    </span>
                  )}
                </div>

                <div>
                  <p className="font-display text-xl font-medium text-[#11241C]">
                    {project.artDirection.styleTitle}
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-[#4E544F] leading-relaxed">
                    {project.artDirection.styleSummary}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-sm text-[#181B19]">
                  {project.artDirection.techniques.map((tech) => (
                    <li key={tech} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[#93512E] font-semibold" aria-hidden="true">·</span>
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#181B19]/10">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F7367] mb-1.5 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-[#93512E]" />
                      <span>Colour Palette</span>
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {project.artDirection.palette.map((swatch) => (
                        <div
                          key={swatch.name}
                          className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-[#181B19]/10 text-xs"
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-[#181B19]/20"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-[#11241C]">{swatch.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F7367] mb-1">
                      Lighting &amp; Mood
                    </p>
                    <p className="text-sm text-[#4E544F] leading-relaxed">
                      {project.artDirection.lightingAndMood}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#181B19]/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#93512E] mb-1">
                    Core Creative Skills &amp; Artistic Focus
                  </p>
                  <p className="text-sm sm:text-base text-[#181B19] leading-relaxed">
                    {project.creativeSkills}
                  </p>
                </div>
              </div>
            </section>

            {/* ============================================================== */}
            {/* E. AI VISUAL DEVELOPMENT & CREATIVE WORKFLOW                   */}
            {/* ============================================================== */}
            <section
              id="dossier-sec-e"
              aria-labelledby="dossier-workflow-heading"
              className="scroll-mt-6 space-y-5 pb-7 border-b border-[#181B19]/10"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#93512E]">E</span>
                  <h4
                    id="dossier-workflow-heading"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E] flex items-center gap-1.5"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>AI Visual Development &amp; Creative Workflow</span>
                  </h4>
                </div>
                <span className="text-[11px] font-medium text-[#5F7367]">6-Stage Production Timeline</span>
              </div>

              {/* Six-Stage Numbered Timeline */}
              <ol className="relative space-y-3 before:absolute before:left-[17px] before:top-4 before:bottom-4 before:w-px before:bg-[#181B19]/12">
                {project.workflowTimeline.map((stage) => (
                  <li key={stage.stageNumber} className="relative pl-11">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1 w-9 h-9 rounded-full bg-[#FAF8F4] border border-[#B46B43]/35 flex items-center justify-center font-mono text-xs font-semibold text-[#93512E] tabular-nums"
                    >
                      {stage.stageNumber}
                    </span>

                    <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="text-sm sm:text-base font-semibold text-[#11241C]">
                          {stage.stageNumber} — {stage.stageTitle}
                        </h5>
                        <StatusBadge status={stage.status} />
                      </div>
                      <p className="text-sm text-[#4E544F] leading-relaxed">{stage.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* ============================================================== */}
            {/* F. AI TOOLS, PRODUCTION & FINAL DELIVERABLES                   */}
            {/* ============================================================== */}
            <section
              id="dossier-sec-f"
              aria-labelledby="dossier-outputs-heading"
              className="scroll-mt-6 space-y-5 pb-7 border-b border-[#181B19]/10"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#93512E]">F</span>
                <h4
                  id="dossier-outputs-heading"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E] flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Tools, Production &amp; Final Deliverables</span>
                </h4>
              </div>

              {/* Project-Specific AI Tools & Technologies */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#11241C]">
                  AI Tools &amp; Technologies Used in This Project
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.toolsWithPurpose.map((tool) => (
                    <div
                      key={tool.name}
                      className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#11241C]">{tool.name}</span>
                        <span className="text-[11px] font-medium text-[#93512E]">{tool.roleCategory}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4E544F] leading-relaxed">{tool.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Final Creative Outputs & Status Breakdown */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#11241C]">
                    Final Creative Outputs &amp; Production Status
                  </p>
                  <span className="text-[11px] text-[#5F7367]">
                    Completed · In Progress · Planned
                  </span>
                </div>

                <div className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <div
                      key={item.title}
                      className="p-4 rounded-xl bg-white border border-[#181B19]/10 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.status === 'Completed' ? (
                            <CheckCircle2 className="w-4 h-4 text-[#5F7367] shrink-0" />
                          ) : (
                            <Clock className="w-4 h-4 text-[#B46B43] shrink-0" />
                          )}
                          <h5 className="text-sm sm:text-base font-semibold text-[#11241C]">
                            {item.title}
                          </h5>
                          <span className="text-xs text-[#5F7367]">· {item.format}</span>
                        </div>
                        <p className="text-sm text-[#4E544F] leading-relaxed sm:pl-6">
                          {item.description}
                        </p>
                      </div>
                      <div className="shrink-0 sm:pl-3">
                        <StatusBadge status={item.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project-Specific Output Image Gallery */}
              {project.visualShowcase.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#11241C]">
                    Available Project Visuals (Click to Focus in Viewer)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {project.visualShowcase.map((asset) => {
                      const isActive = asset.id === activeAsset.id;
                      return (
                        <button
                          key={`gallery-${asset.id}`}
                          type="button"
                          onClick={() => setSpotlightAssetId(asset.id)}
                          className={`text-left rounded-xl overflow-hidden border transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#93512E] bg-[#FAF8F4]'
                              : 'border-[#181B19]/10 bg-[#F7F7F5] hover:border-[#B46B43]/50'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                            {asset.imageUrl ? (
                              <EditorialImage
                                src={asset.imageUrl}
                                alt={asset.title}
                                fallbackTitle={asset.title}
                                plateVariant={asset.plateVariant}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <CustomArtworkPlate variant={asset.plateVariant} title={asset.title} />
                            )}
                          </div>
                          <div className="p-2.5 border-t border-[#181B19]/10">
                            <p className="text-xs font-semibold text-[#11241C] truncate">{asset.title}</p>
                            <p className="text-[11px] text-[#5F7367] truncate mt-0.5">{asset.status}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Portfolio Presentation & Planned Outputs */}
              <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#11241C] mb-1">
                    Portfolio Deliverables &amp; Presentation
                  </p>
                  <p className="text-sm sm:text-base text-[#4E544F] leading-relaxed">
                    {project.portfolioPresentation}
                  </p>
                </div>

                {project.plannedOutputs && project.plannedOutputs.length > 0 && (
                  <div className="pt-3 border-t border-[#181B19]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-1.5">
                      Planned Future Outputs (Roadmap)
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm sm:text-base text-[#181B19]">
                      {project.plannedOutputs.map((output) => (
                        <li key={output}>· {output}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* ============================================================== */}
            {/* G. DEMO & LIVE PROJECT                                         */}
            {/* ============================================================== */}
            <section
              id="dossier-sec-g"
              aria-labelledby="dossier-live-heading"
              className="scroll-mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#93512E]">G</span>
                  <h4
                    id="dossier-live-heading"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]"
                  >
                    Demo &amp; Live Project
                  </h4>
                </div>
                <p className="text-sm text-[#4E544F] mt-1">
                  Visit the official studio or artist showcase for{' '}
                  <span className="font-medium text-[#11241C]">{project.title}</span>.
                </p>
                <p className="text-xs text-[#5F7367] mt-0.5 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#93512E]" />
                  <span>{project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {project.videoSectionRef && onNavigateToSection && (
                  <button
                    type="button"
                    onClick={() => onNavigateToSection(project.videoSectionRef!)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F7F7F5] hover:bg-[#E3EAE3] border border-[#181B19]/15 text-[#11241C] text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Film className="w-4 h-4 text-[#93512E]" />
                    <span>Motion Slate</span>
                  </button>
                )}

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#11241C] hover:bg-[#93512E] text-[#FAF8F4] text-sm font-medium transition-colors shadow-sm shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
                >
                  <span>{project.liveLabel ?? 'Explore Project'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
