import { useState } from 'react';
import { ExternalLink, Github, Folder, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Ego-print',
    description:
      'A modern premium website showcasing EGO Print’s services with a clean design and strong customer-focused experience.',
    image: '/project-ecommerce.jpg',
    tech: ['React', 'EmailJs'],
    liveUrl: 'https://ego-print.vercel.app/',
    githubUrl: 'https://github.com/AymaneBenkadir3/EgoPrint',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Management App',
    description:
      'Collaborative task management tool with real-time updates, drag-and-drop kanban boards, and team analytics.',
    image: '/project-taskmanager.jpg',
    tech: ['React', 'Sapabase'],
    liveUrl: 'https://project-lina-iota.vercel.app',
    githubUrl: 'https://github.com/AymaneBenkadir3/project-LINA',
    featured: true,
  },
  {
    id: 3,
    title: 'Vote App',
    description:
      'A modern voting app designed to simplify elections with a clean interface, secure participation, and real-time results.',
    image: '/project-portfolio.jpg',
    tech: ['React', 'Node.js', 'WebSocket'],
    liveUrl: '#',
    githubUrl: 'https://github.com/AymaneBenkadir3/vote-app-back',
    featured: false,
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description:
      'Real-time weather analytics platform with interactive maps, forecasts, and historical data visualization.',
    image: '/project-weather.jpg',
    tech: ['React', 'D3.js', 'OpenWeather API', 'Mapbox'],
    liveUrl: 'https://newsapp-three-lilac.vercel.app/',
    githubUrl: 'https://github.com/AymaneBenkadir3/newsapp',
    featured: false,
  },
];

function ProjectCard({
  project,
}: {
  project: (typeof projects)[0];
}) {
  const [isHovered, setIsHovered] = useState(false);

  const safeUrl = (url: string) => {
    if (url === '#') return '#';
    if (url.startsWith('http')) return url;
    return `https://${url}`;
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl ${
        project.featured ? 'md:col-span-2' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-video overflow-hidden rounded-2xl">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div
          className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-500 ${
            isHovered ? 'opacity-90' : 'opacity-70'
          }`}
        />

        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          {project.featured && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-400/30">
              <span className="text-xs font-medium text-cyan-300">
                Featured
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-3">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs rounded-full bg-white/10 backdrop-blur-md text-white/80 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 transition-colors duration-300 group-hover:text-cyan-300">
            {project.title}
          </h3>

          <p
            className={`text-white/70 text-sm md:text-base mb-4 transition-all duration-500 overflow-hidden ${
              isHovered ? 'opacity-100 max-h-24' : 'opacity-0 max-h-0'
            }`}
          >
            {project.description}
          </p>

          <div
            className={`flex gap-4 transition-all duration-500 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a
              href={safeUrl(project.liveUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (project.liveUrl === '#') e.preventDefault();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-300 text-black text-sm font-medium hover:bg-cyan-200 transition-colors duration-300"
            >
              <ExternalLink size={16} />
              Demo
            </a>

            <a
              href={safeUrl(project.githubUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (project.githubUrl === '#') e.preventDefault();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium hover:bg-white/20 transition-colors duration-300 border border-white/10"
            >
              <Github size={16} />
              Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-500 opacity-5 blur-[200px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-400 opacity-5 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 mb-6">
            <Folder size={16} className="text-cyan-300" />
            <span className="text-sm text-white/80">My Work</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Featured </span>
            <span className="text-cyan-300">Projects</span>
          </h2>

          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            A collection of projects that showcase my skills and passion for
            creating exceptional digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition">
            View All Projects
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}