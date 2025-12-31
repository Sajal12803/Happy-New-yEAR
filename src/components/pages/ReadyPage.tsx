import { motion } from 'framer-motion';
import catGift from '@/assets/cat-gift.png';

interface ReadyPageProps {
  onNext: () => void;
}

const ReadyPage = ({ onNext }: ReadyPageProps) => {
  return (
    <section className="page-section bg-background relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col items-center text-center"
      >
        <motion.div
          className="greeting-card w-48 h-48 flex items-center justify-center mb-8"
          whileHover={{ scale: 1.05, rotate: 2 }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <img
            src={catGift}
            alt="Cat with gift"
            className="w-36 h-36 object-contain"
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl font-display text-foreground mb-4"
        >
          Ready for 2026?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-display text-xl text-muted-foreground italic mb-10"
        >
          A new chapter is waiting to be written...
        </motion.p>

        <motion.button
          onClick={onNext}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 0 40px rgba(200, 160, 60, 0.4)"
          }}
          whileTap={{ scale: 0.98 }}
          className="btn-gold animate-breathe cursor-pointer"
        >
          IGNITE THE SPARK ✨
        </motion.button>

        {/* Spark particles on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gold rounded-full"
              style={{
                left: `${30 + Math.random() * 40}%`,
                top: `${40 + Math.random() * 30}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ReadyPage;
