import { Home, Gamepad2, Music, Search, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const BottomNav = () => {
  const { t } = useLanguage();

  const navItems = [
    { icon: Home, label: t('nav.all'), path: '/' },
    { icon: Music, label: t('nav.music'), path: '/category/music' },
    { icon: Settings, label: t('nav.settings'), path: '/settings' },
  ];

  return (
    <nav className="md:hidden fixed bottom-6 left-6 right-6 h-16 bg-brand-navy/95 backdrop-blur-lg border border-white/10 rounded-2xl flex items-center justify-around px-4 shadow-2xl z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center space-y-1 transition-all ${
              isActive ? 'text-brand-yellow scale-110' : 'text-white/60 hover:text-white'
            }`
          }
        >
          <item.icon className="w-5 h-5" />
          <span className="text-[9px] font-black uppercase tracking-tighter italic">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
