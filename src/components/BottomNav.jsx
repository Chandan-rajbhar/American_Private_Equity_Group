import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, Briefcase, Bell, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/app/home', label: 'Home', icon: Home },
  { to: '/app/strategy', label: 'Strategy', icon: Compass },
  { to: '/app/investor', label: 'Investor', icon: Briefcase },
  { to: '/app/updates', label: 'Updates', icon: Bell, hasBadge: true },
  { to: '/app/profile', label: 'Profile', icon: User },
];

export function BottomNav() {
  const { unreadCount } = useApp();

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="relative z-30 shrink-0 border-t border-slate-200/90 bg-white/95 px-2 pt-1.5 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-5 items-center">
        {NAV_ITEMS.map(({ to, label, icon: Icon, hasBadge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-[11px] font-bold transition-colors ${
                isActive ? 'text-[#123244]' : 'text-slate-400 hover:text-[#1E4962]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="bottom-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-2 top-0.5 h-[3px] rounded-full bg-[#123244]"
                  />
                )}
                <div className="relative">
                  <Icon
                    className={`h-[20px] w-[20px] transition-transform ${
                      isActive ? 'scale-105 stroke-[2.25]' : 'stroke-[1.8]'
                    }`}
                  />
                  {hasBadge && unreadCount > 0 && (
                    <span className="absolute -right-1.5 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1E4962] px-1 text-[9px] font-bold text-white ring-2 ring-white">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <span className={isActive ? 'text-[#123244]' : 'text-slate-500'}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
