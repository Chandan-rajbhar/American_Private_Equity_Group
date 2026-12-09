import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/UI';
import { COMPANY_INFO } from '../data/companyData';
import { useAuth } from '../context/AuthContext';

export function GetStartedPage() {
  const navigate = useNavigate();
  const { enterPreview } = useAuth();

  const handleGetStarted = () => {
    enterPreview();
    navigate('/app/home');
  };

  return (
    <div className="flex flex-1 flex-col justify-between overflow-y-auto bg-[#F2F4F7] px-5 pb-7 pt-safe sm:pt-11 mobile-scroll">
      {/* Header brand */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <BrandLogo size="md" showSubtitle />
      </motion.div>

      {/* Investment visual composition */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="my-5 overflow-hidden rounded-3xl border border-slate-200/80 bg-[#123244] text-white shadow-elevated"
      >
        <div className="relative h-44 w-full overflow-hidden">
          <img
            src={COMPANY_INFO.officePhoto}
            alt="American Private Equity Group Atlanta Office"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#123244] via-[#123244]/45 to-transparent" />

          {/* Subtle stylized SVG curve overlay symbolizing steady long-term compounding */}
          <svg
            viewBox="0 0 320 80"
            className="absolute bottom-2 left-0 right-0 h-14 w-full opacity-45"
            preserveAspectRatio="none"
          >
            <path
              d="M0 68 C70 64, 130 46, 190 36 C240 28, 280 16, 320 8"
              fill="none"
              stroke="#BAC6D1"
              strokeWidth="2"
            />
          </svg>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-md">
              <TrendingUp className="h-3.5 w-3.5 text-[#BAC6D1]" />
              Long-Term Holding Horizon
            </span>
            <span className="text-[11px] font-medium text-[#BAC6D1]">Atlanta, GA</span>
          </div>
        </div>

        <div className="px-5 pb-5 pt-3">
          <h1 className="font-serif text-[22px] font-bold leading-snug text-white">
            Disciplined Private Equity Stewardship
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#D7E2EC]">
            {COMPANY_INFO.statement}
          </p>
        </div>
      </motion.div>

      {/* Primary actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="space-y-3"
      >
        <Button onClick={handleGetStarted} icon={ArrowRight}>
          Get Started
        </Button>

        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="secondary" onClick={() => navigate('/auth/login')}>
            Login
          </Button>
          <Button variant="outline" onClick={() => navigate('/auth/register')}>
            Create Account
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
