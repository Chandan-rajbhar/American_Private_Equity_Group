import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { BottomNav } from '../components/BottomNav';

const ROUTE_TITLES = {
  '/app/home': null,
  '/app/strategy': 'Strategy',
  '/app/investor': 'Investor',
  '/app/updates': 'Updates',
  '/app/profile': 'Profile',
  '/app/contact': 'Contact',
};

export function MainLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pageTitle = ROUTE_TITLES[pathname];

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#F2F4F7]">
      {/* Mobile Top Header */}
      <header className="z-20 flex shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 pb-3 pt-safe backdrop-blur-md sm:pt-10">
        {pageTitle ? (
          <h1 className="font-serif text-[19px] font-bold text-[#123244]">{pageTitle}</h1>
        ) : (
          <BrandLogo size="sm" showSubtitle />
        )}

        <button
          type="button"
          onClick={() => navigate('/app/contact')}
          aria-label="Contact American Private Equity Group"
          className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-colors ${pathname === '/app/contact'
            ? 'border-[#123244] bg-[#123244] text-white'
            : 'border-slate-200 bg-[#F4F8FB] text-[#123244] hover:border-[#BAC6D1]'
            }`}
        >
          <PhoneCall className="h-3.5 w-3.5" />
          <span>Contact</span>
        </button>
      </header>

      {/* Scrollable Screen Body */}
      <main className="flex-1 overflow-y-auto px-4 pb-6 pt-4 mobile-scroll">
        <Outlet />
      </main>

      {/* Bottom Tab Navigation */}
      <BottomNav />
    </div>
  );
}
