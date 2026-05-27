import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Shield, Wifi, Save, Check, RefreshCw } from 'lucide-react';

export const Settings: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'general' | 'regulatory'>('general');
  const [success, setSuccess] = useState(false);
  const [latency, setLatency] = useState(14);
  const [pinging, setPinging] = useState(false);

  const handleSave = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const measureLatency = () => {
    setPinging(true);
    setTimeout(() => {
      setLatency(Math.floor(Math.random() * 12) + 8);
      setPinging(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <header className="h-20 border-b border-slate-100 flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-xl sticky top-0 z-40">
        <h1 className="text-2xl font-display font-black text-brand-navy italic tracking-tight">
          {t('settings.title')}
        </h1>
      </header>

      <div className="max-w-4xl mx-auto w-full py-12 px-6 space-y-8">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 space-y-10">
          <div>
            <h2 className="text-xl font-display font-black text-brand-navy italic mb-2">
              {t('settings.title')}
            </h2>
            <p className="text-slate-400 text-sm font-semibold">{t('settings.desc')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Language Config */}
            <div className="space-y-3">
              <label className="text-xs font-black text-brand-navy uppercase tracking-widest block">
                {t('settings.language')}
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setLanguage('en')}
                  className={`flex-1 py-4 px-6 rounded-2xl font-black text-sm border transition-all ${
                    language === 'en'
                      ? 'bg-brand-navy border-brand-navy text-white shadow-lg shadow-brand-navy/10'
                      : 'bg-white border-slate-200 text-slate-500 hover:border-brand-navy hover:text-brand-navy'
                  }`}
                >
                  English (EN)
                </button>
                <button
                  onClick={() => setLanguage('fr')}
                  className={`flex-1 py-4 px-6 rounded-2xl font-black text-sm border transition-all ${
                    language === 'fr'
                      ? 'bg-brand-navy border-brand-navy text-white shadow-lg shadow-brand-navy/10'
                      : 'bg-white border-slate-200 text-slate-500 hover:border-brand-navy hover:text-brand-navy'
                  }`}
                >
                  Français (FR)
                </button>
              </div>
            </div>

            {/* Domain info */}
            <div className="space-y-3">
              <label className="text-xs font-black text-brand-navy uppercase tracking-widest block">
                {t('settings.domain')}
              </label>
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs font-bold text-slate-400">DNS ALIAS</p>
                  <p className="font-display font-black text-brand-navy text-lg italic">molekstudio.com</p>
                </div>
                <div className="w-10 h-10 bg-brand-yellow/10 rounded-full flex items-center justify-center text-brand-navy">
                  <Globe className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Network Node latency tracker */}
            <div className="space-y-3">
              <label className="text-xs font-black text-brand-navy uppercase tracking-widest block">
                {t('settings.server')}
              </label>
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] font-black text-emerald-500 lowercase tracking-widest">● {t('settings.server_status')}</p>
                  <p className="font-display font-black text-brand-navy text-sm italic mt-1">AWS-PAR-02 (EUROPE)</p>
                </div>
                <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
                  <Shield className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Latency checker */}
            <div className="space-y-3">
              <label className="text-xs font-black text-brand-navy uppercase tracking-widest block">
                {t('settings.latency')}
              </label>
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs font-bold text-slate-400">EDGE GATEWAY</p>
                  <p className="font-display font-black text-brand-navy text-lg italic">{latency} ms</p>
                </div>
                <button 
                  onClick={measureLatency}
                  disabled={pinging}
                  className="w-10 h-10 bg-white hover:bg-slate-100 rounded-full flex items-center justify-center text-slate-500 border border-slate-200 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${pinging ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
            <button
              onClick={handleSave}
              className="bg-brand-navy hover:bg-brand-red text-white font-black px-8 py-4 rounded-2xl text-sm italic transition-all shadow-xl shadow-brand-navy/10 flex items-center gap-3 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {t('settings.save')}
            </button>

            {success && (
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-3 rounded-xl border border-emerald-100 text-xs font-bold">
                <Check className="w-4 h-4" />
                <span>{t('settings.saved')}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
