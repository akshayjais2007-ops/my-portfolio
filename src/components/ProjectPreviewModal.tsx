import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, X } from 'lucide-react';
import { type ProjectItem } from '../data/projects';

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                  {project.number} &mdash; {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide mt-1">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="p-2 rounded-full border border-[#D7E2EA]/30 hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base font-light leading-relaxed text-[#D7E2EA]/80 mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
              >
                <FolderGit2 className="w-4 h-4" /> GitHub Repo
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-white transition-transform hover:scale-105"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                >
                  Open Live App <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <img
                src={project.col2Image}
                alt={`${project.name} hero render`}
                className="w-full h-64 sm:h-80 md:col-span-2 rounded-3xl object-cover bg-[#141414]"
              />
              <img
                src={project.col1Images[0]}
                alt={`${project.name} detail 1`}
                className="w-full h-56 rounded-3xl object-cover bg-[#141414]"
              />
              <img
                src={project.col1Images[1]}
                alt={`${project.name} detail 2`}
                className="w-full h-56 rounded-3xl object-cover bg-[#141414]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
