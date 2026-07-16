import { motion } from 'framer-motion';
import { Cpu, Globe, Zap, Award } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: <Globe className="text-blue-400" size={24} />,
      title: "Full Stack Development",
      description: "Proficient in building scalable end-to-end web architectures using the MERN stack, WebSockets, and RESTful APIs, with a strong focus on security and performance."
    },
    {
      icon: <Cpu className="text-purple-400" size={24} />,
      title: "AI/ML Integration",
      description: "Experienced in deploying real-time deep learning pipelines (YOLOv8, OpenCV) and scalable agentic microservices for computer vision, suspect tracking, and object recognition."
    },
    {
      icon: <Zap className="text-amber-400" size={24} />,
      title: "Performance Optimization",
      description: "Specialized in creating low-latency pipelines that process video feeds in real-time, reducing analytics and review review overhead by up to 67%."
    },
    {
      icon: <Award className="text-emerald-400" size={24} />,
      title: "Problem Solving",
      description: "Demonstrated capacity to design and execute robust prototypes quickly, as proven by multiple hackathon achievements and a patent filing in autonomous surveillance."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2"
          >
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Engineering Scalable, Smart Systems
          </motion.h3>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            <h4 className="text-xl font-semibold text-white">
              Who is Monika R?
            </h4>
            <p className="text-gray-400 leading-relaxed">
              I am a Computer Science Engineering student and full-stack developer dedicated to building production-ready systems and applying AI/ML algorithms to solve real-world problems. 
            </p>
            <p className="text-gray-400 leading-relaxed">
              My engineering approach focuses on writing clean, reusable code, building low-latency communication pipelines (WebSockets, REST), and integrating state-of-the-art computer vision models like YOLOv8. I'm a continuous learner who thrives on hands-on development and rapid prototyping.
            </p>
            <div className="pt-4 flex items-center gap-6">
              <div>
                <span className="block text-2xl font-bold text-white">BE</span>
                <span className="text-xs text-gray-500">Computer Science</span>
              </div>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <div>
                <span className="block text-2xl font-bold text-white">8.54</span>
                <span className="text-xs text-gray-500">Current CGPA</span>
              </div>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <div>
                <span className="block text-2xl font-bold text-white">SIH</span>
                <span className="text-xs text-gray-500">2025 Finalist</span>
              </div>
            </div>
          </motion.div>

          {/* Cards grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card hover:glass-card-hover p-6 rounded-2xl border border-white/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="mb-4 p-2 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  {card.icon}
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-2">
                    {card.title}
                  </h5>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
