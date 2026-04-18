import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Calendar, MapPin, Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    type: 'work',
    title: 'Full Stack Developer Intern',
    company: 'CMR (Caisse Marocaine des Retraites)',
    location: 'Rabat Hay Riad, Morocco',
    period: '2023',
    description:
      'Developed and maintained web applications using Spring Boot and Angular. Collaborated with the IT team to implement new features and optimize existing systems. Gained hands-on experience with enterprise-level software development.',
    skills: ['Spring Boot', 'Angular', 'MySQL', 'REST APIs'],
  },
];

const education = [
  {
  type: 'education',
  title: 'Bachelor in Web & Mobile Development',
  institution: 'ISMAGI',
  location: 'Morocco',
  period: '2025 - 2026',
  description:
    'Currently pursuing a bachelor degree focused on advanced web and mobile development, software architecture, modern frameworks, and real-world project implementation.',
  skills: ['Web Development', 'Mobile Development', 'Software Architecture'],
},
  {
    type: 'education',
    title: 'Digital Development',
    institution: 'OFPPT NTIC',
    location: 'Morocco',
    period: '2023 - 2025',
    description:
      'Comprehensive training in full-stack web development, covering frontend technologies (HTML, CSS, JavaScript, React, Angular) and backend technologies (PHP, Java, Spring Boot, MySQL).',
    skills: ['Web Development', 'Database Design', 'Software Engineering'],
  },
  {
    type: 'education',
    title: 'Baccalaureate in Science',
    institution: 'High School',
    location: 'Morocco',
    period: '2020 - 2021',
    description:
      'Completed secondary education with a focus on science and mathematics, laying the foundation for a career in technology.',
    skills: ['Mathematics', 'Physics', 'Problem Solving'],
  },
];

function TimelineItem({
  item,
  isLast,
}: {
  item: (typeof experiences)[0] | (typeof education)[0];
  isLast: boolean;
}) {
  const isWork = 'company' in item;

  return (
    <div className="timeline-item relative pl-8 md:pl-12 pb-12 last:pb-0">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-0 top-8 bottom-0 w-px bg-gradient-to-b from-[var(--cyan)] to-[var(--purple)]" />
      )}

      {/* Timeline dot */}
      <div className="absolute left-0 top-2 w-4 h-4 -translate-x-1/2 rounded-full bg-[var(--cyan)] border-4 border-[#050505] shadow-[0_0_10px_var(--cyan)]" />

      {/* Content card */}
      <div className="timeline-card glass rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all duration-500 group">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 flex items-center justify-center">
                {isWork ? (
                  <Briefcase size={16} className="text-[var(--cyan)]" />
                ) : (
                  <GraduationCap size={16} className="text-[var(--purple)]" />
                )}
              </div>
              <span className="text-sm text-white/60 uppercase tracking-wider">
                {isWork ? 'Experience' : 'Education'}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[var(--cyan)] transition-colors duration-300">
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full glass">
            <Calendar size={14} className="text-[var(--cyan)]" />
            <span className="text-sm text-white/70">{item.period}</span>
          </div>
        </div>

        {/* Organization */}
        <div className="flex flex-wrap items-center gap-4 mb-4 text-white/60">
          <div className="flex items-center gap-2">
            {isWork ? <Building2 size={16} /> : <GraduationCap size={16} />}
            <span>{isWork ? item.company : item.institution}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{item.location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-white/70 leading-relaxed mb-4">{item.description}</p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {item.skills.map((skill, skillIndex) => (
            <span
              key={skillIndex}
              className="px-3 py-1 text-sm rounded-full glass text-white/80 hover:bg-[var(--cyan)]/20 hover:text-[var(--cyan)] transition-colors duration-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      const titleTrigger = ScrollTrigger.create({
        trigger: '.experience-title',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.experience-title',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(titleTrigger);

      // Animate timeline items
      const itemsTrigger = ScrollTrigger.create({
        trigger: '.timeline-container',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.timeline-item',
            { opacity: 0, x: -30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              stagger: 0.2,
              ease: 'power3.out',
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(itemsTrigger);
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const allItems = [...experiences, ...education];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[var(--cyan)] opacity-5 blur-[200px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[var(--purple)] opacity-5 blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="experience-title text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Briefcase size={16} className="text-[var(--cyan)]" />
            <span className="text-sm text-white/80">My Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Experience & </span>
            <span className="gradient-text">Education</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            My professional journey and educational background that have shaped
            my career as a developer.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline-container">
          {allItems.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
              isLast={index === allItems.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
