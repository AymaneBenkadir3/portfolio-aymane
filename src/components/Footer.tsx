import {  ArrowUp } from 'lucide-react';
import { gsap } from 'gsap';

export function Footer() {
  const scrollToTop = () => {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: { y: 0 },
      ease: 'power3.inOut',
    });
  };

  return (
    <footer className="relative py-12 border-t border-white/10">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[var(--cyan)] opacity-5 blur-[200px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2">
              <span className="text-white">AYMANE</span>
              <span className="gradient-text">.</span>
            </div>
            <p className="text-white/50 text-sm flex items-center gap-1">
              Made by Aymane Benkadir
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-white/60 hover:text-[var(--cyan)] transition-colors duration-300 text-sm"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-[var(--cyan)]/20 transition-all duration-300"
          >
            <span className="text-white/60 text-sm group-hover:text-[var(--cyan)] transition-colors duration-300">
              Back to top
            </span>
            <ArrowUp
              size={16}
              className="text-white/60 group-hover:text-[var(--cyan)] transition-all duration-300 group-hover:-translate-y-1"
            />
          </button>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Aymane Benkadir. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
