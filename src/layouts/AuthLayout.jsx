import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export function AuthLayout({ title, subtitle, backTo = '/get-started', children }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-[#F2F4F7] px-5 pb-8 pt-safe sm:pt-11 mobile-scroll">
      <div className="mb-6 flex items-center">
        <button
          type="button"
          onClick={() => navigate(backTo)}
          aria-label="Back"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#123244] transition-colors hover:bg-[#F4F8FB]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex flex-1 justify-center">
          <BrandLogo size="sm" />
        </div>
        <div className="w-5 shrink-0" aria-hidden="true" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex-1"
      >
        <h1 className="font-serif text-[26px] font-bold leading-tight text-[#123244]">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm leading-relaxed text-[#595959]">{subtitle}</p>}

        <div className="mt-6">{children}</div>
      </motion.div>
    </div>
  );
}
