import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Printer, 
  FileText, 
  Copy, 
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { personal, education, projects, experience, activities, dsaJourney } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });
    window.print();
  };

  const handleCopyText = () => {
    const textResume = `
PASALA RAKESH KUMAR
Vadodara, Gujarat, India | Parul University
B.Tech in Computer Science and Engineering (AI & ML) - CGPA: ${personal.cgpa}/10.0 (3rd Year)

PROFESSIONAL SUMMARY
${personal.summary}

EDUCATION
${education.degree} in ${education.specialization}
${education.institution}, ${education.location}
Standing: ${education.currentYear} | CGPA: ${education.cgpa}
Relevant Coursework: ${education.keyCoursework.join(', ')}

FEATURED PROJECTS
1. ${projects[0].title} - ${projects[0].category} (Team ${projects[0].team})
   Live URL: ${projects[0].liveUrl}
   ${projects[0].description}
   Contribution: ${projects[0].myContribution}
   Tech Stack: ${projects[0].techStack.join(', ')}

2. Data Structures & Problem Solving Journey
   - ~${dsaJourney.totalProblemsCount}+ verified problems solved in Java & Python.
   - Core topics: ${dsaJourney.coreTopics.join(', ')}.
   - Platforms: ${dsaJourney.platforms.join(', ')}.

EXPERIENCE & INTERNSHIPS
- ${experience[0].role} | ${experience[0].organization} (${experience[0].department})
  ${experience[0].description}
  Key exposure: ${experience[0].highlights.join('; ')}

LEADERSHIP & EXTRACURRICULARS
- National Cadet Corps (NCC) Cadet: ${activities[0].description}
- Smart India Hackathon (SIH): Presented Finder AI under Team NEXORA.

CORE TECHNICAL SKILLS
- Programming: Java, Python
- Web & Frontend: HTML, CSS, JavaScript (React)
- Backend & Systems: REST API concepts, Backend fundamentals, Authentication
- Computer Science: DSA, OOP, DBMS, OS, Software Engineering
- Tools: Git, GitHub, VS Code
    `.trim();

    navigator.clipboard.writeText(textResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:static print:overflow-visible">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md print:hidden"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#090b14] border border-white/10 shadow-2xl z-10 text-slate-200 print:max-h-none print:border-none print:bg-white print:text-black print:p-4"
        >
          {/* Header Controls (Hidden during print) */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#0e111d]/90 backdrop-blur-md border-b border-white/10 print:hidden">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              <span className="font-bold text-white text-sm sm:text-base">
                Curriculum Vitae Preview • {personal.fullName}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyText}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
                title="Copy formatted resume text"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-md shadow-blue-600/30 transition-all active:scale-95"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document Canvas */}
          <div className="p-6 sm:p-10 font-sans print:p-0">
            
            {/* Document Header */}
            <div className="text-center pb-6 border-b border-slate-700/60 print:border-black mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white print:text-black tracking-tight uppercase">
                {personal.fullName}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-blue-400 print:text-black mt-1">
                Aspiring AI/ML & Software Engineer • Java & Full-Stack Development Learner
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400 print:text-black mt-2 font-mono">
                <span>{personal.location}</span>
                <span>•</span>
                <span>{education.institution}</span>
                <span>•</span>
                <span className="text-emerald-400 font-bold print:text-black">CGPA: {personal.cgpa} / 10.0</span>
              </div>
            </div>

            {/* Career Objective */}
            <div className="mb-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-blue-400 print:text-black font-bold pb-1 border-b border-white/10 print:border-black mb-2">
                Career Objective
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
                Aspiring software engineer and AI/ML professional pursuing 3rd Year B.Tech at Parul University. Focused on solidifying core computer science fundamentals, Java programming, backend REST architectures, and algorithmic problem-solving to secure a high-impact engineering internship.
              </p>
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-blue-400 print:text-black font-bold pb-1 border-b border-white/10 print:border-black mb-2">
                Education
              </h2>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-white print:text-black">
                    {education.degree} – {education.specialization}
                  </h3>
                  <div className="text-xs text-slate-300 print:text-black">
                    {education.institution}, {education.location}
                  </div>
                  <div className="text-[11px] text-slate-400 print:text-black mt-1">
                    Relevant Coursework: {education.keyCoursework.slice(0, 6).join(', ')}
                  </div>
                </div>
                <div className="text-right text-xs font-mono text-slate-400 print:text-black">
                  <div>{education.duration}</div>
                  <div className="font-bold text-emerald-400 print:text-black">CGPA: {education.cgpa}</div>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="mb-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-blue-400 print:text-black font-bold pb-1 border-b border-white/10 print:border-black mb-2">
                Featured Technical Projects
              </h2>

              {/* Finder AI */}
              <div className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-bold text-white print:text-black">
                    {projects[0].title} – {projects[0].category}
                  </h3>
                  <span className="text-[11px] font-mono text-blue-400 print:text-black">
                    Team {projects[0].team} • Smart India Hackathon
                  </span>
                </div>
                <div className="text-xs text-slate-400 print:text-black mb-1">
                  Live URL: {projects[0].liveUrl}
                </div>
                <p className="text-xs text-slate-300 print:text-black leading-relaxed mb-1.5">
                  {projects[0].description}
                </p>
                <div className="text-xs text-slate-300 print:text-black">
                  <span className="font-semibold text-white print:text-black">Contribution: </span>
                  {projects[0].myContribution}
                </div>
                <div className="text-[11px] font-mono text-slate-400 print:text-black mt-1">
                  Tech: {projects[0].techStack.join(', ')}
                </div>
              </div>

              {/* DSA */}
              <div>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-bold text-white print:text-black">
                    Data Structures & Problem Solving Journey
                  </h3>
                  <span className="text-[11px] font-mono text-indigo-400 print:text-black">
                    ~{dsaJourney.totalProblemsCount}+ Practice Problems
                  </span>
                </div>
                <p className="text-xs text-slate-300 print:text-black leading-relaxed">
                  Regular practice across LeetCode, HackerRank and GeeksforGeeks in Java and Python focusing on Array manipulation, Hashing, Two Pointers, Linked Lists, Searching & Sorting.
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="mb-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-blue-400 print:text-black font-bold pb-1 border-b border-white/10 print:border-black mb-2">
                Institutional Experience
              </h2>
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold text-white print:text-black">
                  {experience[0].role}
                </h3>
                <span className="text-xs font-mono text-slate-400 print:text-black">
                  {experience[0].duration}
                </span>
              </div>
              <div className="text-xs text-slate-400 print:text-black mb-1">
                {experience[0].organization} – {experience[0].department}
              </div>
              <ul className="list-disc list-inside text-xs text-slate-300 print:text-black space-y-1">
                {experience[0].highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            {/* Extracurriculars & Leadership */}
            <div className="mb-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-blue-400 print:text-black font-bold pb-1 border-b border-white/10 print:border-black mb-2">
                Leadership & Extracurricular Activities
              </h2>
              <ul className="list-disc list-inside text-xs text-slate-300 print:text-black space-y-1.5">
                <li>
                  <span className="font-semibold text-white print:text-black">National Cadet Corps (NCC): </span>
                  Active cadet at Parul University participating in regular drills, squad discipline, and community leadership exercises.
                </li>
                <li>
                  <span className="font-semibold text-white print:text-black">Smart India Hackathon (SIH): </span>
                  Presented the Finder AI lost-and-found solution under Team NEXORA, demonstrating working prototype and technical feasibility.
                </li>
              </ul>
            </div>

            {/* Technical Skills Summary */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-blue-400 print:text-black font-bold pb-1 border-b border-white/10 print:border-black mb-2">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-black">
                <div><span className="font-semibold text-white print:text-black">Languages:</span> Java, Python, JavaScript</div>
                <div><span className="font-semibold text-white print:text-black">Frontend:</span> HTML5, CSS3, Modern React</div>
                <div><span className="font-semibold text-white print:text-black">Backend:</span> REST API concepts, Backend fundamentals, Auth</div>
                <div><span className="font-semibold text-white print:text-black">Core CS:</span> DSA, OOP, DBMS, OS, Software Engineering</div>
                <div><span className="font-semibold text-white print:text-black">AI/ML:</span> Academic Specialization, Practical ML in progress</div>
                <div><span className="font-semibold text-white print:text-black">Tools:</span> Git, GitHub, VS Code</div>
              </div>
            </div>

          </div>

          {/* Footer note in modal */}
          <div className="px-6 py-4 bg-[#0e111d] border-t border-white/10 text-center text-xs text-slate-400 font-mono print:hidden">
            Tip: You can print to PDF directly from this dialog or copy the clean text summary.
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
