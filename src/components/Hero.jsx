import { motion } from 'framer-motion';
import { FileText, ArrowRight, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const roles = [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Problem Solver",
    "Continuous Learner"
  ];
  
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentRole = roles[index];
    
    const typingSpeed = isDeleting ? 40 : 80;
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1));
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(prev => currentRole.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // wait before deleting
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setIndex(prev => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, index]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadResume = () => {
    // Generate a beautiful popup alert detailing resume information or simulate a download
    alert("Resume download triggered! Monika R's resume PDF will download shortly.");
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center z-10 flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-semibold text-blue-400 tracking-wider uppercase mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Available for Engineering Placements
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-6"
        >
          MONIKA R
        </motion.h1>

        {/* Static Subtitle Description */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-gray-300 font-medium tracking-wide max-w-3xl mb-4"
        >
          Computer Science Engineering Student
        </motion.h2>

        {/* Dynamic Typing Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-10 md:h-12 flex items-center justify-center text-xl md:text-3xl font-semibold text-gradient-blue-purple mb-10"
        >
          <span>{displayedText}</span>
          <span className="w-1 h-6 md:h-8 ml-1 bg-purple-500 animate-pulse"></span>
        </motion.div>

        {/* Actions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none"
        >
          {/* Button: View Projects */}
          <button
            onClick={() => scrollTo('projects')}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-blue-purple font-medium text-white shadow-lg shadow-blue-500/20 hover:scale-[1.03] transition-all cursor-pointer"
          >
            View Projects
            <ArrowRight size={18} />
          </button>

          {/* Button: Download Resume */}
          <button
            onClick={handleDownloadResume}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl glass-card font-medium text-white hover:glass-card-hover hover:scale-[1.03] transition-all border border-white/10 cursor-pointer"
          >
            <FileText size={18} />
            Download Resume
          </button>

          {/* Button: Contact Me */}
          <button
            onClick={() => scrollTo('contact')}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl border border-white/5 hover:border-white/10 glass-card bg-white/5 text-gray-300 font-medium hover:text-white hover:scale-[1.03] transition-all cursor-pointer"
          >
            <Mail size={18} />
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* Subtle bottom fade gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
}
