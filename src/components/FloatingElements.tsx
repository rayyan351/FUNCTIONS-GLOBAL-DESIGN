import { motion } from 'motion/react';

export function FloatingElements() {
  const elements = [
    { size: 60, delay: 0, duration: 20, x: '10%', y: '20%' },
    { size: 80, delay: 2, duration: 25, x: '85%', y: '15%' },
    { size: 40, delay: 4, duration: 18, x: '70%', y: '60%' },
    { size: 50, delay: 1, duration: 22, x: '20%', y: '70%' },
    { size: 35, delay: 3, duration: 19, x: '50%', y: '30%' },
    { size: 45, delay: 5, duration: 24, x: '90%', y: '80%' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: element.x,
            top: element.y,
            width: element.size,
            height: element.size,
          }}
          className="rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 blur-xl"
        />
      ))}

      {/* Particle Dots */}
      {Array.from({ length: 20 }).map((_, index) => (
        <motion.div
          key={`particle-${index}`}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0],
            y: [0, -100],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          className="w-1 h-1 bg-blue-500 rounded-full"
        />
      ))}
    </div>
  );
}
