import { motion } from 'framer-motion';
import catHappy from '@/assets/cat-happy.png';

interface LetterPageProps {
  onNext: () => void;
}

const LetterPage = ({ onNext }: LetterPageProps) => {
  return (
    <section className="page-section bg-background">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="letter-card w-full max-w-sm p-8"
        whileHover={{ y: -5 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <motion.img
            src={catHappy}
            alt="Cat"
            className="w-12 h-12 object-contain"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-2xl">❤️</span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-muted-foreground text-sm mb-1 text-red-500">Oyee meri jaan!!</p>
          <h2 className="text-3xl font-display text-foreground mb-6">One Last Note</h2>

          <div className="space-y-4 text-foreground/80 leading-relaxed">
            <p>As the new year begins,</p>
            <p>I just wanted to share a few good thoughts with you.</p>
            <p className="mt-6">
              I hope the coming year brings you{' '}
              <span className="text-foreground font-medium">peace</span>,{' '}
              <span className="text-foreground font-medium">growth</span>, and{' '}
              <span className="text-foreground font-medium">many small wins</span> 🤍
            </p>
          </div>
        </motion.div>

        <motion.button
          onClick={onNext}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-gold w-full mt-8 animate-breathe cursor-pointer"
        >
          SEAL IT ✉️
        </motion.button>
      </motion.div>
    </section>
  );
};

export default LetterPage;
