import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1.5 border border-slate-200">
      <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-xs font-black rounded-lg transition-all duration-300 cursor-pointer ${
          language === 'en'
            ? 'bg-brand-navy text-white shadow-md'
            : 'text-slate-500 hover:text-brand-navy hover:bg-white/50'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('fr')}
        className={`px-3 py-1 text-xs font-black rounded-lg transition-all duration-300 cursor-pointer ${
          language === 'fr'
            ? 'bg-brand-navy text-white shadow-md'
            : 'text-slate-500 hover:text-brand-navy hover:bg-white/50'
        }`}
      >
        FR
      </button>
    </div>
  );
};
