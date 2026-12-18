import React, { useEffect, useState } from 'react';

export const BackgroundEffects: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic ambient mouse spotlight */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 dark:opacity-25 blur-3xl transition-transform duration-700 ease-out will-change-transform"
        style={{
          transform: `translate(${mousePosition.x - 300}px, ${mousePosition.y - 300}px)`,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 70%)',
        }}
      />

      {/* Top ambient glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-blue-600/15 via-violet-600/10 to-transparent blur-3xl" />

      {/* Floating accent orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-blue-600/10 dark:bg-blue-600/10 blur-[100px] animate-pulse-slow" />
      <div className="absolute top-2/3 -right-32 w-96 h-96 rounded-full bg-violet-600/10 dark:bg-purple-600/10 blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80" />
      
      {/* Vignette edge mask */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/60 dark:from-[#050508] dark:to-[#050508]/80" />
    </div>
  );
};
