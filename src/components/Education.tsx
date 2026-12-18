import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Calendar, 
  MapPin
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Education: React.FC = () => {
  const { education } = portfolioData;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'In Progress':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <section id="education" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <span>ACADEMIC FOUNDATION</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Education & Coursework
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            Structured computer science engineering curriculum specializing in Artificial Intelligence & Machine Learning.
          </motion.p>
        </div>

        {/* Main Degree Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto p-6 sm:p-10 rounded-3xl glass-card border border-white/10 shadow-2xl mb-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/25">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>

              <div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono font-medium border border-blue-500/20 mb-2">
                  {education.currentYear}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {education.degree}
                </h3>
                <p className="text-base sm:text-lg font-semibold text-blue-400 mt-1">
                  {education.specialization}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300 mt-2 font-mono">
                  <span className="font-bold text-white">{education.institution}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                    {education.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {education.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* CGPA Badge */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-950/30 to-slate-900 border border-emerald-500/30 lg:text-right shrink-0">
              <div className="text-xs font-mono text-emerald-400 font-semibold mb-1 flex items-center gap-1 lg:justify-end">
                <Award className="w-4 h-4" />
                <span>Cumulative GPA</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-emerald-300 tracking-tight">
                {education.cgpa} <span className="text-sm font-normal text-slate-400">/ 10.0</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {education.cgpaNote}
              </div>
            </div>
          </div>

          {/* Academic Semesters Progression */}
          <div className="py-8 border-b border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
              Academic Progression Timeline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {education.semesters.map((sem, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-900/70 border border-white/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white">
                        {sem.semester}
                      </span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${getStatusColor(sem.status)}`}>
                        {sem.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {sem.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Relevant Core Coursework */}
          <div className="pt-8">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span>Core Computer Science & AI Coursework</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {education.keyCoursework.map((course) => (
                <span
                  key={course}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/5 text-xs font-mono text-slate-300 hover:text-white hover:border-blue-500/30 transition-colors"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
