import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

// Components
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { ParticleBackground } from './components/ParticleBackground';
import { Footer } from './components/Footer';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const mainRef = useRef<HTMLElement>(null);

  // Handle loading complete
  const handleLoadingComplete = () => {
    setIsLoading(false);
    // Enable scrolling after loading
    document.body.style.overflow = 'auto';
  };

  // Track scroll progress and active section
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Determine active section
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isLoading]);

  // Initialize ScrollTrigger
  useEffect(() => {
    if (isLoading) return;

    // Refresh ScrollTrigger after content loads
    ScrollTrigger.refresh();

    // Setup smooth scroll behavior
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          section.classList.add('in-view');
        },
        onLeave: () => {
          section.classList.remove('in-view');
        },
        onEnterBack: () => {
          section.classList.add('in-view');
        },
        onLeaveBack: () => {
          section.classList.remove('in-view');
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isLoading]);

  // Disable scroll during loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    }
  }, [isLoading]);

  return (
    <>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Particle Background */}
      <ParticleBackground />

      {/* Navigation */}
      {!isLoading && <Navigation activeSection={activeSection} />}

      {/* Progress Bar */}
      {!isLoading && (
        <div
          className="progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      )}

      {/* Main Content */}
      <main
        ref={mainRef}
        className={`relative transition-opacity duration-500 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>

      {/* Navigation Dots (Right side) */}
      {!isLoading && (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
          {['hero', 'about', 'skills', 'projects', 'experience', 'contact'].map(
            (section) => (
              <a
                key={section}
                href={`#${section}`}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById(section);
                  if (element) {
                    gsap.to(window, {
                      duration: 1.2,
                      scrollTo: { y: element, offsetY: 0 },
                      ease: 'power3.inOut',
                    });
                  }
                }}
                className={`nav-dot ${activeSection === section ? 'active' : ''}`}
                aria-label={`Go to ${section}`}
              />
            )
          )}
        </div>
      )}
    </>
  );
}

export default App;
