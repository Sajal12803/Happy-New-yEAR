import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import IntroPage from '@/components/pages/IntroPage';
import BucketListPage from '@/components/pages/BucketListPage';
import CassettePage from '@/components/pages/CassettePage';
import FlipCardPage from '@/components/pages/FlipCardPage';
import ReadyPage from '@/components/pages/ReadyPage';
import LetterPage from '@/components/pages/LetterPage';
import LoaderPage from '@/components/pages/LoaderPage';
import FinalPage from '@/components/pages/FinalPage';

const pages = [
  'intro',
  'bucket',
  'cassette',
  'flip',
  'ready',
  'letter',
  'loader',
  'final',
] as const;

type PageType = typeof pages[number];

const Index = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('intro');
  const containerRef = useRef<HTMLDivElement>(null);

  const goToNextPage = () => {
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex < pages.length - 1) {
      setCurrentPage(pages[currentIndex + 1]);
    }
  };

  const goToPrevPage = () => {
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex > 0) {
      setCurrentPage(pages[currentIndex - 1]);
    }
  };

  useEffect(() => {
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Progress indicator
  const currentIndex = pages.indexOf(currentPage);
  const progress = ((currentIndex + 1) / pages.length) * 100;
  const showBackButton = currentIndex > 0;

  return (
    <div ref={containerRef} className="min-h-screen bg-background relative">
      {/* Progress bar */}
      <motion.div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-gold to-soft-red z-50"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5 }}
      />

      {/* Back button */}
      <AnimatePresence>
        {showBackButton && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            onClick={goToPrevPage}
            className={`fixed top-6 left-4 z-50 flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentPage === 'intro' 
                ? 'bg-warm-white/20 text-star-glow hover:bg-warm-white/30' 
                : 'bg-muted hover:bg-muted/80 text-foreground'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-body">Back</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          {currentPage === 'intro' && <IntroPage onNext={goToNextPage} />}
          {currentPage === 'bucket' && <BucketListPage onNext={goToNextPage} />}
          {currentPage === 'cassette' && <CassettePage onNext={goToNextPage} />}
          {currentPage === 'flip' && <FlipCardPage onNext={goToNextPage} />}
          {currentPage === 'ready' && <ReadyPage onNext={goToNextPage} />}
          {currentPage === 'letter' && <LetterPage onNext={goToNextPage} />}
          {currentPage === 'loader' && <LoaderPage onComplete={goToNextPage} />}
          {currentPage === 'final' && <FinalPage />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Index;
