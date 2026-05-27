import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { StickyFooterAd } from './StickyFooterAd';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex overflow-x-hidden font-sans selection:bg-brand-yellow selection:text-brand-navy">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-32 transition-all duration-300 relative">
        <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />
        <div className="relative z-10">
          <Outlet />
        </div>
      </main>
      <BottomNav />
      <StickyFooterAd />
    </div>
  );
};
