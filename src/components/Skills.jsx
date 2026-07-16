import { motion } from 'framer-motion';
import { Terminal, Database, Shield, Wrench, Layers } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: <Terminal className="text-blue-400" size={20} />,
      title: "Languages",
      skills: ["Python", "Java", "JavaScript", "C# (implicit in .NET)", "HTML5 / CSS3"]
    },
    {
      icon: <Layers className="text-purple-400" size={20} />,
      title: "Web Stacks & Frameworks",
      skills: ["MERN Stack", "React.js", "Node.js", "Express.js", ".NET", "WebSockets", "REST APIs"]
    },
    {
      icon: <Database className="text-amber-400" size={20} />,
      title: "Databases & Storage",
      skills: ["PostgreSQL", "MongoDB", "Cloudinary"]
    },
    {
      icon: <Shield className="text-red-400" size={20} />,
      title: "AI / Machine Learning",
      skills: ["YOLOv8", "PyTorch", "OpenCV", "Agentic AI", "Video Analytics", "Pattern Matching"]
    },
    {
      icon: <Wrench className="text-emerald-400" size={20} />,
      title: "Tools & Platforms",
      skills: ["Git & GitHub", "Vercel", "VS Code", "Google Colab", "Figma", "Canva"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/30">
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
            Technical Arsenal
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Skills & Expertise
          </motion.h3>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card hover:glass-card-hover p-8 rounded-2xl border border-white/5 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                {/* Title & Icon */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-white/5 flex items-center justify-center">
                    {category.icon}
                  </div>
                  <h4 className="text-lg font-bold text-white tracking-wide">
                    {category.title}
                  </h4>
                </div>
                
                {/* Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5 hover:border-white/10 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
