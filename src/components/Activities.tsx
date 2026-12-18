import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Flag, 
  Trophy
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Activities: React.FC = () => {
  const { activities } = portfolioData;

  return (
    <section id="activities" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-mono mb-3"
          >
            <span>BEYOND ACADEMICS</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Leadership & Hackathons
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            Developing discipline, high-pressure teamwork, and rapid solution pitching under national-level standards.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {activities.map((act, index) => {
            const isNcc = act.type === 'Leadership';
            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`p-6 sm:p-8 rounded-3xl glass-card border relative overflow-hidden flex flex-col justify-between ${
                  isNcc
                    ? 'border-violet-500/20 hover:border-violet-500/40 bg-gradient-to-br from-violet-950/20 via-slate-900/60 to-slate-900/90'
                    : 'border-blue-500/20 hover:border-blue-500/40 bg-gradient-to-br from-blue-950/20 via-slate-900/60 to-slate-900/90'
                }`}
              >
                <div>
                  {/* Badge & Organization */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium border ${
                      isNcc 
                        ? 'bg-violet-500/10 text-violet-400 border-violet-500/20' 
                        : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {act.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {act.organization}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      isNcc ? 'bg-violet-900/30 border-violet-500/30' : 'bg-blue-900/30 border-blue-500/30'
                    }`}>
                      {isNcc ? <Flag className="w-5 h-5 text-violet-400" /> : <Trophy className="w-5 h-5 text-blue-400" />}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {act.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-slate-400">
                        {act.subTitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {act.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 mb-6">
                    {act.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isNcc ? 'text-violet-400' : 'text-blue-400'
                        }`} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confirmed details verification tag */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Involvement</span>
                  </span>
                  <span>{act.type}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
