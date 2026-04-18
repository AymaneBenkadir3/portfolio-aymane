import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, Github, Linkedin, Code2 } from 'lucide-react';

export function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = 'Full Stack Developer';
  const heroRef = useRef<HTMLElement>(null);

  // Typing effect
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate hero content
      gsap.fromTo(
        '.hero-name',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-title',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-description',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.9, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-buttons',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-socials',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.8, delay: 1.5, ease: 'power3.out' }
      );

      // Floating animation for decorative elements
      gsap.to('.hero-float-1', {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-float-2', {
        y: 20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: element, offsetY: 0 },
        ease: 'power3.inOut',
      });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[var(--cyan)] opacity-10 blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[var(--purple)] opacity-10 blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Decorative elements */}
      <div className="hero-float-1 absolute top-20 right-20 w-20 h-20 border border-[var(--cyan)]/20 rounded-full hidden lg:block" />
      <div className="hero-float-2 absolute bottom-32 left-20 w-32 h-32 border border-[var(--purple)]/20 rounded-full hidden lg:block" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-[var(--cyan)] rounded-full hidden lg:block" />
      <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-[var(--purple)] rounded-full hidden lg:block" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        {/* Badge */}
        <div className="hero-name inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
          <Code2 size={16} className="text-[var(--cyan)]" />
          <span className="text-sm text-white/80">Welcome to my portfolio</span>
        </div>

        {/* Name */}
        <h1 className="hero-name text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6">
          <span className="text-white">AYMANE</span>
          <br />
          <span className="gradient-text">BENKADIR</span>
        </h1>

        {/* Title with typing effect */}
        <div className="hero-title h-12 mb-6">
          <span className="text-xl sm:text-2xl md:text-3xl text-white/80 font-light typing-cursor">
            {displayText}
          </span>
          {!isTypingComplete && (
            <span className="inline-block w-0.5 h-8 bg-[var(--cyan)] ml-1 animate-pulse" />
          )}
        </div>

        {/* Description */}
        <p className="hero-description max-w-2xl mx-auto text-white/60 text-base md:text-lg mb-10 leading-relaxed">
          I craft exceptional digital experiences with modern technologies.
          Specializing in building scalable web applications that combine
          beautiful design with powerful functionality.
        </p>

        {/* CTA Buttons */}
        <div className="hero-buttons flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => scrollToSection('projects')}
            className="btn-primary w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2">
              View Projects
            </span>
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-outline w-full sm:w-auto"
          >
            Contact Me
          </button>
        </div>

        {/* Social Links */}
        <div className="hero-socials flex items-center justify-center gap-6">
          <a
            href="https://github.com/AymaneBenkadir3"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass transition-all duration-300 hover:bg-[var(--cyan)]/20 hover:scale-110"
          >
            <Github size={20} className="text-white/80" />
          </a>
          <a
            href="https://www.linkedin.com/in/aymane-benkadir-7a9567295/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass transition-all duration-300 hover:bg-[var(--cyan)]/20 hover:scale-110"
          >
            <Linkedin size={20} className="text-white/80" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} className="text-white/40 animate-bounce" />
      </div>
    </section>
  );
}
