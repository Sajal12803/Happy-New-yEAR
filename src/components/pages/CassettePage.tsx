import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import cuteCat from '@/assets/cute-cat.png';

interface CassettePageProps {
  onNext: () => void;
}

const cassettes = [
  { 
    color: 'red', 
    title: 'MAIN RAHUN', 
    subtitle: 'GOOD VIBES ONLY', 
    type: 'Type II / CrO2',
    audioSrc: '/audio/song1.mp3'
  },
  { 
    color: 'black', 
    title: 'HER', 
    subtitle: 'SOME MOMENTS JUST FEEL RIGHT', 
    type: 'Type II / CrO2',
    audioSrc: '/audio/ashi2.mp3'
  },
  { 
    color: 'red', 
    title: 'IK PARI', 
    subtitle: 'PERFECT FOR QUIET REFLECTIONS', 
    type: 'Type II / CrO2',
    audioSrc: '/audio/ashi3.mpeg'
  },
];

const CassettePage = ({ onNext }: CassettePageProps) => {
  const [activeCassette, setActiveCassette] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState<number[]>([0, 0, 0]);
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([null, null, null]);

  useEffect(() => {
    // Update time for active cassette
    const interval = setInterval(() => {
      if (activeCassette !== null && audioRefs.current[activeCassette]) {
        const audio = audioRefs.current[activeCassette];
        if (audio) {
          const newTimes = [...currentTime];
          newTimes[activeCassette] = audio.currentTime;
          setCurrentTime(newTimes);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [activeCassette, currentTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = (index: number) => {
    const audio = audioRefs.current[index];
    
    // Pause all other audio
    audioRefs.current.forEach((a, i) => {
      if (a && i !== index) {
        a.pause();
      }
    });

    if (audio) {
      if (activeCassette === index) {
        audio.pause();
        setActiveCassette(null);
      } else {
        audio.play();
        setActiveCassette(index);
      }
    }
  };

  return (
    <section className="page-section bg-background overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl md:text-5xl font-display text-foreground">
          Songs That Match
        </h2>
        <p className="text-4xl md:text-5xl font-display text-foreground">
          Your Vibes 🎵
        </p>
      </motion.div>

      <div className="space-y-6 w-full max-w-sm px-4">
        {cassettes.map((cassette, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -8, 
              rotate: index % 2 === 0 ? 2 : -2,
              transition: { duration: 0.3 }
            }}
            className={`cassette ${cassette.color === 'black' ? 'cassette-black' : ''} cursor-pointer relative`}
          >
            {/* Hidden audio element */}
            <audio 
              ref={el => audioRefs.current[index] = el}
              src={cassette.audioSrc}
              onEnded={() => setActiveCassette(null)}
            />

            {/* Cassette Window */}
            <div className="bg-warm-white rounded-md p-3 mb-3 flex items-center gap-3">
              <div 
                className="w-20 h-16 bg-gradient-to-br from-muted to-background rounded overflow-hidden flex items-center justify-center cursor-pointer relative group"
                onClick={() => togglePlay(index)}
              >
                <img 
                  src={cuteCat} 
                  alt="Cat" 
                  className="w-12 h-12 object-contain"
                />
                {/* Play/Pause overlay */}
                <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {activeCassette === index ? (
                    <Pause className="w-6 h-6 text-warm-white" />
                  ) : (
                    <Play className="w-6 h-6 text-warm-white" />
                  )}
                </div>
              </div>
              <div className="flex-1" onClick={() => togglePlay(index)}>
                <p className="text-soft-red text-xs font-bold tracking-wide">{cassette.type}</p>
                <p className="font-display text-xl text-foreground italic">{cassette.title}</p>
                <p className="text-xs text-muted-foreground tracking-wider">{cassette.subtitle}</p>
              </div>
              <p className="text-xs text-muted-foreground">SIDE A</p>
            </div>

            {/* Cassette Reels */}
            <div className="flex items-center justify-center gap-8">
              <motion.div
                className={`w-12 h-12 rounded-full ${cassette.color === 'black' ? 'bg-foreground/20' : 'bg-foreground/80'} flex items-center justify-center`}
                animate={activeCassette === index ? { rotate: 360 } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-4 h-4 rounded-full bg-background/30" />
              </motion.div>
              <div className={`w-20 h-1 ${cassette.color === 'black' ? 'bg-foreground/20' : 'bg-foreground/60'}`} />
              <motion.div
                className={`w-12 h-12 rounded-full ${cassette.color === 'black' ? 'bg-foreground/20' : 'bg-foreground/80'} flex items-center justify-center`}
                animate={activeCassette === index ? { rotate: 360 } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-4 h-4 rounded-full bg-background/30" />
              </motion.div>
            </div>

            {/* Screws */}
            <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-foreground/40" />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-foreground/40" />
            <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-foreground/40" />
            <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-foreground/40" />
          </motion.div>
        ))}
      </div>

      {/* Playing indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 flex items-center gap-2 px-4 py-2 bg-foreground/90 rounded-md"
      >
        <span className={`w-2 h-2 rounded-full ${activeCassette !== null ? 'bg-green-400 animate-pulse' : 'bg-muted-foreground'}`} />
        <span className={`text-sm font-mono tracking-wider ${activeCassette !== null ? 'text-green-400' : 'text-muted-foreground'}`}>
          {activeCassette !== null ? `PLAYING ${formatTime(currentTime[activeCassette])}` : 'TAP TO PLAY'}
        </span>
      </motion.div>

      <motion.button
        onClick={onNext}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        className="mt-8 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
      >
        Continue →
      </motion.button>
    </section>
  );
};

export default CassettePage;
