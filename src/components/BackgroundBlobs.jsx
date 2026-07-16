import { motion } from 'framer-motion';

export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Blue glow orb */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/4 w-[450px] h-[450px] rounded-full bg-blue-600/10 glow-orb"
      />
      
      {/* Purple glow orb */}
      <motion.div
        animate={{
          x: [0, -100, 60, 0],
          y: [0, 80, -100, 0],
          scale: [1, 0.9, 1.3, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/10 glow-orb"
      />
      
      {/* Accent cyan glow orb */}
      <motion.div
        animate={{
          x: [0, 50, -50, 0],
          y: [0, 60, 60, 0],
          scale: [1, 1.1, 0.8, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-cyan-600/5 glow-orb"
      />
    </div>
  );
}
