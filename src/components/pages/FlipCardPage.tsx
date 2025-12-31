import { motion } from 'framer-motion';
import { useState } from 'react';
import catHappy from '@/assets/cat-happy.png';

interface FlipCardPageProps {
  onNext: () => void;
}

const FlipCardPage = ({ onNext }: FlipCardPageProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section className="page-section bg-background">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-4"
      >
        <p className="text-gold text-sm tracking-wide mb-2">✨ simple, honest & heartfelt</p>
        <h2 className="text-4xl md:text-5xl font-display text-foreground font-bold">
          A Few Things I Want
        </h2>
        <p className="text-4xl md:text-5xl font-display text-foreground font-bold">
          To Say To You ✨
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-muted-foreground font-display text-xl italic mb-8"
      >
        Tap to flip ✍️
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flip-card w-72 h-96 cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ perspective: 1000 }}
      >
        <motion.div
          className="flip-card-inner w-full h-full relative"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front */}
          <div 
            className="flip-card-front absolute inset-0 greeting-card flex flex-col items-center justify-center p-6"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <motion.img
              src={catHappy}
              alt="Cat"
              className="w-48 h-48 object-contain mb-4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <p className="font-display text-2xl text-foreground italic">A Thought:</p>
            <p className="text-muted-foreground text-center mt-2">
              Your presence has a way of making things better 🌸
            </p>
            <span className="text-gold text-2xl mt-4">✨</span>
          </div>

          {/* Back */}
          <div 
            className="flip-card-back absolute inset-0 greeting-card flex flex-col items-center justify-center p-6"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-4xl mb-4">💌</span>
            <p className="font-display text-2xl text-foreground italic mb-4">Just Saying:</p>
            <p className="text-muted-foreground text-center text-lg">
              Sometimes people forget to say it out loud...
            </p>
            <p className="text-muted-foreground text-center text-lg mt-2">
              But you matter. A lot. ❤️
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Decorative sticky notes */}
      <div className="flex gap-4 mt-8">
        <div className="w-12 h-16 bg-yellow-soft rounded-sm shadow-md -rotate-3" />
        <div className="w-12 h-16 bg-soft-pink rounded-sm shadow-md rotate-2" />
        <div className="w-12 h-16 bg-blue-soft rounded-sm shadow-md -rotate-1" />
      </div>

      <motion.button
        onClick={onNext}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        className="mt-8 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
      >
        Continue →
      </motion.button>
    </section>
  );
};

export default FlipCardPage;
