import { motion } from 'framer-motion';
// cat image removed as requested

const FinalPage = () => {
  return (
    <section className="page-section relative overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-800 to-black text-white">
      {/* Soft ambient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-soft-red/5 rounded-full blur-3xl" />
      </motion.div>

      <div style={{ perspective: 900 }} className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, rotateY: -6 }}
          animate={{ opacity: 1, y: 0, rotateY: [ -6, 6, -4, 4, 0 ] }}
          transition={{ duration: 3, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="flex flex-col items-center text-center px-6 max-w-md mx-auto"
        >
          {/* cat image removed - larger typography below */}

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-5xl md:text-7xl font-display text-gradient-gold mb-6"
        >
          Happy New Year, baby 💫
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-3xl font-display text-soft-red mb-10"
        >
          Cutiee... Ashiii meri jaan ❤️
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="space-y-4 text-foreground/80 leading-relaxed"
        >
          <p className="font-display text-2xl italic text-white/90">
            May 2026 move gently with you —
          </p>
          <p className="font-display text-2xl italic text-white/90">
            just like this page does.
          </p>
          <p className="mt-6 text-muted-foreground">
            Soft days, kind moments,
          </p>
          <p className="text-muted-foreground">
            and love that never feels heavy.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 text-gold font-display text-2xl"
        >
          ✨ Always here. Always rooting for you. ✨
        </motion.p>

        {/* Particle overlays: crackers & hearts */}
        <motion.div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Crackers / fireworks */}
          {[...Array(8)].map((_, i) => {
            const left = 8 + i * 11;
            return (
              <motion.span
                key={`cr-${i}`}
                className="absolute text-3xl md:text-4xl"
                style={{ left: `${left}%`, top: `${10 + (i % 3) * 6}%`, transform: 'translateX(-50%)' }}
                animate={{
                  y: [0, -40, -10],
                  opacity: [0, 1, 0],
                  scale: [0.6, 1.2, 0.8],
                  rotate: [0, 20, -10],
                }}
                transition={{ duration: 1.6 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.3 }}
              >
                {['🎆','✨','🎉','💥'][i % 4]}
              </motion.span>
            );
          })}

          {/* Floating hearts (more pronounced) */}
          {[...Array(10)].map((_, i) => {
            const left = 5 + (i * 9) % 90;
            const delay = (i % 5) * 0.6;
            const size = i % 3 === 0 ? 'text-3xl' : 'text-2xl';
            return (
              <motion.span
                key={`h-${i}`}
                className={`absolute text-soft-red/90 ${size}`}
                style={{ left: `${left}%`, bottom: `${6 + (i % 4) * 8}%`, transform: 'translateX(-50%)' }}
                animate={{
                  y: [0, -120 - (i % 3) * 40],
                  opacity: [0, 0.9, 0],
                  scale: [0.6, 1, 0.6],
                  rotate: [0, 10, -8],
                }}
                transition={{ duration: 5 + (i % 3), repeat: Infinity, delay }}
              >
                ❤️
              </motion.span>
            );
          })}
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalPage;
