import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

export default function Education() {
  const semesters = [
    {
      period: "Nov 2023 - Present",
      stage: "B.E. Computer Science & Engineering",
      details: "Focusing on core software engineering paradigms, advanced data structures, database modeling, and machine learning architectures. Maintaining a CGPA of 8.54."
    },
    {
      period: "Core Coursework",
      stage: "Academics & Research Focus",
      details: "Key subjects include: Object Oriented Programming, Database Management Systems (PostgreSQL, MongoDB), Design & Analysis of Algorithms, Artificial Intelligence, and Computer Vision."
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2"
          >
            Academic Foundation
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Education Timeline
          </motion.h3>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-white/5 ml-4 md:ml-12 pl-8 md:pl-16 space-y-12">
          {semesters.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Pin icon */}
              <span className="absolute -left-[53px] md:-left-[85px] top-1.5 flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-blue-purple border border-white/10 text-white shadow-lg shadow-purple-500/20">
                {idx === 0 ? <GraduationCap size={18} /> : <BookOpen size={18} />}
              </span>

              {/* Education Card */}
              <div className="glass-card hover:glass-card-hover border border-white/5 rounded-3xl p-8 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white">
                      {idx === 0 ? "Nandha Engineering College" : "Key Competencies"}
                    </h4>
                    <span className="text-sm font-medium text-purple-400">
                      {item.stage}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 items-start md:items-end">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-medium border border-white/5">
                      <Calendar size={12} className="text-blue-400" />
                      {item.period}
                    </span>
                    {idx === 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 font-semibold mt-1">
                        <MapPin size={11} className="text-red-400" />
                        Erode, Tamilnadu
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {item.details}
                </p>

                {idx === 0 && (
                  <div className="flex items-center gap-2 mt-4 px-4 py-3 rounded-2xl bg-white/5 border border-white/5 w-fit">
                    <Award size={16} className="text-amber-500" />
                    <span className="text-xs font-semibold text-gray-300">
                      Cumulative GPA: <span className="text-white font-bold">8.54 / 10.0</span>
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
