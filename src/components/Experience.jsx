import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Experience() {
  const internshipPhases = [
    {
      title: "Requirements & Scaffolding",
      description: "Analyzed business requirements to draft application flowcharts, database schemas, and scaffolded front-end/back-end environments."
    },
    {
      title: "API Development & Database Design",
      description: "Constructed relational/non-relational schemas, engineered RESTful API endpoints, and integrated authentication mechanisms."
    },
    {
      title: "Workflow Automation & Core Logic",
      description: "Automated standard business routines and notification dispatches, reducing manual task queues during development."
    },
    {
      title: "Testing, Optimization & Handoff",
      description: "Conducted unit testing, resolved bugs in rapid cycles, and documented codebases for production transition."
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/20">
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
            Professional Path
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Work Experience
          </motion.h3>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-white/5 ml-4 md:ml-12 pl-8 md:pl-16 space-y-12">
          {/* Timeline Dot & Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Timeline icon pin */}
            <span className="absolute -left-[53px] md:-left-[85px] top-1.5 flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-blue-purple border border-white/10 text-white shadow-lg shadow-blue-500/20">
              <Briefcase size={18} />
            </span>

            {/* Experience Card */}
            <div className="glass-card hover:glass-card-hover border border-white/5 rounded-3xl p-8 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-white">
                    Full Stack Developer (Intern)
                  </h4>
                  <span className="text-sm font-medium text-blue-400">
                    Mahat Labs Pvt Ltd
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5 text-xs text-gray-400 self-start md:self-center font-medium">
                  <Calendar size={12} className="text-purple-400" />
                  28-Day Accelerated Placement
                </div>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Developed full-stack application prototypes and automated basic business workflows during a fast-paced 28-day internship, gaining hands-on experience in rapid application development.
              </p>

              {/* Day-to-Day / Phase Timeline */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                  Internship Core Accomplishments:
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {internshipPhases.map((phase, idx) => (
                    <div key={idx} className="flex gap-3">
                      <CheckCircle2 size={16} className="text-blue-500 mt-1 shrink-0" />
                      <div>
                        <h6 className="text-sm font-semibold text-white">
                          {phase.title}
                        </h6>
                        <p className="text-xs text-gray-400 leading-relaxed mt-1">
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
