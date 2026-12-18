import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  MapPin, 
  Award, 
  ShieldCheck, 
  Cpu, 
  Hammer, 
  Compass, 
  CheckCircle
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  const { about, personal, education } = portfolioData;

  const valueIcons: Record<string, React.ReactNode> = {
    Cpu: <Cpu className="w-5 h-5 text-blue-400" />,
    Hammer: <Hammer className="w-5 h-5 text-indigo-400" />,
    Compass: <Compass className="w-5 h-5 text-violet-400" />,
  };

  return (
    <section id="about" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <span>ABOUT ME</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            {about.sectionTitle}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            A closer look into my mindset, background, and dedication to building reliable digital solutions.
          </motion.p>
        </div>

        {/* Split Layout: Profile Showcase & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Visual Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-white/10 shadow-2xl">
              
              {/* Profile Card Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 p-[2px] shadow-lg shadow-blue-500/25">
                    <div className="w-full h-full rounded-2xl bg-[#090b12] flex items-center justify-center overflow-hidden">
                      {/* Avatar representation with stylized initials & icon */}
                      <div className="text-center">
                        <span className="text-2xl font-black tracking-tight text-white">PRK</span>
                        <div className="text-[10px] text-blue-400 font-mono">ENGINEER</div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 p-1 bg-slate-900 rounded-full border border-emerald-500/50">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {personal.fullName}
                  </h3>
                  <p className="text-sm text-blue-400 font-medium">
                    {education.specialization}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-1 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{personal.location}</span>
                  </div>
                </div>
              </div>

              {/* Key Credentials Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-xs text-slate-400 font-mono block mb-1">Academic Year</span>
                  <span className="text-base font-bold text-white flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-blue-400" />
                    <span>3rd Year B.Tech</span>
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-xs text-slate-400 font-mono block mb-1">CGPA Standing</span>
                  <span className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>{personal.cgpa} / 10.0</span>
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-xs text-slate-400 font-mono block mb-1">Institution</span>
                  <span className="text-xs font-semibold text-slate-200 truncate block">
                    Parul University
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-xs text-slate-400 font-mono block mb-1">Discipline & Leadership</span>
                  <span className="text-xs font-semibold text-slate-200 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-violet-400" />
                    <span>NCC Cadet</span>
                  </span>
                </div>
              </div>

              {/* Focus Pillars */}
              <div className="space-y-2 pt-2 border-t border-white/5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Actively building in Java, Python, and Modern Web</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Team NEXORA – Finder AI (SIH Hackathon)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Targeting Software & AI/ML Internship Roles</span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Natural Story & Core Engineering Principles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Biography paragraphs */}
            <div className="space-y-4 text-slate-300 text-base leading-relaxed mb-8">
              <p className="text-lg font-medium text-white border-l-2 border-blue-500 pl-4 py-0.5">
                {about.leadBio}
              </p>
              {about.paragraphs.map((p, idx) => (
                <p key={idx} className="text-slate-300">
                  {p}
                </p>
              ))}
            </div>

            {/* Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {about.coreValues.map((val) => (
                <div
                  key={val.title}
                  className="p-4 rounded-2xl bg-[#0d0f18]/80 border border-white/5 hover:border-blue-500/30 transition-all hover:-translate-y-1"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center mb-3 border border-white/10">
                    {valueIcons[val.icon] || <Cpu className="w-5 h-5 text-blue-400" />}
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-1.5">
                    {val.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
