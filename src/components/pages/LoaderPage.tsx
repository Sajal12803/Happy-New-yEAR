import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import catCozy from '@/assets/cat-cozy.png';

interface LoaderPageProps {
  onComplete: () => void;
}

const LoaderPage = ({ onComplete }: LoaderPageProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <section className="page-section bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center"
      >
        <motion.img
          src={catCozy}
          alt="Walking cat"
          className="w-20 h-20 object-contain mb-8"
          animate={{ 
            x: [(progress / 100) * 200 - 100, (progress / 100) * 200 - 100],
            y: [0, -5, 0]
          }}
          transition={{ y: { duration: 0.5, repeat: Infinity } }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-display text-2xl text-foreground italic mb-8"
        >
          closing 2025 on a good note...
        </motion.p>

        {/* Progress bar */}
        <div className="w-64 h-2 bg-muted rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gold text-sm tracking-widest font-body"
        >
          PREPARING SOMETHING FOR 2026: {progress}%
        </motion.p>
      </motion.div>
    </section>
  );
};

export default LoaderPage;
