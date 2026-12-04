import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { PROJECTS, type ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-20 md:top-24">
      <motion.article
        style={{
          scale,
          top: `${index * 24}px`,
        }}
        className="relative w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 origin-top"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3 sm:mb-4">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA] tabular-nums"
              style={{ fontSize: 'clamp(2.75rem, 8.5vw, 120px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium uppercase text-[#D7E2EA] tracking-wide">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} on GitHub`}
              className="p-3 sm:p-3.5 rounded-full border-2 border-[#D7E2EA]/40 text-[#D7E2EA] hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors duration-200"
            >
              <FolderGit2 className="w-5 h-5" />
            </a>
            <LiveProjectButton onClick={() => onSelectProject(project)} />
          </div>
        </div>

        {/* Repository Description */}
        <p className="text-[#D7E2EA]/75 font-light leading-relaxed max-w-3xl text-xs sm:text-sm md:text-base mb-4 sm:mb-6">
          {project.description}
        </p>

        {/* Bottom Row: Two-Column Image Grid (40% / 60%) */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 md:gap-5 items-stretch">
          {/* Left Column (40%) */}
          <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-5">
            <img
              src={project.col1Images[0]}
              alt={`${project.name} preview 1`}
              loading="lazy"
              className="w-full rounded-[32px] sm:rounded-[40px] md:rounded-[50px] object-cover bg-[#141414]"
              style={{ height: 'clamp(110px, 13vw, 190px)' }}
            />
            <img
              src={project.col1Images[1]}
              alt={`${project.name} preview 2`}
              loading="lazy"
              className="w-full rounded-[32px] sm:rounded-[40px] md:rounded-[50px] object-cover bg-[#141414]"
              style={{ height: 'clamp(130px, 18vw, 270px)' }}
            />
          </div>

          {/* Right Column (60%) */}
          <div className="w-full md:w-[60%]">
            <img
              src={project.col2Image}
              alt={`${project.name} main render`}
              loading="lazy"
              className="w-full h-[200px] md:h-full rounded-[32px] sm:rounded-[40px] md:rounded-[50px] object-cover bg-[#141414]"
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} className="max-w-6xl mx-auto relative pb-12">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
