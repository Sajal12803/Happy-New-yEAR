import { motion } from 'framer-motion';
import { useState } from 'react';
import catGift from '@/assets/cat-gift.png';

interface BucketListPageProps {
  onNext: () => void;
}

const bucketItems = [
  { emoji: '🌍', text: "Visit a place you've always wanted to see" },
  { emoji: '📚', text: 'Learn or read more consistently' },
  { emoji: '🧘‍♀️', text: 'Take better care of your mind and body' },
  { emoji: '❤️', text: 'Spend quality time with people who matter' },
];

const BucketListPage = ({ onNext }: BucketListPageProps) => {
  const [checked, setChecked] = useState<number[]>([]);

  const toggleCheck = (index: number) => {
    setChecked(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="page-section bg-background">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="greeting-card w-full max-w-md p-8 relative"
      >
        {/* Red accent on right */}
        <div className="absolute right-0 top-0 bottom-0 w-3 bg-soft-red rounded-r-lg" />
        
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-display text-foreground mb-2">
            Goals for 2026
          </h2>
          <p className="text-2xl md:text-3xl font-display text-soft-red italic">
            Bucket List 🐾
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {bucketItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ x: 5, transition: { duration: 0.2 } }}
              className="flex items-start gap-4 p-3 rounded-lg cursor-pointer group border-b border-border/50"
              onClick={() => toggleCheck(index)}
            >
              <motion.div
                className={`bucket-checkbox flex items-center justify-center flex-shrink-0 ${
                  checked.includes(index) ? 'bg-soft-red' : ''
                }`}
                whileHover={{ scale: 1.1 }}
              >
                {checked.includes(index) && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-secondary-foreground text-sm"
                  >
                    ✓
                  </motion.span>
                )}
              </motion.div>
              <p className="font-display text-xl text-foreground/90 group-hover:text-foreground transition-colors">
                <span className="mr-2">{item.emoji}</span>
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="border-t-2 border-dashed border-border pt-6 text-center">
          <p className="font-display text-xl text-muted-foreground mb-4 italic">
            Ready to step into 2026?
          </p>
          
          <motion.button
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="btn-red w-full flex items-center justify-center gap-2"
          >
            {"LET'S GO!"} <span>→</span>
          </motion.button>
        </div>

        {/* Floating cat */}
        <motion.img
          src={catGift}
          alt="Cute cat"
          className="absolute -bottom-6 -right-6 w-16 h-16 object-contain"
          animate={{ y: [0, -5, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
};

export default BucketListPage;
