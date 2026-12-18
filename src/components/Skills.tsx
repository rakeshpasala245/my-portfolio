import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Layers, 
  Server, 
  Cpu, 
  Wrench, 
  BrainCircuit, 
  Star, 
  Sparkles,
  Search
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { SkillItem } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const { skills } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Programming',
    'Computer Science',
    'Backend',
    'Frontend',
    'Tools',
    'AI & ML'
  ];

  const getLevelBadge = (level: SkillItem['level']) => {
    switch (level) {
      case 'Core Foundation':
        return {
          label: 'Core Foundation',
          bg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          dot: 'bg-blue-400'
        };
      case 'Active Practice':
        return {
          label: 'Active Practice',
          bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          dot: 'bg-indigo-400'
        };
      case 'Academic Specialization':
        return {
          label: 'Academic Specialization',
          bg: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
          dot: 'bg-violet-400'
        };
      case 'Developing & Exploring':
        return {
          label: 'Developing & Exploring',
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-400'
        };
      default:
        return {
          label: level,
          bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
          dot: 'bg-slate-400'
        };
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Programming':
        return <Code2 className="w-4 h-4 text-blue-400" />;
      case 'Computer Science':
        return <Cpu className="w-4 h-4 text-violet-400" />;
      case 'Backend':
        return <Server className="w-4 h-4 text-indigo-400" />;
      case 'Frontend':
        return <Layers className="w-4 h-4 text-cyan-400" />;
      case 'Tools':
        return <Wrench className="w-4 h-4 text-amber-400" />;
      case 'AI & ML':
        return <BrainCircuit className="w-4 h-4 text-purple-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-slate-400" />;
    }
  };

  const filteredSkills = skills.filter(skill => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.level.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <span>SKILLS & CAPABILITIES</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Technical Competencies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            Organized transparently by verified learning and experience levels — no arbitrary percentages, just genuine engineering foundations.
          </motion.p>
        </div>

        {/* Level Legend & Recruiter Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 p-4 rounded-2xl glass-panel border border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-slate-400">Experience Tiers:</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              Core Foundation
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              Active Practice
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-400 border border-violet-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              Academic Specialization
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Developing & Exploring
            </span>
          </div>

          <div className="text-slate-400 hidden md:block">
            {skills.length} Technical Competencies
          </div>
        </motion.div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-white/5 hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search technology..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Skills Bento Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => {
              const badge = getLevelBadge(skill.level);
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className={`relative p-5 rounded-2xl glass-card border border-white/5 hover:border-blue-500/30 group ${
                    skill.highlight ? 'bg-gradient-to-br from-blue-950/20 via-slate-900/70 to-slate-900/90' : ''
                  }`}
                >
                  {/* Top Bar: Icon & Category */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-slate-800/80 flex items-center justify-center border border-white/5">
                        {getCategoryIcon(skill.category)}
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {skill.category}
                      </span>
                    </div>

                    {skill.highlight && (
                      <span className="flex items-center gap-1 text-[10px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                        <Star className="w-3 h-3 fill-amber-400" />
                        <span>Core</span>
                      </span>
                    )}
                  </div>

                  {/* Skill Name */}
                  <h3 className="text-base font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {skill.name}
                  </h3>

                  {/* Experience Level Badge */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border ${badge.bg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                      {badge.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-slate-400 font-mono text-sm">
            No technical skills match "{searchQuery}". Try another search or filter.
          </div>
        )}

      </div>
    </section>
  );
};
