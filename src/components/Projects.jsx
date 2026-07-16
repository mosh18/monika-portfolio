import { motion } from 'framer-motion';
import { Car, Shield, Users, ExternalLink, ArrowRight, Eye, Video, AlertCircle } from 'lucide-react';

function GithubIcon({ size = 18, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Projects() {
  const projects = [
    {
      id: 'kaapaan',
      title: 'KAAPAAN',
      subtitle: 'Traffic Violation Indicator',
      category: 'AI Traffic Violation Detection',
      description: [
        'Built an AI-powered real-time traffic monitoring system using the MERN stack to analyze live road conditions.',
        'Integrated YOLOv8 and OpenCV to detect violations such as helmet absence, mobile usage, triple riding, stunt riding, smoking, and fire incidents.',
        'Designed a low-latency end-to-end pipeline using deep learning, WebSockets, and REST APIs to generate automated alerts with evidential image and video clips.'
      ],
      tags: ['YOLOv8', 'OpenCV', 'MERN Stack', 'REST APIs', 'WebSockets', 'Real-time Monitoring'],
      icon: <Car className="w-12 h-12 text-blue-400" />,
      gradient: 'from-blue-600/25 via-indigo-600/15 to-transparent',
      glow: 'shadow-blue-500/10',
      githubLink: 'https://github.com/monika-rm',
      demoLink: '#'
    },
    {
      id: 'sri',
      title: 'SRI (SIH-2025)',
      subtitle: 'Surveillance Video Analysis & Interpretation',
      category: 'AI Video Intelligence & Suspect Tracking',
      description: [
        'Developed an AI/ML-driven real-time video analysis system for suspect tracking, weapon detection, and suspicious behavior analysis.',
        'Reduced video processing time from 100% (1-hour footage) to ~33% (~20 minutes) using instance-level video summarization, pattern matching, and visual analytics.',
        'Built on a scalable agentic microservices architecture integrating 7+ AI/DL modules for low-latency intelligence.'
      ],
      tags: ['Weapon Detection', 'Suspect Tracking', 'Agentic AI', 'Microservices', 'Pattern Matching', 'Visual Analytics'],
      icon: <Shield className="w-12 h-12 text-purple-400" />,
      gradient: 'from-purple-600/25 via-fuchsia-600/15 to-transparent',
      glow: 'shadow-purple-500/10',
      githubLink: 'https://github.com/monika-rm',
      demoLink: '#'
    },
    {
      id: 'shree',
      title: 'SHREE (SIH25165)',
      subtitle: 'Temple Crowd Management Platform',
      category: 'AI Agent & Multi-camera Monitoring',
      description: [
        'Built an AI/ML-based video intelligence platform for real-time monitoring of multi-camera feeds, enabling suspect identification, weapon recognition, and abnormal behavior detection.',
        'Achieved a ~67% reduction in video review time through an optimized summarization and visual analytics workflow.',
        'Implemented via a distributed agent-based microservices design integrating 7+ AI/DL components for scalable, low-latency insights.'
      ],
      tags: ['Temple Crowd Management', 'AI Agent', 'Multi-camera Monitoring', 'Visual Analytics', 'Video Summarization', 'Microservices'],
      icon: <Users className="w-12 h-12 text-cyan-400" />,
      gradient: 'from-cyan-600/25 via-blue-600/15 to-transparent',
      glow: 'shadow-cyan-500/10',
      githubLink: 'https://github.com/monika-rm',
      demoLink: '#'
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2"
          >
            My Works
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Featured Projects
          </motion.h3>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col justify-between glass-card rounded-3xl border border-white/5 overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:border-white/10"
            >
              <div>
                {/* Visual Header */}
                <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center p-6 border-b border-white/5`}>
                  {/* Grid Lines Pattern */}
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] mix-blend-overlay"></div>
                  
                  {/* Glowing sphere behind icon */}
                  <div className={`absolute w-20 h-20 rounded-full bg-white/5 blur-xl group-hover:scale-125 transition-transform duration-500 ${project.glow}`}></div>
                  
                  <div className="relative p-4 bg-black/40 rounded-2xl border border-white/10 group-hover:scale-105 transition-transform duration-300">
                    {project.icon}
                  </div>

                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 text-[10px] font-bold text-gray-300 border border-white/5 uppercase tracking-wider">
                    {project.id.includes('sih') || project.title.includes('SIH') ? 'SIH Project' : 'Independent Project'}
                  </span>
                </div>

                {/* Details Container */}
                <div className="p-8">
                  {/* Category Badge */}
                  <span className="text-xs font-semibold text-blue-400 uppercase tracking-wide block mb-3">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h4>
                  
                  {/* Subtitle */}
                  <p className="text-sm text-gray-400 font-medium mb-6">
                    {project.subtitle}
                  </p>

                  {/* Bullet Points */}
                  <ul className="space-y-3 mb-8">
                    {project.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0"></span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Tech Tags & Links */}
              <div className="px-8 pb-8 pt-2 border-t border-white/5">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2.5 py-1 rounded bg-white/5 text-[10px] font-semibold text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/5 hover:border-white/10 bg-white/5 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <GithubIcon size={14} />
                    GitHub
                  </a>
                  <a
                    href={project.demoLink}
                    onClick={(e) => {
                      if(project.demoLink === '#') {
                        e.preventDefault();
                        alert(`Demo trigger: Loading visual simulations for ${project.title}.`);
                      }
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-blue-purple text-xs font-medium text-white shadow-lg shadow-blue-500/10 hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
