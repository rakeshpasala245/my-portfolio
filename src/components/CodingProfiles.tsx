import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  ExternalLink, 
  Copy, 
  Check, 
  Link2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, HackerRankIcon } from './Icons';

export const CodingProfiles: React.FC = () => {
  const { codingProfiles } = portfolioData;
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null);

  const getProfileIcon = (iconName: string) => {
    switch (iconName) {
      case 'Github':
        return <GithubIcon className="w-5 h-5 text-white" />;
      case 'Code2':
      case 'LeetCode':
        return <LeetCodeIcon className="w-5 h-5 text-amber-400" />;
      case 'Terminal':
      case 'HackerRank':
        return <HackerRankIcon className="w-5 h-5 text-emerald-400" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-emerald-400" />;
      case 'Linkedin':
        return <LinkedinIcon className="w-5 h-5 text-blue-400" />;
      default:
        return <Link2 className="w-5 h-5 text-blue-400" />;
    }
  };

  const copyUrl = (platform: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedPlatform(platform);
    setTimeout(() => setCopiedPlatform(null), 2000);
  };

  return (
    <section id="profiles" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <span>PLATFORMS & ECOSYSTEM</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Coding & Professional Profiles
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            Direct access to my code repositories, DSA practice hubs, and professional engineering network.
          </motion.p>
        </div>

        {/* Profiles Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {codingProfiles.map((profile, index) => (
            <motion.div
              key={profile.platform}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-3xl glass-card border border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between group shadow-xl"
            >
              <div>
                {/* Header: Platform & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getProfileIcon(profile.icon)}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[11px] font-mono">
                    {profile.statusBadge}
                  </span>
                </div>

                {/* Platform Name */}
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                  {profile.platform}
                </h3>

                {/* Handle Placeholder */}
                <p className="text-xs font-mono text-slate-400 mb-3">
                  {profile.handlePlaceholder}
                </p>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  {profile.description}
                </p>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-semibold transition-all active:scale-95"
                >
                  <span>Open Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => copyUrl(profile.platform, profile.url)}
                  className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 transition-colors"
                  title="Copy link"
                  aria-label={`Copy ${profile.platform} link`}
                >
                  {copiedPlatform === profile.platform ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note on customization */}
        <div className="text-center mt-10">
          <p className="text-xs text-slate-400 font-mono">
            💡 Update your profile URLs in <code className="text-blue-400">src/data/portfolioData.ts</code> under <code className="text-blue-400">codingProfiles</code>.
          </p>
        </div>

      </div>
    </section>
  );
};
