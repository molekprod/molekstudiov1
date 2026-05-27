import { Home, Music, Search, Settings, Rocket, Target, Zap, Globe } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

export const Sidebar = () => {
  const { t } = useLanguage();

  const navItems = [
    { label: t('nav.all'), path: '/', emoji: '🎮' },
    { label: t('nav.music'), path: '/category/music', emoji: '🎵' },
    { label: t('nav.productivity'), path: '/explore', emoji: '🛠️' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-white border-r border-slate-200 fixed left-0 top-0 overflow-hidden shadow-sm z-50">
      <div className="p-6 border-b border-slate-100 bg-brand-navy">
        <h1 className="text-2xl font-display font-black text-white italic tracking-tight">
          Molek<span className="text-brand-yellow">Studio</span>
        </h1>
        <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-yellow/80 mt-1">
          molekstudio.com
        </p>
      </div>
      
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto bg-dots">
        {/* Language Selection Header */}
        <div className="px-2 mb-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
            Region / Lang
          </p>
          <LanguageSelector />
        </div>

        <div>
          <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] px-3 mb-3">
            {t('nav.main')}
          </h2>
          <ul className="space-y-1.5">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-2.5 text-sm rounded-xl transition-all duration-300 font-bold group ${
                      isActive 
                        ? 'bg-brand-navy text-white shadow-lg shadow-brand-navy/20' 
                        : 'text-slate-500 hover:text-brand-navy hover:bg-slate-100'
                    }`
                  }
                >
                  <span className="mr-3 text-lg group-hover:scale-125 transition-transform">{item.emoji}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-3">
          <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-3">
            {t('nav.popular')}
          </h2>
          <ul className="space-y-4">
            <li className="flex items-center justify-between group cursor-pointer">
              <span className="text-sm font-bold text-slate-600 group-hover:text-brand-navy transition-colors">
                Circle Precision
              </span> 
              <span className="text-[9px] bg-brand-red text-white px-2 py-0.5 rounded-full font-black animate-pulse">HOT</span>
            </li>
            <li className="flex items-center justify-between group cursor-pointer">
              <span className="text-sm font-bold text-slate-600 group-hover:text-brand-navy transition-colors">
                MIDI Chord Gen
              </span> 
              <span className="text-[10px] text-slate-400 font-mono">2.4k users</span>
            </li>
          </ul>
        </div>
      </nav>

      <div className="p-6 mt-auto border-t border-slate-100">
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-1 opacity-10">
             <Rocket className="w-12 h-12 text-brand-navy" />
          </div>
          <p className="text-[10px] text-brand-navy font-black uppercase tracking-widest mb-1 italic">
            {t('sponsor')}
          </p>
          <div className="h-20 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-slate-300 text-[10px] font-black uppercase tracking-widest group-hover:border-brand-yellow transition-colors">
            {t('sponsor.unit')}
          </div>
        </div>
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-4 py-3 mt-4 rounded-xl text-slate-400 hover:text-brand-navy hover:bg-slate-100 transition-all text-xs font-bold"
        >
          <Settings className="w-4 h-4" />
          <span>{t('nav.settings')}</span>
        </NavLink>
      </div>
    </aside>
  );
};
