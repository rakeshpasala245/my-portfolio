import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, 
  CheckCircle2, 
  ArrowUpRight, 
  Code2, 
  ShieldCheck, 
  Users, 
  X, 
  HelpCircle, 
  Terminal,
  ChevronRight,
  Lightbulb
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { ProjectDetail } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const { projects, dsaJourney, futureProjects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  const finderAi = projects.find(p => p.id === 'finder-ai') || projects[0];

  return (
    <section id="projects" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <span>ENGINEERING SHOWCASE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Featured Projects & Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            Real applications, competitive problem-solving milestones, and upcoming technical architectures.
          </motion.p>
        </div>

        {/* ========================================================
            PROJECT 01: FINDER AI (FEATURED FLAGSHIP CARD)
            ======================================================== */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-blue-400 tracking-wider uppercase font-semibold">
                Project 01 • Flagship Team Project
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              Live & Deployed on Render
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl glass-card border border-white/10 overflow-hidden shadow-2xl hover:border-blue-500/40 transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Left Column: Core Info & Highlights */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium">
                      {finderAi.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-mono font-medium flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      Team {finderAi.team}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono font-medium">
                      Smart India Hackathon
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                    {finderAi.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-blue-300/90 text-sm sm:text-base font-medium mb-4">
                    {finderAi.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {finderAi.description}
                  </p>

                  {/* Key Highlights Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                    {finderAi.keyFeatures.slice(0, 6).map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {finderAi.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/5 text-xs font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/10">
                  {finderAi.liveUrl && (
                    <a
                      href={finderAi.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95"
                    >
                      <span>Live Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedProject(finderAi)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all active:scale-95"
                  >
                    <span>View Architecture & Details</span>
                    <ArrowUpRight className="w-4 h-4 text-blue-400" />
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Mockup Visual */}
              <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-[#0a0d17] to-slate-950 p-6 sm:p-8 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 relative overflow-hidden">
                <div className="relative rounded-2xl bg-[#0e1222] border border-white/10 p-5 shadow-2xl">
                  
                  {/* Browser chrome */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 bg-slate-900/80 px-3 py-1 rounded-md border border-white/5 truncate max-w-[200px]">
                      finder-ai.onrender.com
                    </div>
                    <div className="w-4" />
                  </div>

                  {/* Simulated App Interface */}
                  <div className="space-y-3 font-sans">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/20 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-white">FINDER AI DASHBOARD</div>
                        <div className="text-[10px] text-blue-300">Lost & Found Digital Management</div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        Online
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center text-xs">
                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-white/5">
                        <div className="text-slate-400 text-[10px]">Reported Lost</div>
                        <div className="font-bold text-white text-sm">Realtime Submissions</div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-white/5">
                        <div className="text-slate-400 text-[10px]">Reported Found</div>
                        <div className="font-bold text-white text-sm">Verified Listings</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 text-xs text-slate-300">
                      <div className="text-[10px] font-mono text-slate-500 mb-1">Architecture Flow:</div>
                      <div className="font-mono text-[11px] text-blue-400">
                        Client [React] → REST Endpoints → Auth & Validation → Relational Storage
                      </div>
                    </div>

                    <div className="pt-2 text-center">
                      <span className="text-[11px] text-slate-400 font-mono">
                        Team: NEXORA • Smart India Hackathon
                      </span>
                    </div>
                  </div>

                </div>

                <div className="mt-4 text-center">
                  <button
                    onClick={() => setSelectedProject(finderAi)}
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Read my contribution & full technical breakdown</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

        {/* ========================================================
            PROJECT 02: DSA & CODING PRACTICE JOURNEY
            ======================================================== */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-mono text-indigo-400 tracking-wider uppercase font-semibold">
              Project 02 • Core Computer Science Journey
            </span>
            <span className="text-xs font-mono text-slate-400">
              DSA Practice & Problem Solving
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-10 rounded-3xl glass-card border border-white/10 relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Quantitative Foundation */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-4">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>ALGORITHMIC FOUNDATIONS</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  Coding & Problem Solving
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Consistent technical preparation focused on algorithmic decomposition, clean object-oriented design in Java, and Python fundamentals.
                </p>

                {/* Milestone Stat Box */}
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/5 mb-6">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
                      ~{dsaJourney.totalProblemsCount}+
                    </span>
                    <span className="text-sm font-semibold text-slate-300">
                      Problems Solved
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {dsaJourney.countNote}
                  </p>
                </div>

                {/* Core Languages */}
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span>Languages:</span>
                  {dsaJourney.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20 font-bold"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Topics & Platforms Bento */}
              <div className="lg:col-span-7">
                <div className="space-y-4">
                  {/* Topic breakdown */}
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                      Core DSA Topics Covered
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {dsaJourney.coreTopics.map((topic) => (
                        <div
                          key={topic}
                          className="p-3 rounded-xl bg-[#090b14] border border-white/5 flex items-center gap-2.5 text-xs text-slate-200"
                        >
                          <div className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Platforms */}
                  <div className="pt-2">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                      Practice Platforms
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {dsaJourney.platforms.map((plat) => (
                        <span
                          key={plat}
                          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-medium text-slate-300 flex items-center gap-1.5"
                        >
                          <Terminal className="w-3.5 h-3.5 text-blue-400" />
                          <span>{plat} Practice</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Philosophy note */}
                  <div className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-500/20 text-xs text-blue-200 leading-relaxed font-sans">
                    <span className="font-semibold text-blue-300">Learning Principle: </span>
                    {dsaJourney.philosophy}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

        {/* ========================================================
            PROJECT 03: FUTURE DEVELOPMENT PROJECTS
            "More ideas. More experiments. More things to build."
            ======================================================== */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-mono text-violet-400 tracking-wider uppercase font-semibold">
              Project 03 • The Pipeline
            </span>
            <span className="text-xs font-mono text-slate-400">
              Reusable project data structure
            </span>
          </div>

          <div className="mb-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              "More ideas. More experiments. More things to build."
            </h3>
            <p className="text-slate-400 text-sm max-w-2xl">
              Upcoming architectures currently in ideation and planning. Ready to be expanded with new projects in{' '}
              <code className="text-blue-400 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded">portfolioData.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {futureProjects.map((fp) => (
              <motion.div
                key={fp.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl glass-card border border-white/5 hover:border-violet-500/30 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-400 border border-violet-500/20">
                      {fp.status}
                    </span>
                    <Lightbulb className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
                  </div>

                  <h4 className="text-base font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
                    {fp.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {fp.concept}
                  </p>
                </div>

                <div>
                  <div className="pt-3 border-t border-white/5">
                    <div className="text-[10px] font-mono text-slate-500 mb-1.5 uppercase">
                      Intended Tech:
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {fp.intendedTech.map((t) => (
                        <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/5">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="text-[11px] text-slate-400 italic">
                      🎯 {fp.plannedFocus}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* ========================================================
          PROJECT DEEP DIVE MODAL
          ======================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-white/10 p-6 sm:p-8 shadow-2xl z-10 text-slate-200"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono">
                    {selectedProject.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 text-xs font-mono">
                    Team {selectedProject.team}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-blue-300 mt-1">
                  {selectedProject.tagline}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-white/5">
                  <h4 className="text-xs font-mono uppercase text-red-400 mb-1.5 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" />
                    <span>The Problem Statement</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-white/5">
                  <h4 className="text-xs font-mono uppercase text-emerald-400 mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>The Proposed Solution</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {selectedProject.proposedSolution}
                  </p>
                </div>
              </div>

              {/* Features List */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">
                  Implemented Features & Flow
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedProject.keyFeatures.map((f, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-900/50 border border-white/5 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Overview */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-white/5 mb-6 text-xs">
                <h4 className="font-mono uppercase text-indigo-400 mb-1">Architecture Overview</h4>
                <p className="text-slate-300 leading-relaxed">
                  {selectedProject.architectureOverview}
                </p>
              </div>

              {/* Editable Contribution Section */}
              <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-500/30 mb-6 text-xs sm:text-sm">
                <h4 className="font-semibold text-blue-300 mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>My Individual Contribution</span>
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {selectedProject.myContribution}
                </p>
                <div className="mt-2 text-[11px] text-slate-500 font-mono">
                  (Note: Rakesh can adjust this exact description in <code className="text-blue-400">portfolioData.ts</code> at any time.)
                </div>
              </div>

              {/* Modal Footer / CTAs */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
                    >
                      <span>Visit Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
