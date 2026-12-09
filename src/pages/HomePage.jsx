import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bell,
  Briefcase,
  Building2,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  Phone,
  Shield,
} from 'lucide-react';
import { AccordionCard, Card, SampleBadge, SectionHeader } from '../components/UI';
import { COMPANY_INFO, STRATEGY_OVERVIEW } from '../data/companyData';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } },
};

export function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { updates, readIds } = useApp();

  const recentUpdates = updates.slice(0, 2);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Personalized Welcome Hero */}
      <motion.section variants={itemVariants}>
        <div className="relative overflow-hidden rounded-3xl bg-[#123244] p-5 text-white shadow-elevated">
          <img
            src={COMPANY_INFO.headerPhoto}
            alt="American Private Equity Group skyline"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#123244]/85 via-[#173D53]/75 to-[#1E4962]/70" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                <MapPin className="h-3 w-3 text-[#EBF2F7]" />
                Atlanta, GA
              </span>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#BAC6D1]">
                Welcome Back
              </p>
            </div>

            <div className="mt-6 text-right">
              <h2 className="font-serif text-2xl font-bold leading-tight text-white">
                {user?.name || 'Valued Partner'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E2EBF2]">
                {COMPANY_INFO.statement}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/app/contact')}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-transform active:scale-95"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Contact Firm</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/app/strategy')}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-bold text-[#123244] transition-transform active:scale-95"
              >
                <span>Our Strategy</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Quick Access Navigation Grid */}
      <motion.section variants={itemVariants}>
        <SectionHeader title="Quick Access" />
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              title: 'Strategy',
              subtitle: 'Long-term approach',
              icon: Compass,
              to: '/app/strategy',
            },
            {
              title: 'Investor Portal',
              subtitle: 'Sample preview',
              icon: Briefcase,
              to: '/app/investor',
            },
            {
              title: 'Updates',
              subtitle: 'Firm notices',
              icon: Bell,
              to: '/app/updates',
            },
            {
              title: 'Enquiries',
              subtitle: 'Atlanta office',
              icon: Phone,
              to: '/app/contact',
            },
          ].map(({ title, subtitle, icon: Icon, to }) => (
            <Card
              key={to}
              interactive
              onClick={() => navigate(to)}
              className="flex items-center gap-3 p-3.5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#123244]">
                <Icon className="h-[18px] w-[18px]" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#123244]">{title}</p>
                <p className="truncate text-[11px] text-[#595959]">{subtitle}</p>
              </div>
            </Card>
          ))}
        </div>
      </motion.section>

      {/* Strategy & Selected Asset Classes Overview */}
      <motion.section variants={itemVariants}>
        <SectionHeader
          title="Investment Overview"
          actionLabel="Explore"
          onAction={() => navigate('/app/strategy')}
        />
        <div className="space-y-3">
          <AccordionCard
            icon={Shield}
            title="Selected Asset Classes"
            subtitle="Selective, thesis-driven commitment"
            details={
              <div className="space-y-2">
                <p>{STRATEGY_OVERVIEW.pillars[1].summary}</p>
                <p>{STRATEGY_OVERVIEW.pillars[1].details}</p>
              </div>
            }
          />
          <AccordionCard
            icon={Compass}
            title="Long-Term Holding Horizon"
            subtitle="Patient capital stewardship"
            details={
              <div className="space-y-2">
                <p>{STRATEGY_OVERVIEW.pillars[0].summary}</p>
                <p>{STRATEGY_OVERVIEW.pillars[0].details}</p>
              </div>
            }
          />
        </div>
      </motion.section>

      {/* Featured Company Information */}
      <motion.section variants={itemVariants}>
        <SectionHeader
          title="Firm Footprint"
          actionLabel="Directions"
          onAction={() => navigate('/app/contact')}
        />
        <Card className="overflow-hidden p-0">
          <div className="relative h-32 w-full">
            <img
              src={COMPANY_INFO.officePhoto}
              alt="100 Hartsfield Centre Parkway"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#123244]/85 via-[#123244]/25 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#BAC6D1]">
                Headquarters
              </p>
              <p className="text-sm font-bold">{COMPANY_INFO.name}</p>
            </div>
          </div>

          <div className="space-y-2.5 p-4 text-sm text-[#475569]">
            <div className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4962]" />
              <span>Principal Contact: <strong className="text-[#123244]">{COMPANY_INFO.principal}</strong></span>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4962]" />
              <span>{COMPANY_INFO.contact.fullAddress}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#1E4962]" />
              <span>{COMPANY_INFO.hours.summary}</span>
            </div>
          </div>
        </Card>
      </motion.section>

      {/* Latest Company Updates (Sample) */}
      <motion.section variants={itemVariants}>
        <SectionHeader
          title="Latest Updates"
          actionLabel="View All"
          onAction={() => navigate('/app/updates')}
        />
        <div className="mb-2.5">
          <SampleBadge label="Sample Demonstration Updates" />
        </div>
        <div className="space-y-2.5">
          {recentUpdates.map((item) => {
            const isRead = readIds[item.id];
            return (
              <Card
                key={item.id}
                interactive
                onClick={() => navigate('/app/updates')}
                className="flex items-center justify-between gap-3 p-3.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    {!isRead && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#1E4962]" />
                    )}
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E4962]">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-slate-400">· {item.date}</span>
                  </div>
                  <p className="mt-1 truncate text-sm font-bold text-[#123244]">{item.title}</p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </Card>
            );
          })}
        </div>
      </motion.section>
    </motion.div>
  );
}
