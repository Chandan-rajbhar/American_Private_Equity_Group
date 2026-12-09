import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LotusSplashMotif } from '../components/LotusSplashMotif';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

export function SplashPage() {
  const navigate = useNavigate();
  const { setHasSeenSplash } = useApp();
  const [phase, setPhase] = useState('lotus'); // 'lotus' -> 'brand' -> 'exit'

  useEffect(() => {
    const brandTimer = setTimeout(() => setPhase('brand'), 1550);
    const exitTimer = setTimeout(() => setPhase('exit'), 3050);
    const navTimer = setTimeout(() => {
      setHasSeenSplash(true);
      navigate('/get-started', { replace: true });
    }, 3450);

    return () => {
      clearTimeout(brandTimer);
      clearTimeout(exitTimer);
      clearTimeout(navTimer);
    };
  }, [navigate, setHasSeenSplash]);

  const handleSkip = () => {
    setHasSeenSplash(true);
    navigate('/get-started', { replace: true });
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="relative flex flex-1 flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#0C2230] via-[#123244] to-[#1E4962] px-6 py-12 text-white"
    >
      {/* Subtle architectural radial glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#3A7CA5]/15 blur-3xl" />

      <div className="flex w-full justify-end pt-2 sm:pt-5">
        <button
          type="button"
          onClick={handleSkip}
          className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#BAC6D1] transition-colors hover:bg-white/10"
        >
          Skip
        </button>
      </div>

      {/* Center animation stage: Lotus zooming motif -> Brand Logo reveal */}
      <div className="relative flex min-h-[260px] w-full flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === 'lotus' ? (
            <motion.div
              key="lotus-stage"
              exit={{ opacity: 0, scale: 1.18 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <LotusSplashMotif phase={phase} />
            </motion.div>
          ) : (
            <motion.div
              key="brand-stage"
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <BrandLogo variant="light" size="lg" stacked showSubtitle />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-5 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#BAC6D1]/70 to-transparent"
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-3 text-xs tracking-[0.18em] text-[#BAC6D1] uppercase"
              >
                Atlanta · Long-Term Stewardship
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle animated loading progress bar */}
      <div className="w-40 pb-2">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 3.1, ease: 'easeInOut' }}
            className="h-full w-full bg-gradient-to-r from-[#BAC6D1] to-white"
          />
        </div>
      </div>
    </motion.div>
  );
}
