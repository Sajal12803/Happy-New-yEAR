import { motion } from 'framer-motion';
import { useEffect } from 'react';
import StarryBackground from '../StarryBackground';
import catGift from '@/assets/cat-gift.png';

interface IntroPageProps {
  onNext: () => void;
}

const IntroPage = ({ onNext }: IntroPageProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 2500);
    
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <section className="page-section relative overflow-hidden min-h-screen starry-bg">
      <StarryBackground />
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-screen">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-star-glow text-lg tracking-[0.3em] mb-4 font-body"
        >
          HAPPY NEW YEAR!
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <h1 className="text-7xl md:text-9xl font-display text-gradient-gold">
            2026
          </h1>
          <motion.div
            className="w-20 h-20 md:w-28 md:h-28 rounded-lg overflow-hidden bg-cream/90"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.1 }}
          >
            <img
              src={catGift}
              alt="Cute cat"
              className="w-full h-full object-contain"
            />
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center gap-4 mb-10"
        >
          <div className="decorative-line" />
          <div className="decorative-diamond" />
          <div className="decorative-line" />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-star-glow/80 text-xl md:text-2xl font-display italic mb-12"
        >
          See what i made for you
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex items-center gap-3 text-gold text-sm tracking-widest font-body animate-pulse-soft"
        >
          <span className="w-3 h-3 rounded-full bg-gold animate-pulse" />
          STARTING THE JOURNEY...
        </motion.div>
      </div>
    </section>
  );
};

export default IntroPage;
