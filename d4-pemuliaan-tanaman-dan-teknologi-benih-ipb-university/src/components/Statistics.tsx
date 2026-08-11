import { useState, useEffect } from 'react';
import { statistics } from '../data/programData';
import { Award, Zap, Building2, Sliders, Timer, GraduationCap } from 'lucide-react';

export default function Statistics() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0, 0, 0]);

  // Gentle animation effect on component mount
  useEffect(() => {
    const targets = [1, 60, 25, 10, 3, 100];
    const duration = 2000; // ms
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = duration / frameRate;
    
    let currentFrame = 0;

    const timer = setInterval(() => {
      currentFrame++;
      if (currentFrame >= totalFrames) {
        setCounts(targets);
        clearInterval(timer);
      } else {
        const progress = currentFrame / totalFrames;
        // Ease-out quad
        const easedProgress = progress * (2 - progress);
        const nextCounts = targets.map((t) => Math.floor(t * easedProgress));
        setCounts(nextCounts);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, []);

  const statsIcons = [
    <Award className="w-6 h-6 text-yellow-400" />,
    <Sliders className="w-6 h-6 text-emerald-400" />,
    <Building2 className="w-6 h-6 text-emerald-300" />,
    <Zap className="w-6 h-6 text-yellow-300" />,
    <Timer className="w-6 h-6 text-emerald-200" />,
    <GraduationCap className="w-6 h-6 text-white" />
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-[#0c5132] to-[#073b24] border-y border-emerald-900/40 transition-colors duration-300 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full filter blur-3xl -translate-x-12 -translate-y-12 select-none pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full filter blur-3xl translate-x-12 translate-y-12 select-none pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 md:gap-8">
          {statistics.map((stat, idx) => {
            // Determine dynamic counting output structure
            let displayVal = "";
            const currentCountVal = counts[idx];
            
            if (idx === 0) {
              displayVal = `No. ${currentCountVal}`;
            } else if (idx === 4) {
              displayVal = `< ${currentCountVal}`;
            } else {
              displayVal = currentCountVal.toString();
            }

            return (
              <div 
                key={stat.label}
                className="bg-white/10 dark:bg-emerald-950/20 p-6 rounded-2xl border border-white/10 dark:border-emerald-800/20 shadow-sm flex flex-col items-center justify-center text-center hover:bg-white/15 hover:border-white/25 hover:scale-104 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                id={`stat-card-${idx}`}
              >
                {/* Floating Micro Decorator */}
                <div className="absolute top-0 right-0 w-8 h-8 opacity-10 translate-x-2 -translate-y-2">
                  {statsIcons[idx]}
                </div>

                <div className="p-3 bg-white/10 rounded-xl mb-4 text-emerald-300 shadow-sm">
                  {statsIcons[idx]}
                </div>

                <span className="font-display font-black text-2xl sm:text-3xl text-white leading-none">
                  {displayVal}
                </span>

                <span className="font-display font-bold text-xs text-emerald-300 mt-1 uppercase tracking-wider block">
                  {stat.suffix}
                </span>

                <p className="font-sans text-[10px] text-emerald-100/80 mt-2 leading-tight">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
