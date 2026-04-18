import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Palette,
  Database,
  Server,
  GitBranch,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Frontend',
    icon: Palette,
    skills: [
      { name: 'JavaScript' },
      { name: 'React' },
      { name: 'Angular' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Spring Boot' },
      { name: 'PHP' },
      { name: 'Node.js' },
      { name: 'Python' },
      { name: 'REST APIs' },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    skills: [
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Redis' },
    ],
  },
  {
    title: 'Tools & DevOps',
    icon: GitBranch,
    skills: [
      { name: 'Git' },
      { name: 'Docker' },
      { name: 'AWS' },
      { name: 'CI/CD' },
    ],
  },
];

const techStack = [
  { name: 'React', icon: '⚛️', color: '#61DAFB' },
  { name: 'Angular', icon: '🅰️', color: '#DD0031' },
  { name: 'Spring', icon: '🍃', color: '#6DB33F' },
  { name: 'PHP', icon: '🐘', color: '#777BB4' },
  { name: 'MySQL', icon: '🐬', color: '#4479A1' },
  { name: 'JavaScript', icon: 'JS', color: '#F7DF1E' },
  { name: 'TypeScript', icon: 'TS', color: '#3178C6' },
  { name: 'Git', icon: 'Git', color: '#F05032' },
];

function SkillItem({ name }: { name: string }) {
  return (
    <div className="mb-3">
      <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white">
        {name}
      </div>
    </div>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleTrigger = ScrollTrigger.create({
        trigger: '.skills-title',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.skills-title',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(titleTrigger);

      const cardsTrigger = ScrollTrigger.create({
        trigger: '.skills-categories',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.skill-category',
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

      const stackTrigger = ScrollTrigger.create({
        trigger: '.tech-stack',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.tech-item',
            { opacity: 0, scale: 0.5 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: 'back.out(1.7)',
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(stackTrigger);
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden py-32"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 h-[500px] w-[500px] rounded-full bg-[var(--cyan)] opacity-5 blur-[200px]" />
        <div className="absolute bottom-1/3 right-1/4 h-[400px] w-[400px] rounded-full bg-[var(--purple)] opacity-5 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="skills-title mb-16 text-center">
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2">
            <Code2 size={16} className="text-[var(--cyan)]" />
            <span className="text-sm text-white/80">My Skills</span>
          </div>

          <h2 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
            <span className="text-white">Technical </span>
            <span className="gradient-text">Expertise</span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-white/60">
            A comprehensive toolkit built through years of hands-on experience
            and continuous learning in modern web development.
          </p>
        </div>

        <div className="skills-categories mb-20 grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="skill-category glass rounded-2xl p-8"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20">
                  <category.icon size={24} className="text-[var(--cyan)]" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              <div>
                {category.skills.map((skill, skillIndex) => (
                  <SkillItem
                    key={skillIndex}
                    name={skill.name}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="tech-stack">
          <h3 className="mb-10 text-center text-2xl font-semibold text-white">
            Technologies I Work With
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="tech-item group glass relative rounded-xl px-6 py-4 transition-all duration-300 hover:scale-110 hover:bg-white/10"
              >
                <div
                  className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-20"
                  style={{ backgroundColor: tech.color }}
                />

                <div className="relative flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold"
                    style={{ backgroundColor: `${tech.color}20`, color: tech.color }}
                  >
                    {tech.icon}
                  </span>
                  <span className="font-medium text-white/80">{tech.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}