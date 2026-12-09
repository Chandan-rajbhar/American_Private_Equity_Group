import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * Mobile-First Responsive Wrapper:
 * - On actual mobile viewports (<640px), fills the screen naturally without a desktop bezel.
 * - On tablet/desktop browsers (>=640px), displays inside a realistic centered phone-style wrapper.
 */
export function MobileShell({ children }) {
  const { toast } = useApp();

  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center bg-gradient-to-br from-[#F0F4F8] via-[#E6EEF5] to-[#DCE6F0] sm:px-4 sm:py-6">
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#F2F4F7] sm:h-[812px] sm:max-h-[92dvh] sm:w-[390px] sm:rounded-[44px] sm:border-[8px] sm:border-[#102634] sm:shadow-device">
        {/* Realistic subtle top speaker / notch bar visible only inside desktop phone wrapper */}
        <div className="pointer-events-none hidden shrink-0 items-center justify-between bg-transparent px-7 pb-1 pt-2.5 sm:flex sm:absolute sm:inset-x-0 sm:top-0 sm:z-40">
          <span className="text-[11px] font-bold tracking-tight text-slate-400/80">9:41</span>
          <div className="h-[22px] w-[104px] rounded-full bg-[#102634] shadow-inner" />
          <div className="flex items-center gap-1 opacity-70">
            <span className="h-2 w-2 rounded-full bg-slate-400/70" />
            <span className="h-2.5 w-4 rounded-sm border border-slate-400/70 p-[1px]">
              <span className="block h-full w-full rounded-[1px] bg-slate-400/70" />
            </span>
          </div>
        </div>

        {/* App viewport */}
        <div className="relative flex flex-1 flex-col overflow-hidden">{children}</div>

        {/* Global mobile toast notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="pointer-events-none absolute bottom-20 left-4 right-4 z-50 flex items-center gap-2.5 rounded-2xl bg-[#123244] px-4 py-3 text-xs font-bold text-white shadow-elevated"
            >
              {toast.tone === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#BAC6D1]" />
              ) : (
                <Info className="h-4 w-4 shrink-0 text-[#BAC6D1]" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
