import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Layers, ShieldCheck, ArrowRight, Compass } from 'lucide-react';
import { AccordionCard, Button, Card, SectionHeader } from '../components/UI';
import { COMPANY_INFO, STRATEGY_OVERVIEW } from '../data/companyData';

const PILLAR_ICONS = {
  'long-term': Clock,
  'selected-classes': Layers,
  'private-stewardship': ShieldCheck,
};

export function StrategyPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-5"
    >
      {/* Philosophy Banner */}
      <Card className="border-none bg-gradient-to-br from-[#123244] to-[#1E4962] p-5 text-white shadow-elevated">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-[#EBF2F7] uppercase">
          <Compass className="h-3.5 w-3.5" />
          Investment Philosophy
        </div>
        <h2 className="mt-3 font-serif text-[22px] font-bold leading-snug">
          {STRATEGY_OVERVIEW.philosophyTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#DCE7F0]">
          {STRATEGY_OVERVIEW.philosophySummary}
        </p>

        {/* Minimal Horizon Illustration */}
        <div className="mt-4 rounded-2xl bg-white/10 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#BAC6D1]">
            <span>Initial Underwriting</span>
            <span>Multi-Year Stewardship</span>
            <span>Enduring Value</span>
          </div>
          <svg viewBox="0 0 300 54" className="mt-2 h-11 w-full">
            <defs>
              <linearGradient id="horizonFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d="M6 46 C78 44, 136 32, 196 22 C238 15, 268 10, 294 6 L294 50 L6 50 Z"
              fill="url(#horizonFill)"
            />
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              d="M6 46 C78 44, 136 32, 196 22 C238 15, 268 10, 294 6"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="6" cy="46" r="3.5" fill="#BAC6D1" />
            <circle cx="150" cy="30" r="3.5" fill="#BAC6D1" />
            <circle cx="294" cy="6" r="4" fill="#FFFFFF" />
          </svg>
        </div>
      </Card>

      {/* Expandable Core Pillars */}
      <section>
        <SectionHeader title="Strategy & Asset Approach" />
        <div className="space-y-3">
          {STRATEGY_OVERVIEW.pillars.map((pillar, idx) => (
            <AccordionCard
              key={pillar.id}
              icon={PILLAR_ICONS[pillar.id] || Layers}
              title={pillar.title}
              subtitle={pillar.subtitle}
              summary={pillar.summary}
              details={pillar.details}
              defaultOpen={idx === 0}
            />
          ))}
        </div>
      </section>

      {/* Company Approach & Principles */}
      <section>
        <SectionHeader title="Guiding Principles" />
        <Card className="divide-y divide-slate-100 p-0">
          {STRATEGY_OVERVIEW.principles.map((item, index) => (
            <div key={item.id} className="flex items-start gap-3.5 p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EBF2F7] text-xs font-bold text-[#123244]">
                0{index + 1}
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#123244]">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#595959]">{item.description}</p>
              </div>
            </div>
          ))}
        </Card>
      </section>

      {/* Firm Statement & Direct Contact CTA */}
      <Card className="bg-[#F4F8FB]">
        <p className="text-xs font-bold uppercase tracking-wider text-[#1E4962]">
          Official Mandate
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#123244]">
          “{COMPANY_INFO.statement}”
        </p>
        <div className="mt-4">
          <Button
            variant="primary"
            icon={ArrowRight}
            onClick={() => navigate('/app/contact')}
          >
            Connect With Our Atlanta Office
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
