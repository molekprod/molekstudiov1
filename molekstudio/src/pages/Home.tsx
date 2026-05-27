import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Target, Music, Zap, ArrowRight, TrendingUp, Globe } from 'lucide-react';
import { tools } from '../data/tools';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from '../components/LanguageSelector';

const iconMap: Record<string, any> = {
  Target,
  Music,
  Zap,
};

export const Home = () => {
  const { language, t } = useLanguage();
  const [search, setSearch] = useState('');

  const filteredTools = tools.filter(tool => {
    const name = language === 'fr' ? tool.name_fr : tool.name_en;
    const desc = language === 'fr' ? tool.description_fr : tool.description_en;
    return (
      name.toLowerCase().includes(search.toLowerCase()) || 
      desc.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      {/* Top Header */}
      <header className="h-20 border-b border-slate-100 flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-xl sticky top-0 z-40 shadow-sm gap-4">
        {/* Mobile Brand Title */}
        <div className="md:hidden flex flex-col justify-center">
          <h1 className="text-lg font-display font-black text-brand-navy italic tracking-tight leading-none">
            Molek<span className="text-brand-yellow">Studio</span>
          </h1>
          <span className="text-[8px] font-black uppercase text-brand-red tracking-widest leading-none mt-1">molekstudio.com</span>
        </div>

        {/* Global Search */}
        <div className="relative flex-1 max-w-xl group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-navy transition-colors" />
          <input 
            type="text" 
            placeholder={t('search.placeholder')} 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-100/50 border border-transparent rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy/10 text-slate-700 placeholder-slate-400 font-bold transition-all"
          />
        </div>

        <div className="flex items-center space-x-4 lg:space-x-6">
          {/* Header Language Selector for Mobile/Desktop Header convenience */}
          <div className="flex items-center">
            <LanguageSelector />
          </div>

          <div className="hidden lg:flex flex-col items-end">
             <span className="text-[10px] font-black text-brand-red uppercase tracking-[0.2em] leading-none mb-1">
               {t('header.traffic')}
             </span>
             <span className="text-[10px] font-mono font-bold text-slate-400">1.2M SESSIONS / DAY</span>
          </div>

          <button className="hidden sm:block bg-brand-navy text-white px-5 py-2.5 rounded-xl text-xs font-black shadow-xl shadow-brand-navy/20 hover:scale-105 active:scale-95 transition-all">
            {t('header.submit')}
          </button>
        </div>
      </header>

      <div className="p-6 md:p-12 space-y-12">
        {/* Hero Banner Area */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
           <div className="lg:col-span-8 bg-brand-navy rounded-[2rem] p-8 md:p-16 relative overflow-hidden group shadow-2xl">
              <div className="relative z-10">
                 <div className="inline-flex items-center gap-2 bg-brand-yellow text-brand-navy px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                    <TrendingUp className="w-3 h-3" />
                    {t('hero.badge')}
                 </div>
                 <h2 className="text-4xl md:text-7xl font-display font-black text-white italic tracking-tighter leading-[0.9] mb-6">
                    {t('hero.title.1')} <br />
                    <span className="text-brand-yellow">{t('hero.title.yellow')}</span> {t('hero.title.2')}
                 </h2>
                 <p className="text-white/60 text-sm md:text-lg max-w-md font-medium mb-10 leading-relaxed">
                   {t('hero.description')}
                 </p>
                 <button className="bg-white text-brand-navy px-8 py-4 rounded-2xl font-black text-sm shadow-xl hover:bg-brand-yellow transition-colors flex items-center gap-3">
                    {t('hero.cta')}
                    <ArrowRight className="w-5 h-5" />
                 </button>
              </div>
              
              {/* Abstract decorative elements */}
              <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-red/30 rounded-full blur-[100px] group-hover:bg-brand-yellow/20 transition-all duration-1000" />
              <div className="absolute -bottom-20 left-1/3 w-64 h-64 bg-white/10 rounded-full blur-[80px]" />
           </div>

           <div className="lg:col-span-4 bg-brand-red rounded-[2rem] p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-brand-red/20">
              <div className="relative z-10">
                 <Zap className="w-12 h-12 text-white mb-6 animate-pulse" />
                 <h3 className="text-3xl font-display font-black text-white leading-none tracking-tight mb-4 italic">
                   {t('hero.side.title')}
                 </h3>
                 <p className="text-white/80 text-xs font-bold uppercase tracking-widest leading-none">
                   {t('hero.side.score')}
                 </p>
              </div>
              
              {/* Force action to trigger Circle Precision trainer directly */}
              <Link 
                to="/tools/circle-precision-challenge"
                className="relative z-10 bg-brand-navy text-white text-center w-full py-4 rounded-2xl font-black text-xs hover:bg-white hover:text-brand-red transition-all shadow-xl block"
              >
                 {t('hero.side.cta')}
              </Link>
              
              <div className="absolute top-0 right-0 p-8 opacity-20">
                 <div className="text-8xl font-display font-black text-white">01</div>
              </div>
           </div>
        </section>

        {/* Tools Section */}
        <section>
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-8 bg-brand-navy rounded-full" />
              <h2 className="text-3xl font-display font-black italic tracking-tighter uppercase">
                {t('section.grid')}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            {filteredTools.map((tool, idx) => {
              const Icon = iconMap[tool.icon] || Zap;
              const toolName = language === 'fr' ? tool.name_fr : tool.name_en;
              const toolDesc = language === 'fr' ? tool.description_fr : tool.description_en;

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  key={tool.id}
                  className="group"
                >
                  <Link 
                    to={`/tools/${tool.slug}`}
                    className="bg-white border border-slate-200 rounded-[2rem] p-8 hover:border-brand-navy/20 transition-all flex flex-col h-[290px] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-2xl hover:shadow-brand-navy/10 relative overflow-hidden group/card"
                  >
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center shadow-inner group-hover/card:bg-brand-navy group-hover/card:text-white transition-colors">
                        <Icon className="w-7 h-7" />
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                          {t('tool.engine_v')}
                        </span>
                        <span className="px-3 py-1 bg-brand-yellow/10 text-brand-navy border border-brand-yellow/30 text-[9px] font-black uppercase tracking-tighter rounded-full">
                          {tool.category}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-display font-black text-slate-900 group-hover:text-brand-navy transition-colors mb-3 leading-tight italic line-clamp-1">
                      {toolName}
                    </h3>
                    <p className="text-slate-500 text-xs font-semibold leading-relaxed flex-1 line-clamp-3">
                      {toolDesc}
                    </p>
                    
                    <div className="mt-6 flex items-center gap-4 relative z-10">
                      <div className="flex-1 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white text-[10px] font-black uppercase tracking-widest group-hover:bg-brand-red transition-all">
                         {t('tool.execute')}
                      </div>
                      <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-brand-navy transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-navy/5 rounded-full blur-3xl group-hover:bg-brand-yellow/10 transition-all" />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                {language === 'fr' ? 'Aucun outil ne correspond à votre recherche.' : 'No tools matching your search criteria.'}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
