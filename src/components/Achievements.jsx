import { motion } from 'framer-motion';
import { Trophy, FileCode, Sparkles, Award } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      badge: "Intellectual Property",
      title: 'Patent Filed: Autonomous AI Surveillance',
      details: 'Patent Filed: "Edge-Based Unified AI Agent for Autonomous Surveillance Behavior Analysis and Risk-Driven Response". Developed a system focused on real-time edge-level AI surveillance and automated risk-aware responses.',
      icon: <FileCode className="text-purple-400" size={24} />,
      gradient: 'from-purple-500/10 to-indigo-500/5',
      borderColor: 'group-hover:border-purple-500/30'
    },
    {
      badge: "National Hackathon",
      title: 'Grand Finalist - Smart India Hackathon 2025',
      details: 'Recognized as a Grand Finalist for Smart India Hackathon 2025. Represented innovative software solutions at Oriental University, Indore, Madhya Pradesh.',
      icon: <Trophy className="text-amber-400" size={24} />,
      gradient: 'from-amber-500/10 to-yellow-500/5',
      borderColor: 'group-hover:border-amber-500/30'
    },
    {
      badge: "Rapid Prototyping",
      title: 'Consolation Prize - 12-Hour Hackathon',
      details: 'Won the Consolation Prize in an intensive 12-hour Hackathon at Nandha Engineering College. Designed and demoed an IoT-based Pollution Management System.',
      icon: <Sparkles className="text-blue-400" size={24} />,
      gradient: 'from-blue-500/10 to-cyan-500/5',
      borderColor: 'group-hover:border-blue-500/30'
    }
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-black/30">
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
            Milestones
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Key Achievements
          </motion.h3>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative glass-card p-8 rounded-3xl border border-white/5 flex flex-col justify-between transition-all duration-300 overflow-hidden"
            >
              {/* Corner Glow Overlay */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${item.gradient} opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300`}></div>
              
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                    {item.badge}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h4>

                {/* Details */}
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.details}
                </p>
              </div>

              {/* Bottom decorative bar */}
              <div className="mt-8 flex items-center gap-1.5 text-xs text-blue-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Verified Milestones</span>
                <Award size={12} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
