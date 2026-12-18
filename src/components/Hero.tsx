import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Download, 
  Terminal, 
  Play, 
  CheckCircle2, 
  Code2, 
  Cpu, 
  BrainCircuit, 
  FolderGit2, 
  GraduationCap
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeroProps {
  openResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ openResumeModal }) => {
  const { personal } = portfolioData;
  const [activeTab, setActiveTab] = useState<'java' | 'ts' | 'json'>('java');
  const [codeOutput, setCodeOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setCodeOutput(`[Build Success] Compiled PasalaRakeshKumar.java in 142ms.
✓ Education: Parul University (B.Tech CSE - AI & ML)
✓ Academic Standing: 3rd Year | CGPA: ${personal.cgpa}
✓ Key Project: Finder AI (Lost & Found Platform - NEXORA Team)
✓ Status: ${personal.statusBadge}
⚡ Ready to contribute to high-impact software engineering teams.`);
    }, 600);
  };

  const codeSnippets = {
    java: `package com.rakesh.portfolio;

/**
 * Professional Profile - Pasala Rakesh Kumar
 * B.Tech CSE (Artificial Intelligence & Machine Learning)
 */
public class DeveloperProfile {
    private final String name = "Pasala Rakesh Kumar";
    private final String university = "Parul University, Gujarat";
    private final double cgpa = 8.7;
    private final String[] interests = {
        "Software Engineering",
        "Backend & REST APIs",
        "Data Structures & Algorithms",
        "Applied AI / ML Systems"
    };

    public boolean isOpenForInternships() {
        return true; // Actively seeking Software & AI roles
    }
}`,
    ts: `// System Configuration: Rakesh Kumar
export const engineeringProfile = {
  name: "Pasala Rakesh Kumar",
  role: "Aspiring AI/ML & Software Engineer",
  institution: "Parul University",
  specialization: "CSE (AI & ML)",
  featuredProject: {
    name: "Finder AI",
    team: "NEXORA",
    status: "Deployed on Render Cloud",
    url: "https://finder-ai.onrender.com"
  },
  dsaPractice: {
    languages: ["Java", "Python"],
    solvedCount: "~50 verified fundamental problems"
  }
} as const;`,
    json: `{
  "developer": "Pasala Rakesh Kumar",
  "academicYear": "3rd Year B.Tech",
  "university": "Parul University",
  "location": "Vadodara, Gujarat, India",
  "strengths": [
    "Core Java & Python",
    "Clean Code & OOP Principles",
    "Problem Solving with DSA",
    "Curiosity & Continuous Learning"
  ],
  "immediateGoal": "High-impact engineering internship"
}`
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status chip */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping" />
              <span>{personal.statusBadge}</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.12]"
            >
              Hey, I'm{' '}
              <span className="text-gradient-accent">
                Rakesh Kumar
              </span>
              .
            </motion.h1>

            {/* Supporting Headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl sm:text-2xl font-semibold text-slate-200 mb-4"
            >
              {personal.supportingHeadline}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-6"
            >
              {personal.summary}
            </motion.p>

            {/* 3 Identity Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2.5 mb-8"
            >
              {personal.identityTags.map((tag, idx) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-700/60 text-slate-200 text-xs sm:text-sm font-medium shadow-sm hover:border-blue-500/40 transition-colors"
                >
                  {idx === 0 && <BrainCircuit className="w-3.5 h-3.5 text-blue-400" />}
                  {idx === 1 && <Code2 className="w-3.5 h-3.5 text-indigo-400" />}
                  {idx === 2 && <Cpu className="w-3.5 h-3.5 text-violet-400" />}
                  <span>{tag}</span>
                </span>
              ))}
            </motion.div>

            {/* Buttons: Projects, Resume, GitHub, LinkedIn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 active:scale-95 transition-all text-sm sm:text-base group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={openResumeModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-500 active:scale-95 transition-all text-sm sm:text-base"
              >
                <Download className="w-4 h-4 text-blue-400" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl text-slate-400 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 hover:border-blue-500/50 transition-all"
                  aria-label="GitHub Profile"
                  title="View GitHub (Replace URL in portfolioData.ts)"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>

                <a
                  href={portfolioData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl text-slate-400 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 hover:border-blue-500/50 transition-all"
                  aria-label="LinkedIn Profile"
                  title="View LinkedIn (Replace URL in portfolioData.ts)"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Quick Education & CGPA credential pill */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono"
            >
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-blue-400" />
                <span>Parul University</span>
              </div>
              <span className="text-slate-600">•</span>
              <div>
                <span>B.Tech CSE (AI & ML)</span>
              </div>
              <span className="text-slate-600">•</span>
              <div className="text-emerald-400 font-semibold">
                <span>CGPA: {personal.cgpa}</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Live-looking Interactive Developer Workspace */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative rounded-2xl border border-white/10 bg-[#0c0d14]/90 backdrop-blur-xl shadow-2xl shadow-black/80 overflow-hidden"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#11131c] border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">rakesh-workspace</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 text-xs font-mono transition-colors active:scale-95"
                  >
                    <Play className={`w-3 h-3 ${isRunning ? 'animate-spin' : ''}`} />
                    <span>{isRunning ? 'Running...' : 'Run'}</span>
                  </button>
                </div>
              </div>

              {/* IDE Tabs */}
              <div className="flex items-center bg-[#090a10] border-b border-white/5 px-2 overflow-x-auto text-xs font-mono">
                <button
                  onClick={() => setActiveTab('java')}
                  className={`px-3 py-2 flex items-center gap-1.5 border-b-2 transition-colors ${
                    activeTab === 'java'
                      ? 'border-blue-500 text-blue-400 bg-white/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>DeveloperProfile.java</span>
                </button>
                <button
                  onClick={() => setActiveTab('ts')}
                  className={`px-3 py-2 flex items-center gap-1.5 border-b-2 transition-colors ${
                    activeTab === 'ts'
                      ? 'border-blue-500 text-blue-400 bg-white/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>config.ts</span>
                </button>
                <button
                  onClick={() => setActiveTab('json')}
                  className={`px-3 py-2 flex items-center gap-1.5 border-b-2 transition-colors ${
                    activeTab === 'json'
                      ? 'border-blue-500 text-blue-400 bg-white/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>status.json</span>
                </button>
              </div>

              {/* Code Editor Body */}
              <div className="p-4 font-mono text-xs overflow-x-auto max-h-[340px]">
                <pre className="text-slate-300 leading-relaxed">
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>

              {/* Interactive Execution Output Console */}
              {codeOutput && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-3 bg-black/70 border-t border-emerald-500/20 font-mono text-xs text-emerald-400"
                >
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1.5 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Terminal Output</span>
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed text-[11px] text-emerald-300">
                    {codeOutput}
                  </pre>
                </motion.div>
              )}

              {/* Card Footer status info */}
              <div className="px-4 py-2 bg-[#090a10] border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Java 21 • Python 3 • Node 26</span>
                <span className="text-emerald-400">● Live Profile</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
