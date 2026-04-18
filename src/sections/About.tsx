import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Target, Lightbulb, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    icon: Target,
    title: 'Problem Solver',
    description:
      'I thrive on turning complex challenges into elegant, efficient solutions.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Thinker',
    description:
      'Bringing fresh perspectives and innovative approaches to every project.',
  },
  {
    icon: Rocket,
    title: 'Fast Learner',
    description:
      'Quickly adapting to new technologies and industry best practices.',
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleTrigger = ScrollTrigger.create({
        trigger: '.about-title',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.about-title',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(titleTrigger);

      const contentTrigger = ScrollTrigger.create({
        trigger: '.about-content',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.about-content',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(contentTrigger);

      const cardsTrigger = ScrollTrigger.create({
        trigger: '.about-cards',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.about-card',
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.15,
              ease: 'power3.out',
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(cardsTrigger);

      const statsTrigger = ScrollTrigger.create({
        trigger: '.about-stats',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.stat-item',
            { opacity: 0, scale: 0.8 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: 'back.out(1.7)',
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(statsTrigger);
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[var(--purple)] opacity-5 blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[var(--cyan)] opacity-5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="about-title text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <User size={16} className="text-[var(--cyan)]" />
            <span className="text-sm text-white/80">About Me</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Who </span>
            <span className="gradient-text">I Am</span>
          </h2>
        </div>

        <div className="about-content grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <p className="text-lg text-white/70 leading-relaxed">
              I'm <span className="text-white font-semibold">Aymane Benkadir</span>, a passionate
              Full Stack Developer based in Morocco, dedicated to building modern,
              scalable, and high-performance digital solutions. I combine strong
              frontend creativity with solid backend engineering to deliver seamless
              user experiences and impactful products.
            </p>

            <p className="text-lg text-white/70 leading-relaxed">
              My journey started during my studies at
              <span className="text-white font-semibold"> OFPPT NTIC</span>, where I built
              a strong foundation in software development, problem solving, and
              real-world project creation. Since then, I have continued evolving
              through hands-on experience, advanced technologies, and continuous
              self-learning.
            </p>

            <p className="text-lg text-white/70 leading-relaxed">
              I am currently pursuing a
              <span className="text-white font-semibold">
                {' '}Bachelor&apos;s Degree in Web &amp; Mobile Development at ISMAGI
              </span>
              , where I continue to strengthen my expertise in modern web
              architecture, mobile technologies, and professional software
              engineering practices.
            </p>

            <p className="text-lg text-white/70 leading-relaxed">
              Beyond coding, I enjoy exploring new technologies, refining my
              skills, contributing to innovative ideas, and constantly pushing
              myself to grow as a developer and future tech leader.
            </p>
          </div>

          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 rounded-full border border-[var(--cyan)]/20 animate-pulse-slow" />
              <div
                className="absolute inset-4 rounded-full border border-[var(--purple)]/20 animate-pulse-slow"
                style={{ animationDelay: '1s' }}
              />
              <div
                className="absolute inset-8 rounded-full border border-[var(--cyan)]/10 animate-pulse-slow"
                style={{ animationDelay: '2s' }}
              />

              <div className="absolute inset-16 rounded-full glass flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold gradient-text mb-2">3+</div>
                  <div className="text-white/60 text-sm">
                    Years of
                    <br />
                    Experience
                  </div>
                </div>
              </div>

              <div
                className="absolute inset-0 animate-spin"
                style={{ animationDuration: '20s' }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-[var(--cyan)] rounded-full shadow-[0_0_10px_var(--cyan)]" />
              </div>

              <div
                className="absolute inset-0 animate-spin"
                style={{ animationDuration: '15s', animationDirection: 'reverse' }}
              >
                <div className="absolute bottom-4 right-4 w-2 h-2 bg-[var(--purple)] rounded-full shadow-[0_0_10px_var(--purple)]" />
              </div>
            </div>
          </div>
        </div>

        <div className="about-cards grid md:grid-cols-3 gap-6 mb-20">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="about-card p-8 rounded-2xl glass hover:bg-white/10 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon size={28} className="text-[var(--cyan)]" />
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>

              <p className="text-white/60 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="about-stats grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '20+', label: 'Projects Completed' },
            { value: '15+', label: 'Happy Clients' },
            { value: '3+', label: 'Years Experience' },
            { value: '100%', label: 'Commitment' },
          ].map((stat, index) => (
            <div
              key={index}
              className="stat-item text-center p-6 rounded-2xl glass"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}