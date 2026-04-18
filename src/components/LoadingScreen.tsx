import { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to('.loading-screen', {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete,
        });
      },
    });

    // Animate progress
    tl.to(
      {},
      {
        duration: 2.5,
        ease: 'power2.inOut',
        onUpdate: function () {
          setProgress(Math.round(this.progress() * 100));
        },
      }
    );

    // Animate elements
    gsap.fromTo(
      '.loading-text',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.2 }
    );

    gsap.fromTo(
      '.loading-bar',
      { scaleX: 0 },
      { scaleX: 1, duration: 2.5, ease: 'power2.inOut', delay: 0.3 }
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div className="loading-screen fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505]">
      {/* Background gradient */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--cyan)] blur-[200px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[var(--purple)] blur-[150px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo/Name */}
        <div className="loading-text mb-12">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="text-white">AYMANE</span>
            <span className="gradient-text ml-2">BENKADIR</span>
          </h1>
        </div>

        {/* Loading dots */}
        <div className="flex gap-3 mb-8">
          <div className="loading-dot w-3 h-3 rounded-full bg-[var(--cyan)]" />
          <div className="loading-dot w-3 h-3 rounded-full bg-[var(--purple)]" />
          <div className="loading-dot w-3 h-3 rounded-full bg-[var(--cyan)]" />
        </div>

        {/* Progress bar */}
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
          <div
            className="loading-bar h-full bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {/* Progress text */}
        <div className="text-white/60 text-sm font-mono">
          INITIALIZING... <span className="text-[var(--cyan)]">{progress}%</span>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 border border-white/5 rounded-full animate-pulse-slow" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 border border-white/5 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}
