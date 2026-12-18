import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Rocket, 
  Code2, 
  BrainCircuit, 
  Layers, 
  Server, 
  Cpu, 
  Briefcase
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Goals: React.FC = () => {
  const { learningPriorities } = portfolioData;

  const goalIcons: Record<number, React.ReactNode> = {
    1: <Code2 className="w-5 h-5 text-blue-400" />,
    2: <Cpu className="w-5 h-5 text-indigo-400" />,
    3: <Layers className="w-5 h-5 text-cyan-400" />,
    4: <Server className="w-5 h-5 text-emerald-400" />,
    5: <BrainCircuit className="w-5 h-5 text-violet-400" />,
    6: <Rocket className="w-5 h-5 text-amber-400" />,
    7: <Briefcase className="w-5 h-5 text-rose-400" />,
  };

  return (
    <section id="goals" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <span>LEARNING ROADMAP</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Currently Building. Constantly Improving.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            Forward-looking learning priorities and engineering commitments guiding my daily preparation.
          </motion.p>
        </div>

        {/* Learning Commitment Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 p-5 rounded-2xl bg-blue-950/20 border border-blue-500/30 max-w-4xl mx-auto flex items-center gap-4 text-xs sm:text-sm text-blue-200"
        >
          <Target className="w-6 h-6 text-blue-400 shrink-0" />
          <div>
            <span className="font-bold text-white">Active Roadmap Notice: </span>
            These items represent ongoing development trajectories and daily engineering objectives, not finalized endpoints. Each priority is systematically paired with practical project builds and DSA practice.
          </div>
        </motion.div>

        {/* Goals Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {learningPriorities.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`p-6 rounded-3xl glass-card border border-white/5 hover:border-blue-500/30 transition-all flex flex-col justify-between group ${
                goal.id === 7 ? 'md:col-span-2 lg:col-span-3 bg-gradient-to-r from-blue-950/30 via-slate-900 to-indigo-950/30 border-blue-500/30' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center">
                    {goalIcons[goal.id] || <Target className="w-5 h-5 text-blue-400" />}
                  </div>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/5">
                    Priority 0{goal.id}
                  </span>
                </div>

                <div className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-1 font-semibold">
                  {goal.focusArea}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {goal.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {goal.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-blue-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  In Active Progress
                </span>
                <span>Daily Practice</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
